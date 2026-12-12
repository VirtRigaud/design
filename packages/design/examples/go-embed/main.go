// Command go-embed serves a virtual machines page from one binary: the
// @virtrigaud/design stylesheets, fonts and logo are embedded with the page, so
// it renders on a machine with no route to a CDN or a font host, the way a
// Go tool beside VirtRigaud would ship its UI.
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

// sample is the page's data. A real tool would list VirtualMachines from the
// API server; this example keeps to fixed rows so it runs anywhere.
var sample = page{
	Namespace: "default",
	VMs: []vm{
		{Name: "web-01", Phase: "Running", Provider: "vsphere-prod", Class: "web-tier", IP: "192.0.2.11"},
		{Name: "web-02", Phase: "Provisioning", Provider: "pve-lab", Class: "web-tier"},
		{Name: "db-01", Phase: "Stopped", Provider: "vsphere-prod", Class: "high-memory"},
		{Name: "app-01", Phase: "Reconfiguring", Provider: "libvirt-lab", Class: "web-tier", IP: "192.0.2.21"},
		{Name: "batch-01", Phase: "Failed", Provider: "libvirt-lab", Class: "small"},
	},
}

func main() {
	addr := flag.String("addr", "localhost:8080", "address to listen on")
	flag.Parse()
	log := slog.New(slog.NewTextHandler(os.Stderr, nil))

	if _, err := fs.Stat(webFS, "web/static/vendor/tokens.css"); err != nil {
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
