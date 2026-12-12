# Notes for agents

- Read `src/brand-book.md` before you design anything for VirtRigaud.
- Never edit `dist/`, `index.html` or `palettes.html`. Edit the source, run `node scripts/build.mjs`, and commit both.
- Never write a colour literal in `src/components/`. Add or reuse a token.
- A new component needs `src/components/<Name>/preview.html` and `README.md`. Its sample content must be true of VirtRigaud: real phases, real field names, `192.0.2.0/24` addresses.
- Commits are signed off as the maintainer, with no co-author trailers.
