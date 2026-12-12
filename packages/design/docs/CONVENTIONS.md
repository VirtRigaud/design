# Component conventions

How a component in `src/components/` is written, so that everything in the
system reads as one piece of work. These rules are checked by lint, the tests
and review.

## Where the design comes from

`tokens.json` and `VirtRigaud - Foundations.html` at the repository root are the
design: colour, type, space, the status shapes, and the framework-free classes in
`src/styles/components.css`. A React component renders what those show: same
sizes, same tokens, same states. A piece they do not show is a proposal, and
the pull request says so.

## Files

```
src/components/<Name>/
  <Name>.tsx          the component (one file may export a family: Card, CardHeader, ...)
  <Name>.stories.tsx  Storybook stories, title "Components/<Name>" (or "Patterns/<Name>")
  <Name>.test.tsx     Vitest + Testing Library
  index.ts            re-exports, with types
```

`src/index.ts` re-exports every `index.ts`, sorted by component name.

## Code

- TypeScript, strict. Named exports. `React.forwardRef` on anything that
  renders a DOM element a parent may need to reach.
- Relative imports with explicit extensions: `../../lib/cn.ts`.
- Class names: Tailwind utilities over the theme (`bg-accent`, `text-muted`,
  `border-line`, `fill-ok`, `rounded-base`, `text-label`). Never a hex
  literal, never a Tailwind palette colour (`bg-green-600`, `text-white`), and
  never a brand colour by name (`bg-forest`, `text-birch`): go through
  `accent`, `accent-hover`, `accent-press`, `accent-soft`, `accent-line`,
  `on-accent`, `link` and the `status-*` tokens. `src/test/noHardcodedColors.test.ts`
  fails the build on all three. The Logo is the one exception.
- Durations: `duration-(--duration-fast)`, `duration-(--duration-base)`,
  `duration-(--duration-slow)` with `ease-out`. Never a literal duration.
- Variants through `class-variance-authority`; merge classes with `cn()`.
- Tones (`ready | progress | idle | warning | error | unknown | accent`) come
  from `src/lib/tone.ts`: `phaseTone()` maps an API state to its tone, and
  `toneBg`, `toneOnBg`, `toneText`, `toneShape`, `toneLine`, `toneBanner` are the class maps.
  A status is a `StatusShape` beside ink text (see `StatusBadge`); the words and the
  shape carry the meaning, the colour never stands alone. `accent` is not a state.
- No router, no data fetching, no app state. Links take `href`, or `asChild`
  so the app passes its own `<Link>`.
- Radix primitives for anything with focus management or ARIA state (dialog,
  select, tabs, tooltip, checkbox, switch). Everything else is plain DOM.
- Icons: `lucide-react`, 16px in controls (`size-4`), `aria-hidden="true"`
  when decorative. Icon-only controls need an `aria-label`.
- No shadows (the theme has none). Elevation is a tone step plus a `line` hairline.
- Radius: `rounded-sm` (3px) for tags and badges, `rounded-base` (6px) by
  default, `rounded-lg` (10px) for dialogs. `rounded-full` only for switches.
- Text is never smaller than 12px (`text-overline` / `text-[length:var(--text-min)]`).
- Must render on a server: no `window`, `document` or storage at render time.
- Comments explain why, in full sentences, and only where the code cannot say it.

## Content

Use real VirtRigaud content in stories and tests, never lorem ipsum: VMs named
`web-01`, `db-01`, `app-01` and `batch-01`, providers `vsphere-prod`,
`libvirt-lab` and `pve-lab`, the class `web-tier`, addresses in `192.0.2.0/24`
and hosts under `example.com`. Phases are written exactly as the API writes
them (`Reconfiguring`, `Validating-Target`), and a field you show must exist
and be filled in by the released version. Never show a password or a URL with
credentials, and never claim a capability the provider does not declare. Copy
is plain and exact: errors say what went wrong and how to fix it; buttons say
what happens.

## Stories

- `tags: ["autodocs"]`, a one-paragraph `docs.description.component` that says
  when to use the component and when not to.
- A `Default` story with controls, then one story per variant group, then the
  states (loading, disabled, empty, error) and a composed example.
- Stories must pass the a11y addon in both themes.

## Tests

- Render, roles and names; keyboard behaviour where the component has any;
  the one or two classes that prove a variant applied. Not snapshots.
- Anything that touches `localStorage` or `matchMedia` must survive both being absent.

## Vanilla CSS

`src/styles/components.css` is the framework-free layer for pages with no
build step. Its classes carry the `vr-` prefix and use only `tokens.css`
custom properties. When a React component has a vanilla twin, keep the two
looking the same.
