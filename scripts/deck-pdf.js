// Renders a deck to PDF, one 1920×1080 slide per page: npm run pdf [-- "VirtRigaud - My Talk.html"]
// Writes dist/<deck name>.pdf at the repository root.
const fs = require("fs");
const path = require("path");
const { chromium } = require("@playwright/test");

const deck = process.argv[2] || "VirtRigaud - Talk Deck.html";
const root = path.join(__dirname, "..");
const outDir = path.join(root, "dist");
const out = path.join(outDir, path.basename(deck).replace(/\.html$/, "") + ".pdf");
process.env.PORT = process.env.PORT || "4174";
require("../tests/serve.js");

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  const res = await page.goto(`http://localhost:${process.env.PORT}/${encodeURIComponent(deck)}`, {
    waitUntil: "networkidle",
  });
  if (!res.ok()) throw new Error(`${deck}: HTTP ${res.status()}`);
  await page.waitForSelector(".frame .slide");
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
  await browser.close();
  if (errors.length) throw new Error(errors.join("\n"));
  console.log(path.relative(process.cwd(), out));
  process.exit(0);
})().catch((e) => {
  console.error(e.message || e);
  process.exit(1);
});
