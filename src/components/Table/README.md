Lists resources with the same columns that `kubectl get` prints.

- Keep the column order of the CRD: Name, Phase, Provider, Class, then addresses and Age.
- Names and IPs take `mono`. Numbers and ages take `num`, which aligns them right.
- Put the table inside `vr-table-wrap`, which scrolls it sideways on a narrow screen.
- Show a missing value as an en dash.
