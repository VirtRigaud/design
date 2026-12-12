Starts an action. Use `vr-button` with exactly one of `--primary`, `--secondary`, `--quiet` or `--danger`.

- One `--primary` per view. Everything beside it is `--secondary` or `--quiet`.
- The label is a verb and its object: “Create VM”, “Take snapshot”. Never “OK” or “Submit”.
- `--danger` is outlined, so it cannot be confused with the primary action. Ask for confirmation before anything that destroys a disk.
- Use a real `button`, or an `a` when it navigates. You provide the label and the handler.
