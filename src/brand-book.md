VirtRigaud manages virtual machines on vSphere, libvirt/KVM and Proxmox VE through one Kubernetes API. The name comes from Mont Rigaud, in Québec. The mark puts that mountain on top of a stack of slabs, inside the hexagon that cloud-native projects share: solid ground, then layers, then the peak.

Every page and screen should feel like that: steady, layered, and plain to read at three in the morning.

## Voice

- Say what happens, then what to do. “Provider libvirt-lab is unreachable. Check the host key in `known_hosts`.”
- Use the API’s own words. A phase is “Reconfiguring”, a resource is a “Provider”. Write `VirtualMachine` when you mean the kind and “VM” otherwise.
- State limits as openly as features: “Linked clones are vSphere only.” Never claim parity between hypervisors that the capabilities do not declare.
- Sentence case everywhere, including buttons and headings. No exclamation marks and no emoji.
- The name is always “VirtRigaud”, with a capital V and R. In code and URLs it is `virtrigaud`.

## Logo

- Use the horizontal logo first, the stacked one in square spaces, and the icon alone where the name is already present.
- Below 32px use `virtrigaud-icon-small.svg`, which has fewer and heavier shapes.
- On `bg` or `surface` use the colour file for that theme. On `accent` or a photograph use the reversed or white file.
- Leave clear space of one quarter of the mark’s height on every side. Keep the horizontal logo at least 120px wide.
- Do not recolour, outline, rotate or add a shadow to the mark, and do not set the name in another typeface.

## Colour

- Neutrals carry the interface. `accent` marks the one main action, the current item and links. `signal` is for the mark, the Strata diagram and highlights in code. It never marks a state.
- Put `ink` on `bg`, `side`, `surface` or `inner`. Use `sub` for supporting copy and `muted` for captions and table heads. Text on `accent` is always `on-accent`, and text on `signal` is always `on-signal`.
- State uses only `ok`, `warn`, `error` and `info`, each on its own `-soft` ground or on `surface`. A state always has a word, and in lists a shape too (see StatusBadge).
- Light and dark are equal. `line` divides. `line-strong` outlines anything a person can operate.

## Type

- Inter sets everything people read, and the name in the logo is drawn from Inter Bold. JetBrains Mono sets everything a machine reads: resource names, YAML, commands and addresses.
- Use `display` once per page at most. Documentation copy is `body`, console copy is `ui`, and nothing goes below 13px.
- Keep lines under 75 characters.
- The fonts are self-hosted files under the SIL Open Font License, so pages work in air-gapped clusters.

## Shape and layout

- The slabs are the one motif. Use Strata for real layers and the strata pattern as a large field on covers. Do not scatter small pieces of the mark as decoration.
- Corners are small: `radius-sm` on inline code, `radius-md` on controls, `radius-lg` on cards and tables. No pills.
- Separate surfaces with a `line` border and a change of ground. There are no shadows and no gradients.
- Space from the scale. Use `space-16` inside a card, `space-24` between cards and `space-64` between sections.
- Focus is a solid 2px ring in `link`, 2px away from the control. Motion is limited to 150ms colour changes, and it stops when the reader asks for reduced motion.

## Icons

There is no icon set yet. Use a word. Where an interface cannot do without icons, use Lucide at 1.5px stroke in `currentColor`, and always beside a label.
