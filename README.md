# VirtRigaud design system

Logo, colour, type and components for [VirtRigaud](https://github.com/virtrigaud/virtrigaud): its site, its documentation and any interface built on it. The structure follows the [Kairos design system](https://github.com/kairos-io/design): one source of tokens, everything else generated. The design itself is VirtRigaud's own.

The palette is **Forêt**: pine green and birch gold, chosen on 2026-12-12 from the four directions in `palettes.html`.

## Look at it

Live at https://virtrigaud.github.io/design/, published from `main` by `.github/workflows/pages.yml`. To see a local copy:

```bash
python3 -m http.server 8000
```

- http://localhost:8000 shows the system: logo, colours, type, spacing and components in light and dark.
- http://localhost:8000/palettes.html shows the four palettes that were considered.

## Use it

Copy `dist/` or serve it, then link three files. Nothing is fetched from another host, so it works in an air-gapped cluster.

```html
<link rel="stylesheet" href="dist/fonts.css">
<link rel="stylesheet" href="dist/tokens.css">
<link rel="stylesheet" href="dist/components.css">

<body class="vr">
  <button class="vr-button vr-button--primary">Create VM</button>
</body>
```

The theme follows the reader's system. Set `data-theme="light"` or `data-theme="dark"` on the root element to fix it.

## Change it

You need Node 20.11 or later. There is nothing to install.

```bash
node scripts/build.mjs
```

| Edit | To change |
| --- | --- |
| `design.config.json` | which palette is in use |
| `palettes/*.json` | the colours of a palette, for the interface and for the logo |
| `src/base.json` | status colours, type scale, spacing, radius |
| `src/logo/logo.mjs` | the geometry of the mark, once for every logo file |
| `src/components/` | component styles, examples and guidelines |
| `src/brand-book.md` | voice and usage rules |

`dist/`, `index.html` and `palettes.html` are generated and committed. Do not edit them by hand. The build stops if a text colour falls below 4.5:1 on its ground, or a control border or logo part below 3:1, in any palette and either theme. `node scripts/build.mjs --check` runs only that test.

## Logo

Files are in `dist/logos/`, named `virtrigaud-<form>-<ink>.svg`. The forms are `horizontal`, `stacked`, `icon` and `icon-small` (below 32px). The inks are `light` and `dark` for those grounds, `reversed` for the brand colour, and `black` and `white` for single-ink printing.

The vectors were redrawn from a PNG of the chosen logo. The left and right slabs were made symmetrical and one faint sliver on the right slope was left out. The name is outlined from Inter Bold.

## The Claude artifact

`dist/claude/` holds the same system in the layout of Claude's Design System artifact, so that Claude can read the brand when it makes slides, pages or mock-ups. Files under `project/` are published as they are, and those under `assets/` are uploaded as assets.

## Licence

Apache-2.0. Inter and JetBrains Mono are under the SIL Open Font License; see `dist/fonts/`.
