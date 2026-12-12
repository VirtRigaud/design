// Builds dist/ and the two HTML pages from palettes/, src/ and design.config.json. No dependencies.
//   node scripts/build.mjs          build
//   node scripts/build.mjs --check  contrast check only, exits 1 on a failure
import { readFileSync as rd, writeFileSync, mkdirSync, rmSync, readdirSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import * as logo from '../src/logo/logo.mjs';
const root = join(import.meta.dirname, '..');
const read = (f) => rd(join(root, f), 'utf8');
const json = (f) => JSON.parse(read(f));
const write = (f, s) => { const p = join(root, f); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); };
const base = json('src/base.json'), config = json('design.config.json');
const palettes = readdirSync(join(root, 'palettes')).filter((f) => f.endsWith('.json')).map((f) => json(`palettes/${f}`));
const active = palettes.find((p) => p.id === config.palette);
if (!active) throw new Error(`design.config.json names an unknown palette: ${config.palette}`);
const order = ['forest', 'maple', 'dusk', 'granite'];
palettes.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

// ---------- contrast (WCAG 2) ----------
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const GROUNDS = ['bg', 'side', 'surface', 'inner'];
const PAIRS = [
  ...['ink', 'sub', 'muted', 'link'].flatMap((t) => GROUNDS.map((g) => [t, g, 4.5])),
  ...GROUNDS.map((g) => ['line-strong', g, 3]),
  ['on-accent', 'accent', 4.5], ['on-accent', 'accent-hover', 4.5], ['on-signal', 'signal', 4.5], ['ink', 'accent-soft', 4.5], ['link', 'accent-soft', 4.5],
  ['accent', 'bg', 3], ['accent', 'surface', 3],
  ...['code-ink', 'code-muted', 'code-key'].flatMap((t) => [[t, 'code', 4.5], [t, 'code-bar', 4.5]]),
  ...['ok', 'warn', 'error', 'info'].flatMap((s) => [[s, `${s}-soft`, 4.5], [s, 'surface', 4.5], [s, 'inner', 4.5], [s, 'bg', 4.5], ['ink', `${s}-soft`, 4.5]]),
];
let bad = 0, count = 0;
for (const p of palettes) for (const t of ['light', 'dark']) {
  const v = { ...p[t], ...base.status[t] };
  for (const [a, b, min] of PAIRS) { count++; const r = ratio(v[a], v[b]); if (r < min) { bad++; console.error(`FAIL ${p.id}/${t}: ${a} on ${b} is ${r.toFixed(2)}, needs ${min}`); } }
  for (const k of ['frame', 'rock', 'virt', 'rigaud']) { count++; const r = ratio(p.logo[t][k], v.bg); if (r < 3) { bad++; console.error(`FAIL ${p.id}/${t}: logo ${k} on bg is ${r.toFixed(2)}, needs 3`); } }
}
console.log(`contrast: ${count - bad}/${count} pairs pass`);
if (bad) process.exit(1);
if (process.argv.includes('--check')) process.exit(0);

