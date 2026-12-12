# Examples

Small, complete consumers of `@virtrigaud/design`, one per way of using it. CI
packs the real tarball and builds `react-vite` against it, and vets and builds
`go-embed`, so these are the proof that the package works outside this
repository.

| Example       | Shows                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------- |
| `plain-html/` | A page with no build step: `tokens.css`, `fonts.css` and `components.css` (the `vr-` classes), both themes. |
| `react-vite/` | A React app with no Tailwind of its own: the components plus `styles.css`, installed from the packed tarball. |
| `go-embed/`   | A Go server that embeds the stylesheets and fonts in its binary and renders a virtual machines page with `html/template`. |

All three need the package built first:

```bash
cd packages/design
npm run build
```
