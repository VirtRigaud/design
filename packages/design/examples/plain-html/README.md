# plain-html

One HTML file, no build step: the framework-free `vr-` classes over the
tokens, the way a static docs page or a status page would use the design
system.

```bash
cd packages/design
npm run build                       # writes dist/
python3 -m http.server -d .         # any static server; fonts need http://, not file://
# open http://localhost:8000/examples/plain-html/
```

The page links three files. From npm they are in
`node_modules/@virtrigaud/design/dist/`; from a CDN, use the same paths under
`https://cdn.jsdelivr.net/npm/@virtrigaud/design/dist/`.

| File                      | What it is                                           |
| ------------------------- | ---------------------------------------------------- |
| `tokens.css`              | Every colour, size and duration as a custom property |
| `assets/fonts/fonts.css`  | Inter and JetBrains Mono, self-hosted, beside the woff2 files |
| `components.css`          | The `vr-` classes: buttons, status, cards, tables, terminal |

With no `data-theme` on `<html>` the page follows the system setting; the
button stores an explicit choice under `virtrigaud-theme`, the key the React
`useTheme` hook uses too.
