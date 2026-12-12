# VirtRigaud design system

The look and the interface code of [VirtRigaud](https://github.com/VirtRigaud/virtrigaud): tokens, logos, React components, plain CSS, and the pages built from them.

**Live:** https://virtrigaud.github.io/design/ · **Storybook:** https://virtrigaud.github.io/design/storybook/

## What is here

| Path | What |
| --- | --- |
| `packages/design/` | `@virtrigaud/design`: tokens, React components, the `vr-` classes, logos, fonts and the Storybook |
| `VirtRigaud - Foundations.html`, `VirtRigaud - Naming.html` | the system on one page, and how to write the names |
| `VirtRigaud - Homepage.html`, `VirtRigaud Docs - Product Page.html` | proposals for the site and its docs |
| `VirtRigaud Console - *.html` | a proposal for a console; VirtRigaud has none today |
| `VirtRigaud - Talk Deck.html`, `VirtRigaud - Presentations.html` | a slide template, and how to use it |
| `docs/brand-book.md` | the rules in prose |
| `explorations/` | the four palettes we compared before choosing Forêt |

## Use it

The package is not on npm yet. Every build of `main` publishes a tarball:

```bash
npm install https://virtrigaud.github.io/design/packages/design/virtrigaud-design.tgz
```

```tsx
import "@virtrigaud/design/fonts.css";
import "@virtrigaud/design/styles.css";
import { Button, StatusBadge } from "@virtrigaud/design";
```

With no build step, link three files and use the `vr-` classes. Nothing is fetched from another host, so it works in an air-gapped cluster.

```html
<link rel="stylesheet" href="design/fonts.css">
<link rel="stylesheet" href="design/tokens.css">
<link rel="stylesheet" href="design/components.css">

<body class="vr">
  <button class="vr-btn vr-btn--primary">Create VM</button>
</body>
```

`packages/design/examples/` has a plain HTML page, a React app and a Go server that embeds the files. The theme follows the reader's system; set `data-theme="light"` or `data-theme="dark"` on `<html>` to fix it.

## Change it

Use Node 24.

```bash
cd packages/design
npm ci
npm run storybook       # http://localhost:6006
npm run build           # tokens to CSS, the library, the stylesheets
npm run check:tokens    # generated files, contrast, and the pages at the root
npm test
```

| Edit | To change |
| --- | --- |
| `packages/design/tokens.json` | any colour, size, space, radius or duration |
| `scripts/logo/logo.mjs`, then `node scripts/build-logos.mjs` | the geometry of the mark, once for every logo file |
| `packages/design/src/components/` | a component, its stories and its tests |
| `packages/design/src/styles/components.css` | the `vr-` classes |

The check stops a text colour that falls under 4.5:1 on its ground, or a control border or focus ring under 3:1, in either theme.

From the repository root, `npm ci && npm test` renders every page in five browsers and devices, and `npm run pdf` writes the deck as a PDF. `npm run serve` serves the pages at http://localhost:4173.

## Logo files

In `packages/design/src/assets/logos/`, named `virtrigaud-<lockup>-<colour>.svg`. The lockups are `horizontal`, `stacked`, `inline` (for headers), `icon` and `icon-small` (under 32px). The colours are `light` and `dark` for those grounds, `reversed` for the brand green, and `black` and `white` for one-colour print.

`node scripts/build-brand-kit.mjs <folder>` writes the rest: every logo as a transparent PNG, the favicons, the GitHub avatar and social preview, and the pattern. It needs `npm ci` at the root, `npx playwright install chromium`, and `npm run build` in `packages/design`.

The vectors were redrawn from a PNG of the chosen logo. The left and right slabs were made symmetrical and one faint sliver on the right slope was left out. The name is outlined from Inter Bold.

## The Claude artifact

`node scripts/export-artifact.cjs <folder>` writes the same system in the layout of Claude's Design System artifact, so that Claude can read the brand when it makes slides, pages or mock-ups.

## Credits and licence

Apache-2.0. The structure and much of the component code come from the [Beskar7 design system](https://github.com/beskar7/design), which follows the [Kairos design system](https://github.com/kairos-io/design), both Apache-2.0. Inter and JetBrains Mono are under the SIL Open Font License; the licences are beside the font files.
