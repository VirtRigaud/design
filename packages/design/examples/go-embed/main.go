// Command go-embed serves a Beskar7 hosts page from one binary: the
// @virtrigaud/design stylesheets, fonts and logo are embedded with the page, so
// it renders on a machine with no route to a CDN or a font host, the way a
// Go controller or a BMC-side tool would ship its UI.
//
//	go generate ./...   # vendor the CSS, fonts and logo from packages/design/dist
//	go run .            # http://localhost:8080
package main

import (
	"context"
	"errors"
	"flag"
	"io/fs"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"
)

// sample is the page's data. A real tool would list PhysicalHosts from the
// API server; this example keeps to fixed rows so it runs anywhere.
var sample = page{
	Namespace: "capi-system",
	Hosts: []host{
		{Name: "bmh-r12-01", State: "Ready", Zone: "rack-a", Consumer: "k3s-cp-0", BMC: "https://10.20.0.31", Credentials: "bmc-r12-01"},
		{Name: "bmh-r12-02", State: "Deploying", Zone: "rack-a", Consumer: "k3s-md-7xq2c", BMC: "https://10.20.0.32", Credentials: "bmc-r12-02"},
		{Name: "bmh-r12-03", State: "Available", Zone: "rack-b", BMC: "https://10.20.0.41", Credentials: "bmc-r12-03"},
		{Name: "bmh-r12-05", State: "Error", Zone: "rack-b", Consumer: "k3s-md-r2v8n", BMC: "https://10.20.0.43", Credentials: "bmc-r12-05"},
		{Name: "bmh-r13-02", State: "InUse", Zone: "rack-c", Consumer: "k3s-cp-2", BMC: "https://10.20.0.52", Credentials: "bmc-r13-02"},
	},
}

func main() {
	addr := flag.String("addr", "localhost:8080", "address to listen on")
	flag.Parse()
	log := slog.New(slog.NewTextHandler(os.Stderr, nil))

	if _, err := fs.Stat(webFS, "web/static/b7/tokens.css"); err != nil {
		log.Error("the design assets are not embedded; run `go generate ./...` after `npm run build` in packages/design, then build again")
		os.Exit(1)
	}
	web, err := fs.Sub(webFS, "web")
	if err != nil {
		log.Error("open embedded files", "err", err)
		os.Exit(1)
	}
	handler, err := newHandler(web, sample, log)
	if err != nil {
		log.Error("build handler", "err", err)
		os.Exit(1)
	}

	srv := &http.Server{
		Addr:              *addr,
		Handler:           handler,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()
	go func() {
		<-ctx.Done()
		shutdown, cancel := context.WithTimeout(context.Background(), 5*time.Second)
		defer cancel()
		if err := srv.Shutdown(shutdown); err != nil {
			log.Error("shutdown", "err", err)
		}
	}()

	log.Info("serving", "url", "http://"+*addr)
	if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Error("listen", "err", err)
		os.Exit(1)
	}
}
