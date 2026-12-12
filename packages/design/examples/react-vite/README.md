# react-vite

A React app that installs `@virtrigaud/design` from the packed tarball, the way
a consumer installs it from npm, and renders one VirtualMachine card with the
package's components. It has no Tailwind of its own: `styles.css` carries
every class the components use.

```bash
cd packages/design
npm run build
npm pack                       # writes virtrigaud-design-0.1.0.tgz
cd examples/react-vite
npm install
npm run dev                    # or: npm run build && npm run preview
```

After a version bump, install the new tarball by name:
`npm install ../../virtrigaud-design-<version>.tgz`. CI does exactly that.

What it shows:

- `import "@virtrigaud/design/styles.css"` once, in `main.jsx`.
- `fonts.css` linked from `index.html` with the Inter file preloaded, so the
  first paint is already in the right face.
- The stored theme (`virtrigaud-theme` in `localStorage`) applied before React
  renders, so a dark-theme user never sees a light flash.
