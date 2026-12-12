package main

import (
	"fmt"
	"html/template"
	"io/fs"
	"log/slog"
	"mime"
	"net/http"
	"strings"
)

func init() {
	// Not every system's mime.types knows woff2; without it the fonts go out
	// as application/octet-stream and some browsers refuse them.
	_ = mime.AddExtensionType(".woff2", "font/woff2")
}

// vm is one row of the page: the VirtualMachine fields an operator scans.
type vm struct {
	Name     string
	Phase    string
	Provider string
	Class    string
	IP       string
}

// Tone maps a VirtualMachine phase, as the API writes it, to the vr-tone-*
// class that draws its status shape.
func (v vm) Tone() string {
	switch v.Phase {
	case "Running":
		return "ready"
	case "Pending", "Provisioning", "Reconfiguring", "Deleting":
		return "progress"
	case "Stopped":
		return "idle"
	case "Failed":
		return "error"
	default:
		return "unknown"
	}
}

// Busy reports whether the shape should pulse: work is under way on the VM.
func (v vm) Busy() bool { return v.Tone() == "progress" }

type page struct {
	Namespace string
	VMs       []vm
}

// newHandler serves the VMs page at / and the embedded assets under
// /static/. web must hold templates/vms.html.tmpl and static/.
func newHandler(web fs.FS, data page, log *slog.Logger) (http.Handler, error) {
	tmpl, err := template.ParseFS(web, "templates/vms.html.tmpl")
	if err != nil {
		return nil, fmt.Errorf("parse template: %w", err)
	}
	static, err := fs.Sub(web, "static")
	if err != nil {
		return nil, err
	}
	files := http.StripPrefix("/static/", http.FileServerFS(static))

	mux := http.NewServeMux()
	mux.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		if err := tmpl.Execute(w, data); err != nil {
			log.ErrorContext(r.Context(), "render VMs page", "err", err)
		}
	})
	mux.HandleFunc("GET /static/", func(w http.ResponseWriter, r *http.Request) {
		// No directory listings: a folder is not an asset.
		if strings.HasSuffix(r.URL.Path, "/") {
			http.NotFound(w, r)
			return
		}
		w.Header().Set("Cache-Control", "public, max-age=3600")
		files.ServeHTTP(w, r)
	})
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		_, _ = w.Write([]byte("ok\n"))
	})
	return secureHeaders(mux), nil
}

// secureHeaders keeps every byte the page loads on this origin: the fonts
// are self-hosted and the page has no inline script or style, so a strict
// policy costs nothing.
func secureHeaders(next http.Handler) http.Handler {
	const csp = "default-src 'none'; style-src 'self'; script-src 'self'; font-src 'self'; img-src 'self'; " +
		"connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		h := w.Header()
		h.Set("Content-Security-Policy", csp)
		h.Set("X-Content-Type-Options", "nosniff")
		h.Set("Referrer-Policy", "no-referrer")
		next.ServeHTTP(w, r)
	})
}
