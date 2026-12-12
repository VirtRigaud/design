// Writes the raster logos, the favicons and the GitHub images, from the logo SVGs and the tokens:
//   Logos PNG/  every logo, transparent
//   Favicons/   the small mark on a brand-green tile, so it shows on any tab colour
//   GitHub/     the avatar and the social preview, opaque
//   Patterns/   the strata field in both themes, transparent
// Usage: node scripts/build-brand-kit.mjs <folder>
// Needs Chromium (`npx playwright install chromium`) and `npm run build` in packages/design.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = join(root, 'packages/design');
const logos = join(pkg, 'src/assets/logos');
if (!process.argv[2]) throw new Error('usage: node scripts/build-brand-kit.mjs <folder>');
const out = resolve(process.argv[2]);

const t = JSON.parse(readFileSync(join(pkg, 'src/tokens/resolved.json'), 'utf8'));
const dark = t.themes.dark;
const brand = t.themes.light.accent; // the green the reversed logo is drawn for
const read = (name) => readFileSync(join(logos, `virtrigaud-${name}.svg`), 'utf8');
const body = (svg) => svg.slice(svg.indexOf('>') + 1, svg.lastIndexOf('</svg>'));
const box = (svg) => svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
const at = (svg, x, y, w) => `<g transform="translate(${x} ${y}) scale(${w / box(svg)[0]})">${body(svg)}</g>`;
const doc = (w, h, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="VirtRigaud">${inner}</svg>\n`;

const browser = await chromium.launch();
const page = await browser.newPage();
async function png(svg, width, file) {
  const [w, h] = box(svg);
  const height = Math.round((width * h) / w);
  await page.setViewportSize({ width, height });
  await page.setContent(`<style>html,body{margin:0}svg{display:block;width:${width}px;height:${height}px}</style>${svg}`);
  await page.screenshot({ path: file, omitBackground: true });
}
const strata = (theme, width, height, size) =>
  execFileSync(process.execPath, ['scripts/strata-svg.mjs', JSON.stringify({ width, height, size, seed: 4, density: 0.95 })], { cwd: pkg, encoding: 'utf8' })
    .trim()
    .replace(/var\(--([\w-]+)\)/g, (_, name) => t.themes[theme][name]);
const folder = (name) => {
  mkdirSync(join(out, name), { recursive: true });
  return join(out, name);
};

// Every logo.
const widths = { horizontal: 2000, inline: 2000, stacked: 1600, icon: 1024, 'icon-small': 256 };
const pngs = folder('Logos PNG');
for (const file of readdirSync(logos).filter((f) => f.endsWith('.svg')).sort()) {
  const lockup = file.match(/^virtrigaud-(.+)-[a-z]+\.svg$/)[1];
  await png(readFileSync(join(logos, file), 'utf8'), widths[lockup], join(pngs, file.replace('.svg', '.png')));
}

// Favicons. The tile is rounded, except for Apple, which rounds its own.
const favicons = folder('Favicons');
const tile = (mark, radius, pad) => doc(64, 64, `<rect width="64" height="64" rx="${radius}" fill="${brand}"/>${at(mark, pad, pad, 64 - 2 * pad)}`);
const small = tile(read('icon-small-reversed'), 12, 6);
const large = tile(read('icon-reversed'), 12, 8);
writeFileSync(join(favicons, 'favicon.svg'), small);
for (const s of [16, 32, 48]) await png(small, s, join(favicons, `favicon-${s}.png`));
for (const s of [192, 512]) await png(large, s, join(favicons, `icon-${s}.png`));
await png(tile(read('icon-reversed'), 0, 9), 180, join(favicons, 'apple-touch-icon.png'));

// GitHub. Opaque, so they look the same in every theme.
const github = folder('GitHub');
const avatar = doc(1024, 1024, `<rect width="1024" height="1024" fill="${brand}"/>${at(read('icon-reversed'), 192, 192, 640)}`);
const social = doc(1280, 640, `<rect width="1280" height="640" fill="${dark.bg}"/><svg x="760" width="520" height="640" viewBox="0 0 520 640">${body(strata('dark', 520, 640, 104))}</svg>${at(read('horizontal-dark'), 88, 200, 622)}`);
for (const [name, svg, width] of [['virtrigaud-avatar', avatar, 1024], ['virtrigaud-social-preview', social, 1280]]) {
  writeFileSync(join(github, `${name}.svg`), svg);
  await png(svg, width, join(github, `${name}.png`));
}

// The pattern.
const patterns = folder('Patterns');
for (const theme of ['light', 'dark']) {
  const svg = doc(1920, 960, body(strata(theme, 1920, 960, 160)));
  writeFileSync(join(patterns, `strata-${theme}.svg`), svg);
  await png(svg, 1920, join(patterns, `strata-${theme}.png`));
}

await browser.close();
console.log(`wrote ${out}`);
