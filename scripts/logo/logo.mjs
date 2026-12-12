// One geometry for every VirtRigaud logo file. Colours come from the palette.
// The mark sits in a 640 x 640 box, centred on (320, 320).
import { readFileSync } from 'node:fs';
const word = JSON.parse(readFileSync(new URL('./wordmark.json', import.meta.url), 'utf8'));

// The frame: a regular hexagon with a constant stroke and rounded shoulders,
// cut on both sides where the lowest layer passes in front of it.
const FRAME = 'M119 504.1 85.500 484.8A64 64 0 0 1 57 429.500V205A55 55 0 0 1 84.500 157L312.500 25.200A15 15 0 0 1 327.500 25.200L555.500 157A55 55 0 0 1 583 205V434A55 55 0 0 1 555.500 482.300L521 502.500V469.400L540.500 458.100A25 25 0 0 0 553 436.400V205A25 25 0 0 0 540.500 183.300L320 56.100 99.500 183.300A25 25 0 0 0 87 205V436.400A25 25 0 0 0 99.500 458.100L119 469.400Z';
const BASE = 'M156 526 320 603 484 526 327.500 616.300A15 15 0 0 1 312.500 616.300Z';
const ROCK = 'M119 303.500 193 223 226.500 241.500 322.500 123.500 401.500 224 435 210 521 303.500H426L320 270 214 303.500Z';
const FACETS = ['M322.500 123.500 226.500 241.500 242.500 233.500 264 262 254 291.400 320 270 348 278.900 313 219Z', 'M141 279.500 183 272 216.500 247.500 254 270.500V291.400L214 303.500H119Z'];
const SNOW = 'M322.500 123.500 306.500 209.500 271.500 235.500 302.500 226 325 203 353 226 373.500 234Z';
const TOP = 'M134.500 339 320 281 505.500 339 320 405.500Z';
const SLABS = { midL: 'M128 385 320 459V502.500L128 421Z', midR: 'M512 385 320 459V502.500L512 421Z', lowL: 'M128 468 320 536.500V593L128 503Z', lowR: 'M512 468 320 536.500V593L512 503Z' };
const n = (s) => s.replace(/(\.\d*?)0+(?=\D|$)/g, '$1').replace(/\.(?=\D|$)/g, '');
const p = (d, fill, extra = '') => `<path fill="${fill}"${extra} d="${n(d)}"/>`;

export function mark(c) {
  if (c.mono) return p(FRAME + BASE + ROCK + SNOW + TOP + Object.values(SLABS).join(''), c.mono, ' fill-rule="evenodd"');
  return [p(FRAME + BASE, c.frame), p(ROCK, c.rock), p(FACETS.join(''), c.facet), p(SNOW, c.snow), p(TOP, c.top),
    p(SLABS.midL, c.midL), p(SLABS.midR, c.midR), p(SLABS.lowL, c.lowL), p(SLABS.lowR, c.lowR)].join('');
}
// Below 32 px the facets and the cut frame turn to noise: fewer, heavier shapes.
export function small(c) {
  const k = c.mono;
  return `<path fill="none" stroke="${k ?? c.frame}" stroke-width="52" stroke-linejoin="round" d="M320 44 559 182V458L320 596 81 458V182Z"/>`
    + p('M146 300 250 190 285 215 340 130 494 300 320 246Z', k ?? c.rock) + p('M146 346 320 290 494 346 320 406Z', k ?? c.top)
    + p('M146 394 320 454V524L146 440Z', k ?? c.midL) + p('M494 394 320 454V524L494 440Z', k ?? c.midR);
}
const svg = (w, h, body, title = 'VirtRigaud') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}">${body}</svg>\n`;
const text = (c, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="${c.mono ?? c.virt}" d="${word.virt}"/><path fill="${c.mono ?? c.rigaud}" d="${word.rigaud}"/></g>`;
export const icon = (c) => svg(640, 640, mark(c));
export const iconSmall = (c) => svg(640, 640, small(c));
export const horizontal = (c) => svg(1660, 640, mark(c) + text(c, 700, 390, 1.34));
export const stacked = (c) => svg(960, 890, `<g transform="translate(160 0)">${mark(c)}</g>` + text(c, Math.round((960 - word.width * 1.04) / 2), 838, 1.04));
// For headers and sidebars: the simplified icon beside a larger name, so the name still reads when the bar is 28 to 36 px tall.
export const inline = (c) => svg(2620, 640, `<g transform="translate(-40 0)">${small(c)}</g>` + text(c, 690, 460, 2.8));
