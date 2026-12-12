# Contributing to @virtrigaud/design

1. Read `docs/CONVENTIONS.md`.
2. Colours, type, space, radius and motion change in `tokens.json` only, then `npm run build`.
3. A new component gets a folder in `src/components/` with the component, stories, tests and `index.ts`, and a line in `src/index.ts`.
4. Before a pull request, from `packages/design`:

   ```sh
   npm ci
   npm run check:tokens
   npm run lint
   npm run format:check
   npm run typecheck
   npm test
   npm run build
   ```

5. Commits are conventional (`feat:`, `fix:`, `docs:`, `chore:`) and signed off (`git commit -s`).
