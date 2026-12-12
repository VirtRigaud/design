# Notes for agents

- Read `docs/brand-book.md` before you design anything for VirtRigaud, and `packages/design/docs/CONVENTIONS.md` before you write a component.
- `packages/design/tokens.json` is the only source of values. Never edit `tokens.css`, `tailwind.css`, `src/tokens/resolved.json`, `logos.generated.ts` or the logo SVGs: run `npm run build` in `packages/design`.
- The pages at the repository root paint with `var(--token)` only. `npm run check:tokens` fails a colour literal or an unknown token.
- The strata in a page is pasted from `node scripts/strata-svg.mjs` in `packages/design`. Do not draw it by hand.
- Sample content must be true of VirtRigaud: real kinds, phases and fields, checked against the released API types, with `example.com` and `192.0.2.0/24` addresses. Say "proposal" on a screen that does not exist.
- Never claim a capability the provider capabilities matrix does not list.
- `explorations/` is the record of the palette choice. Leave it as it is.
- Use Node 24. Commits are signed off as the maintainer, with no co-author trailers.
