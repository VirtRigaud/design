# go-embed

A Go server that embeds the `@virtrigaud/design` stylesheets, fonts and logo in
its binary and renders a PhysicalHosts page with `html/template`. Beskar7 is a
Go project, so this is how a Go tool beside it (a status page, a debug
endpoint, a future console) would ship a UI: one binary, no CDN, no font
host, a strict Content-Security-Policy.

```bash
cd packages/design
npm run build                      # writes dist/
cd examples/go-embed
go generate ./...                  # copies CSS, fonts and logo into web/static/b7
go run .                           # http://localhost:8080
go test ./...                      # no generate needed: the tests use an in-memory FS
```

| Path                             | What it is                                                         |
| -------------------------------- | ------------------------------------------------------------------ |
| `assets.go`                      | `//go:embed web` and the `go:generate` line                        |
| `internal/vendorcss/`            | Copies the needed files from `dist/` (or `node_modules/@virtrigaud/design/dist`) |
| `server.go`                      | Routes, the state-to-tone mapping, cache and security headers      |
| `web/templates/hosts.html.tmpl`  | The page: `vr-` classes only                                       |
| `web/static/app.css`, `theme.js` | This example's layout and the theme toggle                         |
| `web/static/b7/`                 | Vendored by `go generate`, gitignored                              |

The vendored files are not committed, so they cannot drift from the tokens;
`go build` still works on a fresh clone (CI runs `go vet` and `go build`
there), and the binary refuses to start until `go generate` has run.

Using it from npm instead of this repository:

```bash
go run ./internal/vendorcss -from node_modules/@virtrigaud/design/dist -to web/static/b7
```

The page shows each host's credentials Secret by name only. Never put a BMC
password, a token or a URL with credentials in a page.
