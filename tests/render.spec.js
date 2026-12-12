// Renders every page at the repository root in both themes, with web fonts allowed and blocked, and fails on
// console or page errors, horizontal overflow, or visible text smaller than 12px.
const { test, expect } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const MIN_PX = 12;
const pages = fs
  .readdirSync(path.join(__dirname, ".."))
  .filter((f) => f.endsWith(".html"))
  .sort();

for (const file of pages) {
  for (const scheme of ["light", "dark"]) {
    for (const fonts of ["webfonts", "system-fonts"]) {
      test(`${file} · ${scheme} · ${fonts}`, async ({ page }, info) => {
        const errors = [];
        const blocked = new Set();
        page.on("pageerror", (e) => errors.push(e.message));
        // Requests aborted below are logged as console errors; those are expected. Chromium tags them with the
        // request URL, Firefox names it in the message ("downloadable font: download failed").
        const expected = (m) => blocked.has(m.location().url) || [...blocked].some((u) => m.text().includes(u));
        page.on("console", (m) => m.type() === "error" && !expected(m) && errors.push(m.text()));
        // Users who block remote or document fonts (common on Linux setups) get the fallback stacks.
        if (fonts === "system-fonts")
          await page.route(
            /\.(woff2?|ttf|otf)(\?.*)?$|fonts\.css$/,
            (r) => (blocked.add(r.request().url()), r.abort()),
          );

        await page.emulateMedia({ colorScheme: scheme });
        const res = await page.goto("/" + encodeURI(file), { waitUntil: "networkidle" });
        expect(res.ok(), `HTTP ${res.status()}`).toBe(true);
        await page.waitForFunction(() => document.body.innerText.trim().length > 40, null, { timeout: 15_000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(300);

        const report = await page.evaluate((min) => {
          const small = [];
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const el = walker.currentNode.parentElement;
            const text = walker.currentNode.textContent.trim();
            if (!el || !text || el.closest("svg")) continue;
            const cs = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            if (cs.visibility === "hidden" || cs.display === "none" || !r.width || !r.height) continue;
            const px = parseFloat(cs.fontSize);
            if (px < min) small.push(`${px}px "${text.slice(0, 40)}"`);
          }
          const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src);
          const doc = document.documentElement;
          return { small: [...new Set(small)].slice(0, 20), broken, overflowX: doc.scrollWidth - window.innerWidth };
        }, MIN_PX);

        // CSS scale keeps long pages under the 32767px screenshot limit on 3x mobile devices.
        await page.screenshot({ path: info.outputPath("page.png"), fullPage: true, scale: "css" });

        expect(errors, "console / page errors").toEqual([]);
        expect(report.broken, "images that failed to load").toEqual([]);
        expect(report.small, `text smaller than ${MIN_PX}px`).toEqual([]);
        expect(report.overflowX, `page scrolls sideways by ${report.overflowX}px`).toBeLessThanOrEqual(1);
      });
    }
  }
}
