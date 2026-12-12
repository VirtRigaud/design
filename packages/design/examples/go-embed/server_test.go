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
	tmpl, err := os.ReadFile("web/templates/hosts.html.tmpl")
	if err != nil {
		t.Fatal(err)
	}
	return fstest.MapFS{
		"templates/hosts.html.tmpl":           {Data: tmpl},
		"static/app.css":                      {Data: []byte(".x{}")},
		"static/b7/tokens.css":                {Data: []byte(":root{}")},
		"static/b7/fonts/Archivo-latin.woff2": {Data: []byte("wOF2")},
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

func TestHostsPage(t *testing.T) {
	res := get(t, newTestHandler(t), "/")
	if res.StatusCode != http.StatusOK {
		t.Fatalf("status %d", res.StatusCode)
	}
	body, _ := io.ReadAll(res.Body)
	page := string(body)
	for _, want := range []string{
		`<span class="vr-status vr-tone-progress" data-pulse>Deploying</span>`,
		`<span class="vr-status vr-tone-claimed">InUse</span>`,
		"bmh-r12-05",
		"Secret bmc-r12-02",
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
		"/static/b7/tokens.css":                "text/css; charset=utf-8",
		"/static/b7/fonts/Archivo-latin.woff2": "font/woff2",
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
	for _, path := range []string{"/static/", "/static/b7/", "/static/templates/hosts.html.tmpl", "/nope"} {
		if res := get(t, h, path); res.StatusCode != http.StatusNotFound {
			t.Errorf("%s: status %d, want 404", path, res.StatusCode)
		}
	}
}

func TestTone(t *testing.T) {
	for state, want := range map[string]string{
		"Ready": "ready", "Inspecting": "progress", "Deploying": "progress", "InUse": "claimed",
		"Available": "idle", "Error": "error", "Unknown": "unknown", "": "unknown",
	} {
		if got := (host{State: state}).Tone(); got != want {
			t.Errorf("Tone(%q) = %q, want %q", state, got, want)
		}
	}
}