// ---------- tokens ----------
const USAGE = {
  bg: 'Page background.', side: 'Sidebars and quiet bands.', surface: 'Cards, tables, fields.', inner: 'Table heads and row hover on surface.',
  line: 'Dividers and card borders. Decorative only.', 'line-strong': 'Borders of controls. 3:1 on every ground.',
  ink: 'Main text on bg, side, surface, inner and every -soft ground.', sub: 'Supporting copy on bg, side, surface, inner.', muted: 'Captions and table heads on bg, side, surface, inner.',
  accent: 'The main action and the current item.', 'accent-hover': 'Hover of accent.', 'on-accent': 'Text on accent and accent-hover.', 'accent-soft': 'Tint behind a selected item. Takes ink or link.', link: 'Links, quiet buttons and the focus ring, on bg, side, surface, inner.',
  signal: 'Second brand colour: the mark, Strata, highlights. Never a state, never text on a light ground.', 'on-signal': 'Text on signal.',
  code: 'Ground of code blocks, dark in both themes.', 'code-bar': 'Title bar of a code block.', 'code-ink': 'Code text on code and code-bar.', 'code-muted': 'Comments and file names on code and code-bar.', 'code-key': 'Keys on code.',
  ok: 'Running, Ready, Healthy. Text on ok-soft, surface, inner, bg.', 'ok-soft': 'Ground for ok.', warn: 'A limit or a risk. Text on warn-soft, surface, inner, bg.', 'warn-soft': 'Ground for warn.',
  error: 'Failed, unreachable, destructive. Text on error-soft, surface, inner, bg.', 'error-soft': 'Ground for error.', info: 'Work in progress and neutral notices. Text on info-soft, surface, inner, bg.', 'info-soft': 'Ground for info.',
  brand: 'The brand colour of the light logo. Fixed in both themes.', 'brand-bright': 'The brand colour of the dark logo. Fixed in both themes.', 'brand-deep': 'The rock of the light logo. Fixed in both themes.', stone: 'The shaded rock of the dark logo. Fixed in both themes.',
};
const vars = (o) => Object.entries(o).map(([k, v]) => `  --${k}: ${v};`).join('\n');
const fixed = (p) => Object.fromEntries(Object.entries(p.brand).filter(([k]) => k !== 'signal'));
const theme = (p, t) => `${vars({ ...p[t], ...base.status[t] })}\n  color-scheme: ${t};`;
const scale = vars(Object.fromEntries([...base.space, ...base.radius, ['font-sans', base.families.sans], ['font-mono', base.families.mono]]));
const styles = base.type.map(([n, f, s, l, w, ls]) => `.${n} { font: ${w} ${s}/${l} var(--font-${f}); letter-spacing: ${ls}; }`).join('\n');
const RANGE = { 'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF', latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' };
const FONTS = [['Inter', 'Inter', '100 900'], ['JetBrains Mono', 'JetBrainsMono', '100 800']].flatMap(([family, file, weight]) => Object.entries(RANGE).map(([sub, range]) => ({ family, file: `${file}-${sub}.woff2`, weight, range })));
const faces = (dir) => FONTS.map((f) => `@font-face { font-family: "${f.family}"; src: url("${dir}${f.file}") format("woff2"); font-weight: ${f.weight}; font-display: swap; unicode-range: ${f.range}; }`).join('\n');
const HEAD = '/* Generated by scripts/build.mjs. Do not edit by hand. */\n';
const tokensCss = `${HEAD}:root {\n${vars(fixed(active))}\n${scale}\n}\n:root, [data-theme="light"] {\n${theme(active, 'light')}\n}\n@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {\n${theme(active, 'dark')}\n} }\n[data-theme="dark"] {\n${theme(active, 'dark')}\n}\n${styles}\n`;

// ---------- logos and pattern ----------
const reversed = (p) => ({ frame: '#FFFFFF', rock: '#FFFFFF', facet: p.brand.stone, snow: p.brand.signal, top: p.brand.signal, midL: '#FFFFFF', midR: p.brand.stone, lowL: '#FFFFFF', lowR: p.brand.stone, virt: '#FFFFFF', rigaud: '#FFFFFF' });
const inks = (p) => ({ light: p.logo.light, dark: p.logo.dark, reversed: reversed(p), black: { mono: '#000000' }, white: { mono: '#FFFFFF' } });
const logoFiles = (p) => Object.fromEntries(Object.entries({ horizontal: logo.horizontal, stacked: logo.stacked, icon: logo.icon, 'icon-small': logo.iconSmall }).flatMap(([form, fn]) => Object.entries(inks(p)).map(([ink, c]) => [`virtrigaud-${form}-${ink}.svg`, fn(c)])));
// Strata field: solid layers folded at the angle of the mark (rise 74 over run 192), each with a lit and a shaded face.
const strata = (layers) => { const W = 384, r = 74; let o = '', y = -r; while (y < 400) for (const [lit, shade, t] of layers) { for (let X = 0; X < 1536; X += W) o += `<path fill="${lit}" d="M${X} ${y}l${W / 2} ${r}v${t + 1}l-${W / 2}-${r}z"/><path fill="${shade}" d="M${X + W} ${y}l-${W / 2} ${r}v${t + 1}l${W / 2}-${r}z"/>`; y += t; } return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o}</svg>\n`; };
const strataLight = (p) => { const l = p.logo.light, b = p.brand; return strata([[b.brand, l.facet, 70], [b.signal, p.dark.signal, 22], [l.facet, l.rock, 54], [b.stone, p.light.line, 14], [l.rock, l.facet, 40]]); };

rmSync(join(root, 'dist'), { recursive: true, force: true });
write('dist/tokens.css', tokensCss);
write('dist/fonts.css', `${HEAD}${faces('fonts/')}\n`);
cpSync(join(root, 'src/fonts'), join(root, 'dist/fonts'), { recursive: true });
write('dist/components.css', HEAD + read('src/components/components.css'));
for (const [f, s] of Object.entries(logoFiles(active))) write(`dist/logos/${f}`, s);
write('dist/patterns/strata.svg', strataLight(active));

// ---------- the Claude Design System artifact (project/ tree) ----------
const A = 'dist/claude/project';
const colour = [...Object.keys(active.light), ...Object.keys(base.status.light)].map((k) => ({ name: k, value: { light: active.light[k] ?? base.status.light[k], dark: active.dark[k] ?? base.status.dark[k] }, usage: USAGE[k] }))
  .concat(Object.entries(fixed(active)).map(([k, v]) => ({ name: k, value: { light: v, dark: v }, usage: USAGE[k] })));
const list = (a) => ({ tokens: a.map(([name, value, usage]) => ({ name, value, usage })) });
write(`${A}/tokens.json`, JSON.stringify({ name: 'VirtRigaud', version: 1,
  color: { themes: [{ id: 'light', name: 'Light' }, { id: 'dark', name: 'Dark' }], tokens: colour },
  type: { fonts: FONTS.map((f) => ({ family: f.family, file: `fonts/${f.file}`, weight: f.weight, unicodeRange: f.range.replaceAll(',', ', ') })), families: base.families,
    groups: [['Headings', 'sans', base.type.slice(0, 4)], ['Text', 'sans', base.type.slice(4, 9)], ['Code', 'mono', base.type.slice(9)]].map(([name, family, st]) => ({ name, family, styles: st.map(([n, , fontSize, lh, fontWeight, letterSpacing, usage]) => ({ name: n, fontSize, lineHeight: +lh, fontWeight, letterSpacing, usage })) })) },
  spacing: list(base.space), radius: list(base.radius) }, null, 1));
write(`${A}/README.md`, read('src/brand-book.md'));
for (const f of FONTS) cpSync(join(root, 'src/fonts', f.file), join(root, A, 'fonts', f.file));
write(`${A}/components/bundle.css`, read('src/components/components.css'));
const comps = readdirSync(join(root, 'src/components'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const preview = {};
for (const c of comps) {
  const [marker, ...rest] = read(`src/components/${c}/preview.html`).split('\n'); preview[c] = rest.join('\n');
  write(`${A}/components/${c}/preview.html`, `${marker}\n<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>${c}</title><style>body{margin:0;padding:12px;background:var(--bg)}</style></head><body class="vr">\n${preview[c]}</body></html>\n`);
  write(`${A}/components/${c}/README.md`, read(`src/components/${c}/README.md`));
}
write(`${A}/components/Cover/preview.html`, read('src/cover.html'));
for (const [f, s] of Object.entries(logoFiles(active))) write(`dist/claude/assets/Logos/${f}`, s);
write('dist/claude/assets/Patterns/strata.svg', strataLight(active));
write(`${A}/assets/Logos/README.md`, 'The horizontal logo comes first, the stacked one fits square spaces, and the icon stands alone where the name is already present. Use icon-small below 32px. Suffixes: light for light grounds, dark for dark grounds, reversed for the accent colour, black and white for single-ink printing (pure #000000 or #FFFFFF).\n');
write(`${A}/assets/Patterns/README.md`, 'The strata field. Use it large, as a whole side or band of a cover or a slide, with no text on top of it.\n');

// ---------- pages ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fill = (tpl, map) => tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in map)) throw new Error(`no value for {{${k}}}`); return map[k]; });
const sw = (p, t, ks) => ks.map((k) => { const v = p[t][k] ?? p.brand[k]; return `<li><i style="background:${v}"></i><b>${k}</b><code>${v}</code></li>`; }).join('');
const inline = (s) => s.replace(/\n$/, '');
const mock = (p, t) => `<div class="side p-${p.id} vr" data-theme="${t}"><div class="lg">${inline(logo.horizontal(p.logo[t]))}</div><div class="vr-table-wrap"><table class="vr-table"><thead><tr><th>Name</th><th>Phase</th><th class="hide">Provider</th></tr></thead><tbody><tr><td class="mono">web-01</td><td><span class="vr-status vr-status--ok">Running</span></td><td class="hide">vsphere-prod</td></tr><tr><td class="mono">db-primary</td><td><span class="vr-status vr-status--busy">Reconfiguring</span></td><td class="hide">proxmox-edge</td></tr><tr><td class="mono">legacy-erp</td><td><span class="vr-status vr-status--error">Failed</span></td><td class="hide">vsphere-prod</td></tr></tbody></table></div><div class="row"><span class="vr-button vr-button--primary">Create VM</span><span class="vr-button vr-button--secondary">Take snapshot</span><span class="vr-button vr-button--quiet">View YAML</span></div><ul class="sw">${sw(p, t, ['accent', 'signal', 'ink', 'bg'])}</ul></div>`;
const scoped = palettes.map((p) => `.p-${p.id}{${vars(fixed(p))}}\n.p-${p.id}[data-theme="light"]{${theme(p, 'light')}}\n.p-${p.id}[data-theme="dark"]{${theme(p, 'dark')}}`).join('\n');
write('palettes.html', fill(read('src/palettes.tpl.html'), {
  css: `${faces('dist/fonts/')}\n:root{${scale}}\n${scoped}\n${read('src/components/components.css')}`,
  hero: palettes.map((p) => `<a href="#${p.id}" style="background:${p.brand.brand}">${inline(logo.icon(reversed(p)))}<b>${p.name}</b><span>${p.tagline}</span></a>`).join(''),
  original: inline(logo.horizontal(json('src/logo/original.json'))),
  sections: palettes.map((p) => `<section id="${p.id}"><div class="txt"><div><h2>${p.name}</h2><p>${esc(p.story)}</p></div><div><h3>For</h3><ul>${p.pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>Against</h3><ul>${p.cons.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div><div class="pair">${mock(p, 'light')}${mock(p, 'dark')}</div><div class="strata">${inline(strataLight(p))}</div></section>`).join('\n'),
  small: palettes.map((p) => `<div><span class="tab">${inline(logo.iconSmall(p.logo.light))}<em>${p.name}</em></span><span class="tab dk">${inline(logo.iconSmall(p.logo.dark))}<em>${p.name}</em></span></div>`).join(''),
}));
const both = (body) => ['light', 'dark'].map((t) => `<div class="vr pane" data-theme="${t}">${body.replace(/\b(id|for)="(f\d)"/g, `$1="${t}-$2"`)}</div>`).join('');
write('index.html', fill(read('src/index.tpl.html'), {
  palette: active.name,
  logoLight: inline(logo.horizontal(active.logo.light)), logoDark: inline(logo.horizontal(active.logo.dark)), rev: inline(logo.stacked(reversed(active))), mono: inline(logo.icon({ mono: '#000000' })), small: inline(logo.iconSmall(active.logo.light)),
  strata: inline(strataLight(active)),
  colours: colour.map((c) => `<tr><td><code>${c.name}</code></td><td><i style="background:${c.value.light}"></i><code>${c.value.light}</code></td><td><i style="background:${c.value.dark}"></i><code>${c.value.dark}</code></td><td>${c.usage}</td></tr>`).join('\n'),
  type: base.type.map(([n, f, s, , w, , u]) => `<div><p class="${n}">${f === 'mono' ? 'kubectl get virtualmachine web-01' : 'One API, many hypervisors'}</p><small><code>${n}</code> ${s}, ${w}. ${u}</small></div>`).join(''),
  space: base.space.map(([n, v, u]) => `<div><i style="width:${v}"></i><code>${n}</code><small>${u}</small></div>`).join(''),
  components: comps.map((c) => `<h3 class="h3">${c}</h3><p class="lead">${esc(read(`src/components/${c}/README.md`).split('\n')[0]).replace(/`([^`]+)`/g, '<code>$1</code>')}</p><div class="pair">${both(preview[c])}</div>`).join('\n'),
}));
console.log(`built with palette "${active.id}" (${config.status}): ${comps.length} components, ${colour.length} colours`);
