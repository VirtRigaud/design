package main

import "embed"

// The stylesheets, fonts and logos under web/static/vendor are copied from the package
// build (packages/design/dist) by `go generate`; they are not committed, so
// the copy cannot drift from the tokens. Everything else under web/ is this
// example's own.
//
//go:generate go run ./internal/vendorcss -from ../../dist -to web/static/vendor

//go:embed web
var webFS embed.FS
