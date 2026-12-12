#!/usr/bin/env node
// Writes every logo file from the one geometry in scripts/logo/logo.mjs and the colours in packages/design/tokens.json.
//
//   node scripts/build-logos.mjs
//
// Output: packages/design/src/assets/logos/virtrigaud-<lockup>-<colourway>.svg
// Run `npm run build:tokens` in packages/design afterwards, so the Logo component inlines the same files.
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import * as logo from "./logo/logo.mjs";

const { loadTokens } = createRequire(import.meta.url)("../packages/design/scripts/build.cjs");
const { brand, base } = loadTokens().color;
const W = base.white;

// The facets are halfway steps that exist only inside the mark, so they live here and not in tokens.json.
const colourways = {
  light: { frame: brand.forest, rock: brand["forest-deep"], facet: "#24382E", snow: brand.birch, top: brand.birch, midL: brand.forest, midR: "#24382E", lowL: "#24382E", lowR: brand["forest-deep"], virt: brand["forest-deep"], rigaud: brand.forest },
  dark: { frame: brand["forest-light"], rock: "#C3D2C8", facet: "#E9F1EB", snow: brand.birch, top: "#F0BC4A", midL: brand["forest-light"], midR: brand.stone, lowL: "#E9F1EB", lowR: brand.stone, virt: "#EDF3EE", rigaud: brand["forest-light"] },
  reversed: { frame: W, rock: W, facet: brand.stone, snow: brand.birch, top: brand.birch, midL: W, midR: brand.stone, lowL: W, lowR: brand.stone, virt: W, rigaud: W },
  black: { mono: "#000000" },
  white: { mono: W },
};
const lockups = { inline: logo.inline, horizontal: logo.horizontal, stacked: logo.stacked, icon: logo.icon, "icon-small": logo.iconSmall };

const dir = new URL("../packages/design/src/assets/logos/", import.meta.url);
mkdirSync(dir, { recursive: true });
let n = 0;
for (const [lockup, draw] of Object.entries(lockups))
  for (const [name, colours] of Object.entries(colourways)) {
    writeFileSync(new URL(`virtrigaud-${lockup}-${name}.svg`, dir), draw(colours));
    n++;
  }
console.log(`wrote ${n} logos to packages/design/src/assets/logos`);
