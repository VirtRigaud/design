import fs from "node:fs";
import path from "node:path";

// Every component, story, page and docs block colours itself through the
// tokens: no hex literals and no Tailwind palette classes (bg-green-600,
// text-white). The Logo is the exception, because the mark's fills are the
// brand; the Foundations docs show the palette by name.
//
// A component also never names a brand colour directly (bg-forest,
// text-birch): it goes through accent, on-accent, accent-soft, accent-line,
// link and the status tokens, so a theme can swap them.
const SRC = path.resolve(__dirname, "..");
const ROOTS = ["components", "pages"]
  .map((d) => path.join(SRC, d))
  .concat(path.resolve(__dirname, "../../.storybook/blocks"));
const HEX_ALLOW = [/[/\\]components[/\\]Logo[/\\]/];
const BRAND_ALLOW = [/[/\\]components[/\\]Logo[/\\]/, /[/\\]blocks[/\\]/, /\.stories\.tsx$/];

const HEX = /#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})\b/i;
const UTILITY = "bg|text|border|ring|from|to|via|fill|stroke|outline|decoration|shadow|accent|caret|divide|placeholder";
const PALETTE = new RegExp(
  `\\b(?:${UTILITY})-(?:(?:red|green|blue|zinc|gray|slate|neutral|stone|orange|amber|yellow|lime|emerald|teal|cyan|sky|indigo|violet|purple|fuchsia|pink|rose)-\\d{2,3}|white|black)(?:\\/\\d{1,3})?\\b`,
);
const BRAND = new RegExp(
  `\\b(?:${UTILITY})-(?:forest(?:-light|-deep)?|birch|stone|lichen-\\d{2,3})(?:\\/\\d{1,3})?\\b`,
);

function collect(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collect(full));
    else if (/\.(tsx?|mdx)$/.test(entry.name) && !entry.name.endsWith(".generated.ts")) out.push(full);
  }
  return out;
}

function scan(allow: RegExp[], test: (line: string) => boolean): string[] {
  const hits: string[] = [];
  for (const root of ROOTS) {
    for (const full of collect(root)) {
      if (allow.some((re) => re.test(full))) continue;
      fs.readFileSync(full, "utf8")
        .split("\n")
        .forEach((line, i) => {
          if (test(line)) hits.push(`${path.relative(SRC, full)}:${i + 1}: ${line.trim()}`);
        });
    }
  }
  return hits;
}

describe("no hard-coded colours", () => {
  it("scans the component tree", () => {
    expect(collect(ROOTS[0]).length).toBeGreaterThan(0);
  });

  it("uses no hex literals or Tailwind palette colours", () => {
    expect(scan(HEX_ALLOW, (l) => HEX.test(l) || PALETTE.test(l))).toEqual([]);
  });

  it("reaches brand colours only through the semantic tokens", () => {
    expect(scan(BRAND_ALLOW, (l) => BRAND.test(l))).toEqual([]);
  });
});
