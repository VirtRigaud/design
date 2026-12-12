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
const { execFileSync } = require('child_process');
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
// What a neutral step is for is read from the themes, so the note cannot drift from the tokens.
const usedBy = (hex) => {
  const by = ['light', 'dark'].map((m) => [m, Object.keys(t.themes[m]).filter((k) => String(t.themes[m][k]).toUpperCase() === hex.toUpperCase())]);
  return by.filter(([, ks]) => ks.length).map(([m, ks]) => `${m}: ${ks.join(', ')}`).join('; ') || 'a step between two used ones';
};
const darkNotes = { signal: 'The snow line of the mark: a highlight, never a state.' };
const colors = [];
for (const [k, v] of Object.entries(t.color.base)) colors.push({ name: k, value: v, usage: 'Pure white: text on ready, progress and error fills, and the one-colour white logo.' });
for (const [k, v] of Object.entries(t.color.brand)) colors.push({ name: k, value: v, usage: t.notes.brand[k] });
for (const [k, v] of Object.entries(t.color.lichen)) colors.push({ name: `lichen-${k}`, value: v, usage: `Neutral ${k}. ${usedBy(v)}.` });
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
  fonts.push({ family: 'Inter', file: `fonts/Inter-${sub}.woff2`, weight: '100 900', style: 'normal', unicodeRange: range });
  fonts.push({ family: 'JetBrains Mono', file: `fonts/JetBrainsMono-${sub}.woff2`, weight: '100 800', style: 'normal', unicodeRange: range });
  fontFiles.push(`Inter-${sub}.woff2`, `JetBrainsMono-${sub}.woff2`);
}
const style = (name, usage, sample) => {
  const s = t.font.size[name];
  return { name, fontSize: s.size, lineHeight: Number(s.lineHeight), fontWeight: s.weight, letterSpacing: s.tracking, usage, sample };
};
const type = {
  fonts,
  families: {
    sans: t.font.familyList.sans.map(n => (/\s/.test(n) ? `"${n}"` : n)).join(', '),
    mono: t.font.familyList.mono.map(n => (/\s/.test(n) ? `"${n}"` : n)).join(', '),
  },
  groups: [
    { name: 'Display and headings', family: 'sans', styles: [
      style('display', 'Hero lines on the site and the cover. One per page.', 'One API for your VMs'),
      style('h1', 'Page titles.', 'Move a VM between providers'),
      style('h2', 'Section titles.', 'What a migration does'),
      style('h3', 'Card and panel titles.', 'Storage for the transfer'),
    ] },
    { name: 'Text', family: 'sans', styles: [
      style('body-lg', 'Lead paragraphs on the site and docs.', 'VirtRigaud manages virtual machines on vSphere, libvirt/KVM and Proxmox VE.'),
      style('body', 'Running text and form values.', 'The source VM is kept until you delete it.'),
      style('label', 'Buttons, form labels, table cells, status text, tabs.', 'Power state'),
    ] },
    { name: 'Mono', family: 'mono', styles: [
      style('overline', 'Section eyebrows and table heads, upper-case.', 'PROVIDER · LIBVIRT-LAB'),
      style('mono', 'Everything a machine reads: resource names, addresses, YAML, terminal output.', 'qemu+ssh://virtrigaud@kvm-01.example.com/system'),
    ] },
  ],
};
const spaceUsage = { 4: 'Icon-to-text gaps, tight stacks.', 8: 'Gap inside a control; status shape to label.', 12: 'Control padding; gap between related fields.', 16: 'Default gap; table cell padding; the page gutter on phones.', 24: 'Card padding; gap between sibling cards.', 32: 'Gap between groups inside a section.', 48: 'Page padding on desktop.', 64: 'Between sections on phones.', 96: 'Between sections on desktop.' };
const radiusUsage = { sm: 'Tags, badges and status pills.', base: 'The default: buttons, inputs, cards, tables.', lg: 'Dialogs and floating panels.', full: 'Avatars and toggles only; never buttons.' };
const tokens = {
  name: 'VirtRigaud',
  version: 1,
  meta: {
    source: 'github', repo: 'VirtRigaud/design', package: 'packages/design',
    paths: { tokens: ['packages/design/tokens.json'], fonts: ['packages/design/src/assets/fonts'], assets: ['packages/design/src/assets/logos'], docs: ['README.md', 'VirtRigaud - Foundations.html'] },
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
// The artifact compiles colours, spacing and radii into its own tokens.css; the type scale, weights
// and motion have no family there, so the bundle declares them ahead of the components.
const stat = staticTokens(t);
const extra = Object.fromEntries(Object.entries(stat).filter(([k]) => /^(text-|font-weight-|duration-|ease-out|page-max)/.test(k)));
const bundleCss = [
  '/* VirtRigaud component layer, from packages/design/src/styles/components.css. Generated by scripts/export-artifact.cjs. */',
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

A button starts an action on a VM, a migration or a provider; one primary per view.

- **Primary** (\`vr-btn vr-btn--primary\`): forest green. The one action the view exists for: Create VM, Start migration.
- **Secondary** (\`vr-btn--secondary\`): surface with a \`line-strong\` border. Every other action.
- **Ghost** (\`vr-btn--ghost\`): no ground until hover. Toolbars and inline actions such as View YAML.
- **Danger** (\`vr-btn--danger\`): \`status-error\` with white text. Delete VM, Revert; always behind a confirmation step.
- Sizes: \`vr-btn--sm\` (28px) for tables and cards, default 36px, \`vr-btn--lg\` (44px) for the site.
- Labels say what happens, verb first, sentence case. Never "OK" or "Submit".`,
    html: `<div class="vr pv" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
  <button class="vr-btn vr-btn--primary" type="button">Create VM</button>
  <button class="vr-btn vr-btn--secondary" type="button">Take snapshot</button>
  <button class="vr-btn vr-btn--ghost" type="button">View YAML</button>
  <button class="vr-btn vr-btn--danger" type="button">Delete VM</button>
  <button class="vr-btn vr-btn--primary vr-btn--sm" type="button">Create</button>
  <button class="vr-btn vr-btn--primary" type="button" disabled>Create VM</button>
</div>`,
  },
  Status: {
    group: 'Status', height: 150,
    readme: `# Status

A status is a shape and a colour beside ink text naming the phase as the API writes it. The shapes differ, so a list reads in greyscale.

| Class | Shape | Phases |
|---|---|---|
| \`vr-tone-ready\` | disc | Running, Ready, Completed |
| \`vr-tone-progress\` | half disc | Pending, Provisioning, Reconfiguring, Deleting; every migration phase before Ready |
| \`vr-tone-idle\` | ring | Stopped |
| \`vr-tone-warning\` | triangle | a False condition that is not terminal |
| \`vr-tone-error\` | diamond | Failed |
| \`vr-tone-unknown\` | dashes | no phase yet |
| \`vr-tone-accent\` | hexagon | not a state: the current item, or an emphasis |

Markup: \`<span class="vr-status vr-tone-ready">Running</span>\`. Add \`data-pulse\` to work under way only; it stops under reduced motion.`,
    html: `<div class="vr pv" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px 24px">
  <span class="vr-status vr-tone-ready">Running</span>
  <span class="vr-status vr-tone-progress" data-pulse>Provisioning</span>
  <span class="vr-status vr-tone-idle">Stopped</span>
  <span class="vr-status vr-tone-warning">Not healthy</span>
  <span class="vr-status vr-tone-error">Failed</span>
  <span class="vr-status vr-tone-unknown">Unknown</span>
</div>`,
  },
  Badge: {
    group: 'Status', height: 96,
    readme: `# Badge

A badge is a small filled tag for a count or a short machine label: a provider type, a disk count, a version.

\`vr-badge\` alone sits on \`raised\` with ink. Add a tone class (\`vr-tone-ready\` …) for a filled colour with its own ink, or \`vr-badge--outline\` for a hairline version. Keep it to one or two words. Use Status, not a badge, for a VM's phase.`,
    html: `<div class="vr pv" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
  <span class="vr-badge">libvirt</span>
  <span class="vr-badge">2 disks</span>
  <span class="vr-badge vr-tone-ready">31 running</span>
  <span class="vr-badge vr-tone-progress">2 importing</span>
  <span class="vr-badge vr-tone-error">1 failed</span>
  <span class="vr-badge vr-badge--outline vr-tone-idle">v0.4.3</span>
</div>`,
  },
  VMCard: {
    group: 'Data', height: 230,
    readme: `# VMCard

A card shows one VirtualMachine: its name, its phase and the facts an operator checks first.

- \`vr-card\` is \`surface\` with a \`line\` hairline; no shadow. \`vr-card--inset\` sits on \`inner\`.
- \`vr-card__head\` holds the name (\`vr-label\`) and the status.
- \`vr-kv\` is a two-column \`<dl>\`: labels in \`muted\`, values in JetBrains Mono so addresses and names line up.
- Never show a password, a token or a URL with credentials in it.`,
    html: `<div class="vr pv" style="max-width:420px">
  <div class="vr-card">
    <div class="vr-card__head"><span class="vr-label">web-01</span><span class="vr-status vr-tone-ready">Running</span></div>
    <dl class="vr-kv">
      <dt>Provider</dt><dd>vsphere-prod</dd>
      <dt>Class</dt><dd>web-tier</dd>
      <dt>Image</dt><dd>ubuntu-24</dd>
      <dt>IPs</dt><dd>192.0.2.11</dd>
    </dl>
  </div>
</div>`,
  },
  VMTable: {
    group: 'Data', height: 260,
    readme: `# VMTable

The main list view: one row per VirtualMachine, scanned for its phase.

- Wrap in \`vr-table-wrap\` (it scrolls sideways on phones; the page never does).
- Heads are mono overlines on \`head\`; names, providers and addresses take \`vr-mono\`.
- Put the phase second, right after the name, so the column of shapes can be read down the page.
- Empty values read "none", never a dash or a blank.`,
    html: `<div class="vr pv">
  <div class="vr-table-wrap"><table class="vr-table">
    <thead><tr><th>Name</th><th>Phase</th><th>Provider</th><th>Class</th><th>IPs</th></tr></thead>
    <tbody>
      <tr><td class="vr-mono">web-01</td><td><span class="vr-status vr-tone-ready">Running</span></td><td class="vr-mono">vsphere-prod</td><td class="vr-mono">web-tier</td><td class="vr-mono">192.0.2.11</td></tr>
      <tr><td class="vr-mono">app-01</td><td><span class="vr-status vr-tone-progress" data-pulse>Provisioning</span></td><td class="vr-mono">libvirt-lab</td><td class="vr-mono">web-tier</td><td class="vr-mono">none</td></tr>
      <tr><td class="vr-mono">db-01</td><td><span class="vr-status vr-tone-idle">Stopped</span></td><td class="vr-mono">vsphere-prod</td><td class="vr-mono">small</td><td class="vr-mono">none</td></tr>
      <tr><td class="vr-mono">batch-01</td><td><span class="vr-status vr-tone-error">Failed</span></td><td class="vr-mono">libvirt-lab</td><td class="vr-mono">small</td><td class="vr-mono">none</td></tr>
    </tbody>
  </table></div>
</div>`,
  },
  Phases: {
    group: 'Status', height: 170,
    readme: `# Phases

Phases show where a resource is on its path. A VMMigration goes through Validating, Snapshotting (when asked for), Exporting, Importing, Creating, Validating-Target, Ready.

\`<ol class="vr-phases">\` with one \`vr-phase\` per step, numbered by CSS. Mark finished steps \`data-state="done"\` (green rule), the current one \`data-state="current"\` (blue rule), and one that failed \`data-state="failed"\`. Use the names the controller reports; do not add steps it does not have.`,
    html: `<div class="vr pv" style="display:grid;gap:12px">
  <ol class="vr-phases"><li class="vr-phase" data-state="done">Validating</li><li class="vr-phase" data-state="done">Exporting</li><li class="vr-phase" data-state="current">Importing</li><li class="vr-phase">Creating</li><li class="vr-phase">Ready</li></ol>
  <ol class="vr-phases"><li class="vr-phase" data-state="done">Pending</li><li class="vr-phase" data-state="failed">Provisioning</li><li class="vr-phase">Running</li></ol>
</div>`,
  },
  Alert: {
    group: 'Feedback', height: 230,
    readme: `# Alert

An alert explains a condition in place: what happened, then what the reader can do.

\`vr-alert\` plus a tone. Progress and unknown sit on \`inner\`; warning on \`warn-bg\`; error on \`danger-bg\`. The title says the condition in words; the body is one or two plain sentences ending with the fix. No icon beyond the shape, no apologies.`,
    html: `<div class="vr pv" style="display:grid;gap:12px">
  <div class="vr-alert vr-tone-progress"><span class="vr-alert__title">The source VM is kept</span><span class="vr-alert__body">app-01 stays on libvirt-lab until you delete it.</span></div>
  <div class="vr-alert vr-tone-warning"><span class="vr-alert__title">A change is waiting for a restart</span><span class="vr-alert__body">Memory grows to 8Gi the next time app-01 is powered off and on.</span></div>
  <div class="vr-alert vr-tone-error"><span class="vr-alert__title">Migration failed while Exporting</span><span class="vr-alert__body">The source disk is locked. Power the VM off, then create a new migration.</span></div>
</div>`,
  },
  Field: {
    group: 'Forms', height: 200,
    readme: `# Field

A field is a label, a control and one line of help or error beneath it.

\`<label class="vr-field">\` wraps \`vr-label\`, the control (\`vr-input\`, \`vr-select\`) and \`vr-field__hint\` or \`vr-field__error\`. Controls are 36px with a \`line-strong\` border. Use \`vr-input--mono\` for endpoints, addresses and resource names. Set \`aria-invalid="true"\` on a failing control; the error says what is wrong and how to fix it.`,
    html: `<div class="vr pv" style="display:grid;gap:16px;max-width:420px">
  <label class="vr-field"><span class="vr-label">Endpoint</span><input class="vr-input vr-input--mono" id="pv-ep" value="qemu+ssh://virtrigaud@kvm-01.example.com/system"><span class="vr-field__hint">The libvirt host, reached over SSH.</span></label>
  <label class="vr-field"><span class="vr-label">Memory</span><input class="vr-input vr-input--mono" id="pv-mem" aria-invalid="true" value="4 gigs"><span class="vr-field__error">Write a quantity, such as 4Gi.</span></label>
</div>`,
  },
  Tabs: {
    group: 'Navigation', height: 80,
    readme: `# Tabs

Tabs switch between views of one resource: Overview, Snapshots, Conditions, Events.

\`vr-tabs\` (role tablist) holds \`vr-tab\` buttons (role tab, \`aria-selected\`). The selected tab is ink with a 2px \`accent-line\` rule; the rest are \`muted\`. The row scrolls sideways on narrow screens. The page wires selection and the panels.`,
    html: `<div class="vr pv"><div class="vr-tabs" role="tablist"><button class="vr-tab" role="tab" aria-selected="true" type="button">Overview</button><button class="vr-tab" role="tab" aria-selected="false" type="button">Snapshots</button><button class="vr-tab" role="tab" aria-selected="false" type="button">Conditions</button><button class="vr-tab" role="tab" aria-selected="false" type="button">Events</button></div></div>`,
  },
  Terminal: {
    group: 'Data', height: 200,
    readme: `# Terminal

The terminal shows commands and their output, in docs and on the site.

\`vr-terminal\` is the \`code\` ground, dark in both themes; \`vr-terminal__bar\` names the context (a file or a tool). Wrap the prompt in \`vr-prompt\` (birch gold, not selectable) and comments in \`vr-comment\`. Show real commands against real resource kinds; long lines scroll inside the block.`,
    html: `<div class="vr pv"><div class="vr-terminal"><div class="vr-terminal__bar">kubectl</div><pre><span class="vr-prompt">$ </span>kubectl get virtualmachines
NAME     PHASE          PROVIDER       IPS
web-01   Running        vsphere-prod   192.0.2.11
app-01   Provisioning   libvirt-lab
<span class="vr-comment"># the manifest is the same on every provider</span></pre></div></div>`,
  },
};
const previewCss = '<style>html,body{margin:0;background:var(--bg)}.pv{padding:16px;background:transparent}</style>';
for (const [name, c] of Object.entries(comps)) {
  write(`components/${name}/README.md`, c.readme + '\n');
  write(`components/${name}/preview.html`, `<!-- @dsCard group="${c.group}" height=${c.height} -->\n${previewCss}\n${c.html}\n`);
}

// ---------------------------------------------------------------------------- cover
// The name on the left, the strata growing from the right edge. Same generator as the pages; needs `npm run build`.
const field = execFileSync(process.execPath, ['scripts/strata-svg.mjs', JSON.stringify({ width: 480, height: 300, size: 80, seed: 4, density: 0.95 })], { cwd: path.join(repo, 'packages/design'), encoding: 'utf8' });
write('components/Cover/preview.html', `<!-- @dsCard height=300 -->
<style>
  html, body { margin: 0; background: var(--bg); }
  .cv { position: relative; width: 960px; height: 300px; overflow: hidden; background: var(--bg); }
  .cv svg { position: absolute; right: 0; top: 0; width: 480px; height: 300px; }
  .name { position: absolute; left: 48px; bottom: 48px; width: 420px; }
  .name h1 { margin: 0; font-family: var(--font-sans); font-size: 76px; line-height: 1; font-weight: 700; letter-spacing: -0.045em; color: var(--ink); }
  .name p { margin: 16px 0 0; font-family: var(--font-sans); font-size: 15px; line-height: 1.45; color: var(--sub); }
</style>
<div class="cv">
  ${field.trim()}
  <div class="name"><h1>VirtRigaud</h1><p>Solid ground, then layers, then the peak: the design system for one API over many hypervisors.</p></div>
</div>
`);

// ---------------------------------------------------------------------------- assets README
write('assets/Logos/README.md', `# Logos

The VirtRigaud mark is Mont Rigaud on a stack of slabs, inside a hexagon. Generated by \`scripts/build-logos.mjs\` in the design repository; never redraw or recolour it.

- Lockups: \`horizontal\` first, \`stacked\` in square spaces, \`inline\` in headers, \`icon\` where the name is present, \`icon-small\` under 32px.
- Colourways: \`light\` and \`dark\` name the ground they sit on; \`reversed\` is for the brand green; \`white\` and \`black\` are for one-colour print.

Clear space: a quarter of the mark's height on every side. Minimum: 120px wide for the horizontal logo.
`);

// The files these describe come from scripts/build-brand-kit.mjs and are uploaded to the artifact.
write('assets/Logos PNG/README.md', `# Logos PNG

Every logo as a transparent PNG, for tools that do not take SVG. Use the SVG when you can; the names match.

Widths: \`horizontal\` and \`inline\` 2000px, \`stacked\` 1600px, \`icon\` 1024px, \`icon-small\` 256px.

The background is transparent, so pick the colourway for the ground: \`light\` on light, \`dark\` on dark, \`reversed\` on the brand green. A white logo does not show on a white page.
`);
write('assets/Favicons/README.md', `# Favicons

The mark on a tile of the brand green, so it shows on light and dark tabs alike.

- \`favicon.svg\` first, with \`favicon-16.png\`, \`favicon-32.png\` and \`favicon-48.png\` for older browsers.
- \`apple-touch-icon.png\`, 180px and square: iOS rounds the corners itself.
- \`icon-192.png\` and \`icon-512.png\` for a web app manifest.

\`\`\`html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
\`\`\`
`);
write('assets/GitHub/README.md', `# GitHub

Images for the VirtRigaud organisation and repositories.

- \`virtrigaud-avatar.png\`, 1024 × 1024: the organisation picture. It is opaque, and the mark stays inside a circular crop.
- \`virtrigaud-social-preview.png\`, 1280 × 640: upload it under a repository's Settings, Social preview.

The \`.svg\` beside each PNG is its source.

## README header

Copy both horizontal SVGs from the Logos group into the repository and let GitHub's theme choose:

\`\`\`html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/virtrigaud-horizontal-dark.svg">
  <img alt="VirtRigaud" src="docs/images/virtrigaud-horizontal-light.svg" width="360">
</picture>
\`\`\`

One file cannot serve both themes: the dark ink of the light logo is 1.14:1 on GitHub's dark ground, and the pale ink of the dark logo is 1.13:1 on white.
`);
write('assets/Patterns/README.md', `# Patterns

The strata field, for the light and the dark ground, as SVG and as a 1920 × 960 PNG. The left side fades out and is transparent.

Use it large, as a side or a band of a cover or a slide, with no text on top of it.
`);

// ---------------------------------------------------------------------------- README (brand book)
write('README.md', fs.readFileSync(path.join(repo, 'docs/brand-book.md'), 'utf8'));

console.log(`wrote ${proj}`);
