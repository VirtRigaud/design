One labelled input or select with its help text.

- Wrap `label`, the control and one `small` in `vr-field`. The label always stays visible; a placeholder is not a label.
- On an error set `aria-invalid="true"` on the control and replace the help text with how to fix it.
- Add `mono` to inputs that take a resource name, an IP or a path.
