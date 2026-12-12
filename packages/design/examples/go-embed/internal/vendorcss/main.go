// Command vendorcss copies the files a Go server needs from a built
// @virtrigaud/design package (its dist/ folder, or node_modules/@virtrigaud/design/dist)
// into a folder the server embeds: the token and component stylesheets, the
// self-hosted fonts with their licences, and the inline logo.
package main

import (
	"flag"
	"fmt"
	"io"
	"os"
	"path/filepath"
)

// files maps each source path under -from to its path under -to. fonts.css
// keeps its place beside the woff2 files because its url()s are relative.
var files = map[string]string{
	"tokens.css":                                 "tokens.css",
	"components.css":                             "components.css",
	"assets/fonts/fonts.css":                     "fonts/fonts.css",
	"assets/fonts/Inter-latin.woff2":             "fonts/Inter-latin.woff2",
	"assets/fonts/Inter-latin-ext.woff2":         "fonts/Inter-latin-ext.woff2",
	"assets/fonts/JetBrainsMono-latin.woff2":     "fonts/JetBrainsMono-latin.woff2",
	"assets/fonts/JetBrainsMono-latin-ext.woff2": "fonts/JetBrainsMono-latin-ext.woff2",
	"assets/fonts/OFL-Inter.txt":                 "fonts/OFL-Inter.txt",
	"assets/fonts/OFL-JetBrainsMono.txt":         "fonts/OFL-JetBrainsMono.txt",
	"assets/logos/virtrigaud-inline-light.svg":   "logos/virtrigaud-inline-light.svg",
	"assets/logos/virtrigaud-inline-dark.svg":    "logos/virtrigaud-inline-dark.svg",
}

func main() {
	from := flag.String("from", "../../dist", "the package's dist folder")
	to := flag.String("to", "web/static/vendor", "the folder to copy into")
	flag.Parse()

	if _, err := os.Stat(filepath.Join(*from, "tokens.css")); err != nil {
		fmt.Fprintf(os.Stderr, "vendorcss: %s has no tokens.css; run `npm run build` in packages/design first\n", *from)
		os.Exit(1)
	}
	for src, dst := range files {
		if err := copyFile(filepath.Join(*from, filepath.FromSlash(src)), filepath.Join(*to, filepath.FromSlash(dst))); err != nil {
			fmt.Fprintf(os.Stderr, "vendorcss: %v\n", err)
			os.Exit(1)
		}
	}
	fmt.Printf("vendorcss: copied %d files into %s\n", len(files), *to)
}

func copyFile(src, dst string) error {
	in, err := os.Open(src)
	if err != nil {
		return err
	}
	defer in.Close()
	if err := os.MkdirAll(filepath.Dir(dst), 0o755); err != nil {
		return err
	}
	out, err := os.Create(dst)
	if err != nil {
		return err
	}
	if _, err := io.Copy(out, in); err != nil {
		out.Close()
		return fmt.Errorf("copy %s: %w", src, err)
	}
	return out.Close()
}
