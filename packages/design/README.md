# @virtrigaud/design

The VirtRigaud design system as code: design tokens, React components, a framework-free stylesheet, the logos and the fonts. Documented in the Storybook at https://virtrigaud.github.io/design/storybook/.

## Install

```sh
npm install @virtrigaud/design
```

Until the first npm release, install the tarball the Pages site publishes from `main`:

```sh
npm install https://virtrigaud.github.io/design/packages/design/virtrigaud-design.tgz
```

## Use

```tsx
import "@virtrigaud/design/fonts.css";
import "@virtrigaud/design/styles.css";
import { Button, StatusBadge } from "@virtrigaud/design";

<StatusBadge state="Running" />;
<Button>Create VM</Button>;
```

| Export | What |
|---|---|
| `@virtrigaud/design` | React components, `useTheme`, `phaseTone`, the tone class maps |
| `@virtrigaud/design/tokens` | the tokens as typed data |
| `@virtrigaud/design/styles.css` | Tailwind preflight + the utilities the components use + tokens, in cascade layers |
| `@virtrigaud/design/tokens.css` | the CSS custom properties alone |
| `@virtrigaud/design/tailwind.css` | a Tailwind 4 theme over the tokens, for apps with their own Tailwind |
| `@virtrigaud/design/components.css` | the `vr-` classes, for pages with no build step |
| `@virtrigaud/design/fonts.css` | Inter and JetBrains Mono, self-hosted |
| `@virtrigaud/design/assets/*` | logos and fonts |
| `@virtrigaud/design/tokens.json` | the source, W3C Design Tokens format |

React 18 or 19 is an optional peer dependency: the CSS and the tokens work without it.

## Develop

```sh
npm ci
npm run storybook        # http://localhost:6006
npm run build            # tokens → CSS, the library, the stylesheets
npm run check:tokens     # generated files, contrast floors, pages, logo module
npm run lint && npm run typecheck && npm test
```

`tokens.json` is the source. Never edit `tokens.css`, `tailwind.css`, `src/tokens/resolved.json` or `src/components/Logo/logos.generated.ts` by hand. See `CONTRIBUTING.md` and `docs/CONVENTIONS.md`.

## Releasing

1. A pull request bumps `version` in `package.json` and adds a `CHANGELOG.md` section.
2. After it merges, a maintainer pushes an annotated tag: `git tag -a vX.Y.Z -m "vX.Y.Z" && git push origin refs/tags/vX.Y.Z`.
3. `.github/workflows/release.yml` checks, builds, publishes to npm with provenance and makes the GitHub release.

One-time npm setup, by a maintainer in the npm web UI: create the `@virtrigaud` scope, publish the first version by hand, then add a trusted publisher (organisation `VirtRigaud`, repository `design`, workflow `release.yml`). No npm token is ever stored in the repository.
