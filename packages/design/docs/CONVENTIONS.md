# Component conventions

How a component in `src/components/` is written, so that everything in the
system reads as one piece of work. These rules are checked by lint, the tests
and review.

## Where the design comes from

`tokens.json` and `Beskar7 - Foundations.html` at the repository root are the
design: colour, type, space, the plate, and the framework-free classes in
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
  `border-line`, `bg-status-ready`, `rounded-base`, `text-label`). Never a hex
  literal, never a Tailwind palette colour (`bg-green-600`, `text-white`), and
  never a brand colour by name (`bg-forge`, `text-plate-2`): go through
  `accent`, `accent-hover`, `accent-press`, `accent-soft`, `accent-line`,
  `on-accent`, `link` and the `status-*` tokens. `src/test/noHardcodedColors.test.ts`
  fails the build on all three. The Logo and Strata are the exceptions.
- Durations: `duration-(--duration-fast)`, `duration-(--duration-base)`,
  `duration-(--duration-slow)` with `ease-out`. Never a literal duration.
- Variants through `class-variance-authority`; merge classes with `cn()`.
- Tones (`ready | progress | claimed | idle | warning | error | unknown`) come
  from `src/lib/tone.ts`: `phaseTone()` maps an API state to its tone, and
  `toneBg`, `toneOnBg`, `toneText`, `toneFill`, `toneBanner` are the class maps.
  A status is a `StatusShape` beside ink text (see `StatusBadge`); the words carry
  the meaning, the colour never stands alone.
- No router, no data fetching, no app state. Links take `href`, or `asChild`
  so the host passes its own `<Link>`.
- Radix primitives for anything with focus management or ARIA state (dialog,
  select, tabs, tooltip, checkbox, switch). Everything else is plain DOM.
- Icons: `lucide-react`, 16px in controls (`size-4`), `aria-hidden="true"`
  when decorative. Icon-only controls need an `aria-label`.
- No shadows (the theme has none). Elevation is a tone step plus a `line` hairline.
- Radius: `rounded-sm` (2px) for tags and badges, `rounded-base` (3px) by
  default, `rounded-lg` (6px) for dialogs. `rounded-full` only for switches.
- Text is never smaller than 12px (`text-overline` / `text-[length:var(--text-min)]`).
- Must render on a server: no `window`, `document` or storage at render time.
- Comments explain why, in full sentences, and only where the code cannot say it.

## Content

Use real Beskar7 content in stories and tests, never lorem ipsum: PhysicalHost
names like `bmh-r12-04`, zones like `rack-a`, Beskar7Machine names like
`k3s-md-7xq2c`, provider IDs `b7://capi-system/bmh-r12-02`, BMC addresses
`https://10.20.0.42`, states exactly as the API writes them (`InUse`,
`Provisioned`). Never show a BMC password or a URL with credentials. Copy is
plain and exact: errors say what went wrong and how to fix it; buttons say
what happens. No wordplay on the name.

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
