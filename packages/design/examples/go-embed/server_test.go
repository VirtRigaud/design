package main

import (
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"testing"
	"testing/fstest"
)

// testFS stands in for the vendored assets, so the tests run on a fresh
// clone without `go generate`.
func testFS(t *testing.T) fstest.MapFS {
	t.Helper()
	tmpl, err := os.ReadFile("web/templates/vms.html.tmpl")
	if err != nil {
		t.Fatal(err)
	}
	return fstest.MapFS{
		"templates/vms.html.tmpl":               {Data: tmpl},
		"static/app.css":                        {Data: []byte(".x{}")},
		"static/vendor/tokens.css":              {Data: []byte(":root{}")},
		"static/vendor/fonts/Inter-latin.woff2": {Data: []byte("wOF2")},
	}
}

func get(t *testing.T, h http.Handler, path string) *http.Response {
	t.Helper()
	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest(http.MethodGet, path, nil))
	return rec.Result()
}

func newTestHandler(t *testing.T) http.Handler {
	t.Helper()
	h, err := newHandler(testFS(t), sample, slog.New(slog.NewTextHandler(io.Discard, nil)))
	if err != nil {
		t.Fatal(err)
	}
	return h
}

func TestVMsPage(t *testing.T) {
	res := get(t, newTestHandler(t), "/")
	if res.StatusCode != http.StatusOK {
		t.Fatalf("status %d", res.StatusCode)
	}
	body, _ := io.ReadAll(res.Body)
	page := string(body)
	for _, want := range []string{
		`<span class="vr-status vr-tone-progress" data-pulse>Provisioning</span>`,
		`<span class="vr-status vr-tone-idle">Stopped</span>`,
		"batch-01",
		"192.0.2.21",
	} {
		if !strings.Contains(page, want) {
			t.Errorf("page is missing %q", want)
		}
	}
	if csp := res.Header.Get("Content-Security-Policy"); !strings.Contains(csp, "default-src 'none'") {
		t.Errorf("Content-Security-Policy = %q", csp)
	}
}

func TestStaticAssets(t *testing.T) {
	h := newTestHandler(t)
	for path, want := range map[string]string{
		"/static/vendor/tokens.css":              "text/css; charset=utf-8",
		"/static/vendor/fonts/Inter-latin.woff2": "font/woff2",
	} {
		res := get(t, h, path)
		if res.StatusCode != http.StatusOK {
			t.Errorf("%s: status %d", path, res.StatusCode)
		}
		if got := res.Header.Get("Content-Type"); got != want {
			t.Errorf("%s: Content-Type %q, want %q", path, got, want)
		}
	}
}

func TestNoListingsAndNoTemplates(t *testing.T) {
	h := newTestHandler(t)
	for _, path := range []string{"/static/", "/static/vendor/", "/static/templates/vms.html.tmpl", "/nope"} {
		if res := get(t, h, path); res.StatusCode != http.StatusNotFound {
			t.Errorf("%s: status %d, want 404", path, res.StatusCode)
		}
	}
}

func TestTone(t *testing.T) {
	for phase, want := range map[string]string{
		"Running": "ready", "Pending": "progress", "Provisioning": "progress", "Reconfiguring": "progress",
		"Deleting": "progress", "Stopped": "idle", "Failed": "error", "": "unknown",
	} {
		if got := (vm{Phase: phase}).Tone(); got != want {
			t.Errorf("Tone(%q) = %q, want %q", phase, got, want)
		}
	}
}
