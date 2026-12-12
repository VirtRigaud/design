import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { brand, status, themeDark, themeLight, toneTokens, tones } from "../tokens/index.ts";

const require = createRequire(import.meta.url);
const root = path.resolve(__dirname, "../..");
const { generate, loadTokens } = require(path.join(root, "scripts/build.cjs"));

describe("tokens", () => {
  it("the generated files match tokens.json", () => {
    for (const [name, content] of Object.entries(generate(loadTokens()) as Record<string, string>)) {
      expect(fs.readFileSync(path.join(root, name), "utf8"), `${name} is stale: run npm run build`).toBe(content);
    }
  });

  it("takes the accent from the mark, with the right ink in each theme", () => {
    expect(brand.forest).toBe("#1E6847");
    expect(themeLight.accent).toBe(brand.forest);
    expect(themeLight["on-accent"]).toBe("#FFFFFF");
    expect(themeDark.accent).toBe(brand["forest-light"]);
    expect(themeDark["on-accent"]).not.toBe("#FFFFFF");
  });

  it("never uses birch gold for a state", () => {
    const names = Object.values(toneTokens).flatMap((t) => Object.values(t));
    expect(names).not.toContain("signal");
    expect(Object.values(status)).not.toContain(brand.birch);
  });

  it("gives both themes the same names", () => {
    expect(Object.keys(themeDark).sort()).toEqual(Object.keys(themeLight).sort());
  });

  it("maps every tone to tokens that exist", () => {
    const names = new Set([...Object.keys(themeLight), ...Object.keys(status).map((k) => `status-${k}`)]);
    for (const t of tones) {
      for (const n of Object.values(toneTokens[t])) expect(names.has(n), `${t}: ${n}`).toBe(true);
    }
  });
});
