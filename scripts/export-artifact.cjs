#!/usr/bin/env node
// Writes the Claude Design System artifact's files from this repository, so the artifact is derived from
// packages/design/tokens.json and never edited as a second source.
//
//   node scripts/export-artifact.cjs <out-dir>
//
// It writes <out-dir>/project/: tokens.json (the artifact's list-shaped format), README.md (the brand
// book), fonts/, components/bundle.css and one folder per component (README.md + preview.html), the
// Cover, and assets/Logos/README.md. The logo SVGs are uploaded to the artifact as assets and named in
// its index (project/design-system.json), which this script does not write: the index carries the
// upload ids and goes last.
'use strict';
const fs = require('fs');
const path = require('path');
const { loadTokens, staticTokens } = require('../packages/design/scripts/build.cjs');

const repo = path.join(__dirname, '..');
const out = path.resolve(process.argv[2] || 'artifact-export');
const proj = path.join(out, 'project');
const t = loadTokens();
const write = (rel, content) => {
  const f = path.join(proj, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
};

// ---------------------------------------------------------------------------- tokens.json
const steelUsage = {
  50: 'Inner wells and row hover on light surfaces.',
  100: 'The top plate: the light canvas.',
  200: 'Light table heads, tags, segmented tracks.',
  300: 'Dark-theme body copy.',
  400: 'The middle plate. Idle (Available) hosts.',
  500: 'The bottom plate. Unknown state.',
  600: 'Middle plate of the mark on light grounds.',
  700: 'Light-theme body copy.',
  800: 'Dark raised surfaces; light terminal bar.',
  850: 'Dark table heads and hover.',
  900: 'Dark surfaces; the light theme\'s terminal ground.',
  925: 'Dark sidebar and inner wells.',
  950: 'The dark canvas.',
};
const darkNotes = {
  'accent-soft': 'Dark: a burnt amber tint, since the light forge would glare.',
  link: 'Dark: forge light.',
};
const colors = [];
for (const [k, v] of Object.entries(t.color.base)) colors.push({ name: k, value: v, usage: 'Pure white: text on ready, progress and error fills, and the one-colour white logo.' });
for (const [k, v] of Object.entries(t.color.brand)) colors.push({ name: k, value: v, usage: t.notes.brand[k] });
for (const [k, v] of Object.entries(t.color.steel)) colors.push({ name: `steel-${k}`, value: v, usage: `Steel ${k}. ${steelUsage[k]}` });
for (const [k, v] of Object.entries(t.color.status)) colors.push({ name: `status-${k}`, value: v, usage: t.notes.status[k] });
for (const k of Object.keys(t.themes.light)) {
  const usage = [t.notes.light[k] || k, darkNotes[k]].filter(Boolean).join('. ');
  colors.push({ name: k, value: { light: t.themes.light[k], dark: t.themes.dark[k] }, usage: usage.endsWith('.') ? usage : `${usage}.` });
}

const LATIN = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';
const EXT = 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF';
const fonts = [];
const fontFiles = [];
for (const [sub, range] of [['latin', LATIN], ['latin-ext', EXT]]) {
  fonts.push({ family: 'Archivo', file: `fonts/Archivo-${sub}.woff2`, weight: '100 900', style: 'normal', unicodeRange: range });
  fontFiles.push(`Archivo-${sub}.woff2`);
  for (const w of ['400', '500']) {
    fonts.push({ family: 'DM Mono', file: `fonts/DMMono-${w}-${sub}.woff2`, weight: w, style: 'normal', unicodeRange: range });
    fontFiles.push(`DMMono-${w}-${sub}.woff2`);
  }
}
const style = (name, usage, sample) => {
  const s = t.font.size[name];
  return { name, fontSize: s.size, lineHeight: Number(s.lineHeight), fontWeight: s.weight, letterSpacing: s.tracking, usage: `${usage} Archivo width ${s.stretch}%.`.replace(' Archivo width 100%.', ''), sample };
};
const type = {
  fonts,
  families: {
    sans: t.font.familyList.sans.map(n => (/\s/.test(n) ? `"${n}"` : n)).join(', '),
    mono: t.font.familyList.mono.map(n => (/\s/.test(n) ? `"${n}"` : n)).join(', '),
  },
  groups: [
    { name: 'Display and headings', family: 'sans', styles: [
      style('display', 'Hero lines on the site and the cover. One per page.', 'Bare metal, declared'),
      style('h1', 'Page titles.', 'Provision a PhysicalHost'),
      style('h2', 'Section titles.', 'Inspection report'),
      style('h3', 'Card and panel titles.', 'Redfish connection'),
    ] },
    { name: 'Text', family: 'sans', styles: [
      style('body-lg', 'Lead paragraphs on the site and docs.', 'Beskar7 powers the host on over Redfish and boots the inspector over iPXE.'),
      style('body', 'Running text, table cells, form values.', 'A claim honours the Machine\'s failure domain and never reaches outside it.'),
      style('label', 'Buttons, form labels, status text, tabs.', 'Target disk'),
    ] },
    { name: 'Mono', family: 'mono', styles: [
      style('overline', 'Section eyebrows and table heads, upper-case.', 'FAILURE DOMAIN · RACK-A'),
      style('mono', 'Everything a machine wrote: resource names, MACs, digests, YAML, terminal output.', 'b7://capi-system/bmh-r12-04'),
    ] },
  ],
};
const spaceUsage = { 4: 'Icon-to-text gaps, tight stacks.', 8: 'Gap inside a control; status plate to label.', 12: 'Control padding; gap between related fields.', 16: 'Default gap; table cell padding; the page gutter on phones.', 24: 'Card padding; gap between sibling cards.', 32: 'Gap between groups inside a section.', 48: 'Page padding on desktop.', 64: 'Between sections on phones.', 96: 'Between sections on desktop.' };
const radiusUsage = { sm: 'Tags, badges and status pills.', base: 'The default: buttons, inputs, cards, tables.', lg: 'Dialogs and floating panels.', full: 'Avatars and toggles only; never buttons.' };
const tokens = {
  name: 'Beskar7',
  version: 1,
  meta: {
    source: 'github', repo: 'beskar7/design', package: 'packages/design',
    paths: { tokens: ['packages/design/tokens.json'], fonts: ['packages/design/src/assets/fonts'], assets: ['packages/design/src/assets/logos'], docs: ['README.md', 'Beskar7 - Foundations.html'] },
    note: 'Generated by scripts/export-artifact.cjs. Edit packages/design/tokens.json in the repository, not here.',
  },
  color: { themes: [{ id: 'light', name: 'Light' }, { id: 'dark', name: 'Dark' }], tokens: colors },
  type,
  spacing: { tokens: t.space.map(n => ({ name: `space-${n}`, value: `${n}px`, usage: spaceUsage[n] })) },
  radius: { note: t.radiusNote, tokens: Object.entries(t.radius).map(([k, v]) => ({ name: `radius-${k}`, value: v, usage: radiusUsage[k] })) },
};
write('tokens.json', JSON.stringify(tokens, null, 2) + '\n');

for (const f of fontFiles) {
  fs.mkdirSync(path.join(proj, 'fonts'), { recursive: true });
  fs.copyFileSync(path.join(repo, 'packages/design/src/assets/fonts', f), path.join(proj, 'fonts', f));
}

// ---------------------------------------------------------------------------- bundle.css
// The artifact compiles colours, spacing and radii into its own tokens.css; the type scale, weights,
// widths and motion have no family there, so the bundle declares them ahead of the components.
const stat = staticTokens(t);
const extra = Object.fromEntries(Object.entries(stat).filter(([k]) => /^(text-|font-weight-|font-stretch-|duration-|ease-out|page-max)/.test(k)));
const bundleCss = [
  '/* Beskar7 component layer, from packages/design/src/styles/components.css. Generated by scripts/export-artifact.cjs. */',
  ':root {', ...Object.entries(extra).map(([k, v]) => `  --${k}: ${v};`), '}',
  '@media (prefers-reduced-motion: reduce) { :root { --duration-fast: 0ms; --duration-base: 0ms; --duration-slow: 0ms; } }',
  '',
  fs.readFileSync(path.join(repo, 'packages/design/src/styles/components.css'), 'utf8'),
].join('\n');
write('components/bundle.css', bundleCss);

// ---------------------------------------------------------------------------- components
const comps = {
  Button: {
    group: 'Actions', height: 120,
    readme: `# Button

A button starts an action on a host or a machine; one primary per view.

- **Primary** (\`vr-btn vr-btn--primary\`): forge amber with void ink. The one action the view exists for: Claim host, Create cluster.
- **Secondary** (\`vr-btn--secondary\`): white or surface with a \`line-strong\` border. Every other action.
- **Ghost** (\`vr-btn--ghost\`): no ground until hover. Toolbars and inline actions such as View YAML.
- **Danger** (\`vr-btn--danger\`): \`status-error\` with white ink. Release host, Delete machine; always behind a confirmation step.
- Sizes: \`vr-btn--sm\` (28px) for tables and cards, default 36px, \`vr-btn--lg\` (44px) for the site.
- Labels say what happens, verb first, sentence case. Never "OK" or "Submit".
- Disabled buttons keep their label and drop to 45% opacity; say why nearby.

The consumer provides the \`<button>\` (or \`<a>\`) and its handler; the classes only style it. Focus shows a 2px \`accent-line\` ring.`,
    html: `<div class="vr pv" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
  <button class="vr-btn vr-btn--primary" type="button">Claim host</button>
  <button class="vr-btn vr-btn--secondary" type="button">Re-run inspection</button>
  <button class="vr-btn vr-btn--ghost" type="button">View YAML</button>
  <button class="vr-btn vr-btn--danger" type="button">Release host</button>
  <button class="vr-btn vr-btn--primary vr-btn--sm" type="button">Claim</button>
  <button class="vr-btn vr-btn--primary" type="button" disabled>Claim host</button>
</div>`,
  },
  Status: {
    group: 'Status', height: 150,
    readme: `# Status

A status is a small plate, an isometric rhombus in the state's colour, beside ink text naming the state as the API writes it.

| Class | Token | API states |
|---|---|---|
| \`vr-tone-ready\` | \`status-ready\` | Ready, Provisioned, Complete |
| \`vr-tone-progress\` | \`status-progress\` | Enrolling, Inspecting, Deploying, Provisioning, Booting |
| \`vr-tone-claimed\` | \`accent\` | InUse |
| \`vr-tone-idle\` | \`status-idle\` | Available |
| \`vr-tone-warning\` | \`status-warning\` | a False condition that is not terminal |
| \`vr-tone-error\` | \`status-error\` | Error, Failed, Timeout |
| \`vr-tone-unknown\` | \`status-unknown\` | Unknown, or no state yet |

Markup: \`<span class="vr-status vr-tone-ready">Ready</span>\`. Add \`data-pulse\` to a progress state only; it stops under reduced motion. The text carries the meaning, so the plate never stands alone.`,
    html: `<div class="vr pv" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px 24px">
  <span class="vr-status vr-tone-ready">Ready</span>
  <span class="vr-status vr-tone-progress" data-pulse>Inspecting</span>
  <span class="vr-status vr-tone-claimed">InUse</span>
  <span class="vr-status vr-tone-idle">Available</span>
  <span class="vr-status vr-tone-warning">Degraded</span>
  <span class="vr-status vr-tone-error">Error</span>
  <span class="vr-status vr-tone-unknown">Unknown</span>
</div>`,
  },
  Badge: {
    group: 'Status', height: 96,
    readme: `# Badge

A badge is a small filled tag for a count or a short machine label: a zone, a disk count, an image tag.

\`vr-badge\` alone sits on \`raised\` with ink. Add a tone class (\`vr-tone-ready\` …) for a filled state colour with its own ink, or \`vr-badge--outline\` for a hairline version. Text is DM Mono at 12px; keep it to one or two words. Use Status, not a badge, for a host's state.`,
    html: `<div class="vr pv" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
  <span class="vr-badge">rack-a</span>
  <span class="vr-badge">2 × 960 GB</span>
  <span class="vr-badge vr-tone-ready">3 ready</span>
  <span class="vr-badge vr-tone-progress">1 deploying</span>
  <span class="vr-badge vr-tone-error">1 failed</span>
  <span class="vr-badge vr-tone-claimed">claimed</span>
  <span class="vr-badge vr-badge--outline vr-tone-idle">v0.13.0</span>
</div>`,
  },
  HostCard: {
    group: 'Data', height: 230,
    readme: `# HostCard

A host card shows one PhysicalHost or Beskar7Machine: its name, status and a key/value list of the facts an operator checks first.

- \`vr-card\` is \`surface\` with a \`line\` hairline and \`radius-base\`; no shadow. \`vr-card--inset\` sits on \`inner\`.
- \`vr-card__head\` holds the name (\`vr-label\`) and the status.
- \`vr-kv\` is a two-column \`<dl>\`: labels in \`muted\`, values in DM Mono so MACs, addresses and digests line up and wrap anywhere.
- Never show BMC passwords or a URL with credentials in it. Show the BMC address alone.`,
    html: `<div class="vr pv" style="max-width:420px">
  <div class="vr-card">
    <div class="vr-card__head"><span class="vr-label">bmh-r12-02</span><span class="vr-status vr-tone-claimed">InUse</span></div>
    <dl class="vr-kv">
      <dt>Provider ID</dt><dd>b7://capi-system/bmh-r12-02</dd>
      <dt>BMC</dt><dd>https://10.20.0.42</dd>
      <dt>Boot MAC</dt><dd>3c:ec:ef:41:9a:10</dd>
      <dt>Zone</dt><dd>rack-a</dd>
      <dt>Image</dt><dd>sha256:9f2c7d…e41a</dd>
    </dl>
  </div>
</div>`,
  },
  HostsTable: {
    group: 'Data', height: 260,
    readme: `# HostsTable

The hosts table is the main inventory view: one row per PhysicalHost, scanned for state.

- Wrap in \`vr-table-wrap\` (it scrolls sideways on phones; the page never does).
- Heads are DM Mono overlines on \`head\`; cells are 13px Archivo with tabular numbers; names and machine refs take \`vr-mono\`.
- Put the status second, right after the name, so the column of plates can be read down the rack.
- Empty values read "none", never a dash or a blank.`,
    html: `<div class="vr pv">
  <div class="vr-table-wrap"><table class="vr-table">
    <thead><tr><th>Host</th><th>State</th><th>Zone</th><th>Machine</th><th>Power</th></tr></thead>
    <tbody>
      <tr><td class="vr-mono">bmh-r12-01</td><td><span class="vr-status vr-tone-ready">Ready</span></td><td>rack-a</td><td class="vr-mono">k3s-cp-0</td><td>On</td></tr>
      <tr><td class="vr-mono">bmh-r12-02</td><td><span class="vr-status vr-tone-progress" data-pulse>Deploying</span></td><td>rack-a</td><td class="vr-mono">k3s-md-7xq2c</td><td>On</td></tr>
      <tr><td class="vr-mono">bmh-r12-03</td><td><span class="vr-status vr-tone-idle">Available</span></td><td>rack-b</td><td>none</td><td>Off</td></tr>
      <tr><td class="vr-mono">bmh-r12-04</td><td><span class="vr-status vr-tone-error">Error</span></td><td>rack-b</td><td class="vr-mono">k3s-md-p9w4d</td><td>On</td></tr>
    </tbody>
  </table></div>
</div>`,
  },
  Phases: {
    group: 'Status', height: 110,
    readme: `# Phases

Phases show where a host is on its provisioning path: Enrolling, Inspecting, Deploying, Ready.

\`<ol class="vr-phases">\` with one \`vr-phase\` per step, numbered by CSS. Mark finished steps \`data-state="done"\` (a \`status-ready\` rule underneath), the current one \`data-state="current"\` (a forge rule), and a step that failed \`data-state="failed"\`. Use the phase names the controller reports; do not add steps it does not have.`,
    html: `<div class="vr pv" style="display:grid;gap:12px">
  <ol class="vr-phases"><li class="vr-phase" data-state="done">Enrolling</li><li class="vr-phase" data-state="done">Inspecting</li><li class="vr-phase" data-state="current">Deploying</li><li class="vr-phase">Ready</li></ol>
  <ol class="vr-phases"><li class="vr-phase" data-state="done">Enrolling</li><li class="vr-phase" data-state="failed">Inspecting</li><li class="vr-phase">Deploying</li><li class="vr-phase">Ready</li></ol>
</div>`,
  },
  Alert: {
    group: 'Feedback', height: 230,
    readme: `# Alert

An alert explains a condition in place: what happened, then what the operator can do.

\`vr-alert\` plus a tone. Progress and unknown sit on \`inner\`; warning on \`warn-bg\`; error on \`danger-bg\`. The title (\`vr-alert__title\`) is the condition's reason as the API names it when there is one (BootstrapDataUnavailable); the body is one or two plain sentences ending with the fix. No icons beyond the plate, no apologies.`,
    html: `<div class="vr pv" style="display:grid;gap:12px">
  <div class="vr-alert vr-tone-progress"><span class="vr-alert__title">Inspection running</span><span class="vr-alert__body">The inspector booted on bmh-r12-02 and is collecting hardware details.</span></div>
  <div class="vr-alert vr-tone-warning"><span class="vr-alert__title">BMC unreachable</span><span class="vr-alert__body">The last three power queries timed out. Beskar7 keeps retrying; the host is not marked failed.</span></div>
  <div class="vr-alert vr-tone-error"><span class="vr-alert__title">BootstrapDataUnavailable</span><span class="vr-alert__body">The Machine's bootstrap Secret does not exist. Create it, then delete the Beskar7Machine to retry.</span></div>
</div>`,
  },
  Field: {
    group: 'Forms', height: 200,
    readme: `# Field

A field is a label, a control and one line of help or error beneath it.

\`<label class="vr-field">\` wraps \`vr-label\`, the control (\`vr-input\`, \`vr-select\`) and \`vr-field__hint\` or \`vr-field__error\`. Controls are 36px with a \`line-strong\` border (3:1 on surface). Use \`vr-input--mono\` for addresses, MACs and resource names. Set \`aria-invalid="true"\` on a failing control; the error line says what is wrong and how to fix it.`,
    html: `<div class="vr pv" style="display:grid;gap:16px;max-width:420px">
  <label class="vr-field"><span class="vr-label">BMC address</span><input class="vr-input vr-input--mono" id="pv-bmc" value="https://10.20.0.42"><span class="vr-field__hint">Redfish endpoint. Self-signed BMCs need a CA bundle Secret.</span></label>
  <label class="vr-field"><span class="vr-label">Credentials Secret</span><input class="vr-input" id="pv-secret" aria-invalid="true" value="bmc-r12"><span class="vr-field__error">Secret bmc-r12 has no password key. Add one and save again.</span></label>
</div>`,
  },
  Tabs: {
    group: 'Navigation', height: 80,
    readme: `# Tabs

Tabs switch between views of one resource: Overview, Inspection, Conditions, Events.

\`vr-tabs\` (role tablist) holds \`vr-tab\` buttons (role tab, \`aria-selected\`). The selected tab is ink with a 2px \`accent-line\` rule; the rest are \`muted\`. The row scrolls sideways on narrow screens. The consumer wires selection and the panels.`,
    html: `<div class="vr pv"><div class="vr-tabs" role="tablist"><button class="vr-tab" role="tab" aria-selected="true" type="button">Overview</button><button class="vr-tab" role="tab" aria-selected="false" type="button">Inspection</button><button class="vr-tab" role="tab" aria-selected="false" type="button">Conditions</button><button class="vr-tab" role="tab" aria-selected="false" type="button">Events</button></div></div>`,
  },
  Terminal: {
    group: 'Data', height: 200,
    readme: `# Terminal

The terminal shows commands and their output, in docs and on the site.

\`vr-terminal\` is \`code\` ground with \`code-ink\` text in DM Mono; \`vr-terminal__bar\` names the context (namespace, tool). Wrap the prompt in \`vr-prompt\` (forge, not selectable) and comments in \`vr-comment\`. Show real commands against real resource kinds; long lines scroll inside the block.`,
    html: `<div class="vr pv"><div class="vr-terminal"><div class="vr-terminal__bar">capi-system · kubectl</div><pre><span class="vr-prompt">$ </span>kubectl get physicalhosts -n capi-system
NAME         STATE        ZONE     CONSUMER       AGE
bmh-r12-01   Ready        rack-a   k3s-cp-0       14d
bmh-r12-02   Deploying    rack-a   k3s-md-7xq2c   6m
<span class="vr-comment"># see .status.conditions for a terminal reason</span></pre></div></div>`,
  },
};
const previewCss = '<style>html,body{margin:0;background:var(--bg)}.pv{padding:16px;background:transparent}</style>';
for (const [name, c] of Object.entries(comps)) {
  write(`components/${name}/README.md`, c.readme + '\n');
  write(`components/${name}/preview.html`, `<!-- @dsCard group="${c.group}" height=${c.height} -->\n${previewCss}\n${c.html}\n`);
}

// ---------------------------------------------------------------------------- cover
// Blocks right of x=480; the name bottom-left on the ground.
const cover = `<!-- @dsCard height=300 -->
<style>
  html, body { margin: 0; background: var(--bg); }
  .cv { position: relative; width: 960px; height: 300px; overflow: hidden; background: var(--bg); }
  .cv svg { position: absolute; inset: 0; }
  .slab { fill: var(--ink); }
  .forge { fill: var(--forge); }
  .p2 { fill: var(--plate-2); }
  .p3 { fill: var(--steel-600); }
  .lat { fill: var(--muted); }
  .cut { fill: var(--bg); }
  .hot { fill: var(--forge); }
  .name { position: absolute; left: 48px; bottom: 48px; width: 420px; }
  .name h1 { margin: 0; font-family: var(--font-sans); font-size: 104px; line-height: 0.92; font-weight: 680; font-stretch: 115%; letter-spacing: -0.035em; color: var(--ink); }
  .name p { margin: 16px 0 0; font-family: var(--font-sans); font-size: 14px; line-height: 1.4; color: var(--muted); }
</style>
<div class="cv">
  <svg viewBox="0 0 960 300" width="960" height="300" aria-hidden="true">
    <!-- blocks: ink slab 384x300 (bleeds top, right, bottom), forge 160x96, plate-2 96x64, steel-600 96x32; radius-base 3 on the free blocks.
         arrangement: one tall slab with satellites stacked down its left edge, like plates leaving the rack.
         pattern: isometric plates (rhombi at the mark's 1.63 slope) in a 6x5 lattice on the slab; "one plate shape carries status everywhere".
         scales: lattice pitch 48 (space-48) by 32 (space-32), plate 40x24.5, gaps space-24, slab inset space-96 from x=480. -->
    <rect class="slab" x="576" y="0" width="384" height="300"/>
    <rect class="forge" x="496" y="172" width="160" height="96" rx="3"/>
    <rect class="p2" x="520" y="76" width="96" height="64" rx="3"/>
    <rect class="p3" x="544" y="32" width="96" height="32" rx="3"/>
    <g id="lat"></g>
  </svg>
  <div class="name"><h1>Beskar7</h1><p>Steel from the mark, forge amber for action: the design system for the Beskar7 bare-metal provider.</p></div>
</div>
<script>
  const g = document.getElementById('lat');
  const hot = new Set(['2,3']), cut = new Set(['4,1', '1,4', '5,3']);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
    const x = 688 + c * 48 + (r % 2) * 24, y = 40 + r * 40;
    if (x > 940) continue;
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    p.setAttribute('points', \`\${x},\${y - 12} \${x + 20},\${y} \${x},\${y + 12} \${x - 20},\${y}\`);
    const k = r + ',' + c;
    p.setAttribute('class', hot.has(k) ? 'hot' : cut.has(k) ? 'cut' : 'lat');
    g.appendChild(p);
  }
</script>
`;
write('components/Cover/preview.html', cover);

// ---------------------------------------------------------------------------- assets README
write('assets/Logos/README.md', `# Logos

The Beskar7 mark is an isometric stack of three plates. Generated by \`scripts/build-logos.py\` in the design repository; never redraw or recolour it.

- \`*-color-dark.svg\`: plates in plate-1, plate-2, plate-3, for \`void\` or any dark ground.
- \`*-color-light.svg\`: plates in void, steel-600, plate-3, for the light canvas.
- \`*-white.svg\`, \`*-black.svg\`: one colour (white, or void ink), for forge amber, photos and single-colour print.
- Lockups: \`mark\` alone, \`horizontal\` (mark left of the wordmark), \`stacked\` (mark above).

Clear space: one plate thickness on every side. Minimum: 20px tall for the mark, 96px wide for the horizontal logo.
`);

// ---------------------------------------------------------------------------- README (brand book)
write('README.md', fs.readFileSync(path.join(repo, 'docs/brand-book.md'), 'utf8'));

console.log(`wrote ${proj}`);
