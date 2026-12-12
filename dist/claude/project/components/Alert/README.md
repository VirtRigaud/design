Says something the reader needs before they continue.

- Information is the default. `vr-alert--warn` is for a limit or a risk, `vr-alert--error` for a failure.
- The `strong` line states what happened. The text after it says what to do.
- Add `role="alert"` only when the message appears after the page has loaded.
- Never print a secret, a token or a full connection string in an alert.
