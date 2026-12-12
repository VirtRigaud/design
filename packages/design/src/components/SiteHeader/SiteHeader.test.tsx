import { render, screen } from "@testing-library/react";
import { SiteHeader } from "./SiteHeader.tsx";

describe("SiteHeader", () => {
  it("links the logo home and renders the primary navigation", () => {
    render(
      <SiteHeader
        links={[
          { label: "Docs", href: "/docs", current: true },
          { label: "Releases", href: "/releases" },
        ]}
      />,
    );
    expect(screen.getByRole("img", { name: "VirtRigaud" }).closest("a")).toHaveAttribute("href", "/");
    const nav = screen.getByRole("navigation", { name: "Primary" });
    const docs = screen.getByRole("link", { name: "Docs" });
    expect(nav).toContainElement(docs);
    expect(docs).toHaveAttribute("aria-current", "page");
    expect(docs.className).toContain("border-accent-line");
    expect(screen.getByRole("link", { name: "Releases" })).not.toHaveAttribute("aria-current");
  });

  it("shows the GitHub link, the theme toggle slot and actions", () => {
    render(
      <SiteHeader
        githubHref="https://github.com/VirtRigaud/virtrigaud"
        themeToggle={<button type="button">Dark theme</button>}
        actions={<a href="/docs/quick-start">Get started</a>}
      />,
    );
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/VirtRigaud/virtrigaud",
    );
    expect(screen.getByRole("button", { name: "Dark theme" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get started" })).toBeInTheDocument();
  });

  it("takes the host's own logo", () => {
    render(<SiteHeader logo={<a href="/home">Home</a>} />);
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: "VirtRigaud" })).toBeNull();
  });
});
