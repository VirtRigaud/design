VirtRigaud manages virtual machines on vSphere, libvirt/KVM and Proxmox VE through one Kubernetes API. The name comes from Mont Rigaud, in Québec. The mark puts that mountain on top of a stack of slabs, inside the hexagon that cloud-native projects share: solid ground, then layers, then the peak.

Every page and screen should feel like that: steady, layered, and plain to read at three in the morning.

## Voice

- Say what happens, then what to do. "Provider libvirt-lab is not healthy. Check the host key in `known_hosts`."
- Use the API's own words. A phase is "Reconfiguring", a resource is a "Provider". Write VirtualMachine when you mean the kind and VM otherwise.
- State limits as openly as features: "Linked clones are vSphere only." Never claim parity between hypervisors that the capabilities do not declare.
- Sentence case everywhere, including buttons and headings. No exclamation marks and no emoji.
- The name is always VirtRigaud, with a capital V and R. In code and URLs it is `virtrigaud`.
- Examples use `example.com` and `192.0.2.0/24`, and never show a password, a token or a URL with credentials in it.

## Logo

- Use the horizontal logo first, the stacked one in square spaces, the inline one in headers and sidebars, and the icon alone where the name is already present.
- Below 32px use `virtrigaud-icon-small`, which has fewer and heavier shapes.
- On a page ground use the colour file for that theme. On the brand green or a photograph use the reversed or white file.
- Leave clear space of one quarter of the mark's height on every side. Keep the horizontal logo at least 120px wide.
- Do not recolour, outline, rotate or add a shadow to the mark, and do not set the name in another typeface.

## Colour

The palette is Forêt: a spruce forest in autumn.

- Neutrals carry the interface. `accent` marks the one main action, the current item and links. `signal`, the birch gold, is for the mark, the pattern and prompts in code. It never marks a state.
- Put `ink` on `bg`, `side`, `surface` or `inner`. Use `sub` for supporting copy and `muted` for captions and table heads. Text on `accent` is always `on-accent`, and text on `signal` is always `on-signal`.
- Light and dark are equal. `line` divides. `line-strong` outlines anything a person can operate.

## Status

- Every state has a shape, a colour and a word. A disc is running, a half disc is under way, a ring is stopped, a triangle is a warning, a diamond is failed, three dashes are unknown.
- Work under way is blue, not green, so nobody mistakes "getting there" for "running".
- The word is the phase exactly as the API writes it.
- The hexagon of the mark is the accent. It is not a state.

## Type

- Inter sets everything people wrote, and the name in the logo is drawn from Inter Bold. JetBrains Mono sets everything a machine reads: resource names, YAML, commands and addresses. It also sets the small upper-case overlines.
- Use `display` once per page at most. Running text is `body`; tables, buttons and labels are `label`. Nothing goes below 12px.
- Keep lines under 75 characters.
- The fonts are self-hosted files under the SIL Open Font License, so pages work in air-gapped clusters.

## Shape and layout

- The slabs are the one motif. A strata field belongs behind a hero or a title slide, with one green layer and one gold layer, and never behind text or where people work.
- Corners are small: `radius-sm` on tags, `radius-base` on controls and cards, `radius-lg` on dialogs and large frames.
- Separate surfaces with a `line` border and a change of ground. There are no shadows and no gradients.
- Space from the scale: 4, 8, 12, 16, 24, 32, 48, 64, 96. Use `space-24` inside a card, `space-16` between cards and `space-96` between sections.
- Focus is a solid 2px ring in `accent-line`. Motion is short and stops when the reader asks for reduced motion.

## Icons

Lucide at a 1.5px stroke in `currentColor`. A word is better than an icon when there is room for one, and a state is never an icon.
