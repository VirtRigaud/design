Shows the phase of a resource as a shape, a colour and a word.

| Shape | Class | VirtualMachine phases |
| --- | --- | --- |
| Filled disc | `vr-status--ok` | Running |
| Half disc | `vr-status--busy` | Pending, Provisioning, Reconfiguring, Deleting |
| Ring | none | Stopped |
| Diamond | `vr-status--error` | Failed |

- Print the phase exactly as the API returns it. Do not translate “Reconfiguring” to “Updating”.
- Always keep the word. The shape is what separates Running from Failed for a colour-blind reader.
- VMMigration uses the same four: Ready is a disc, Failed a diamond, every phase between them a half disc.
