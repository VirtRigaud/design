import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DocsNav, type DocsNavGroup } from "./DocsNav.tsx";

const groups: DocsNavGroup[] = [
  {
    title: "Get started",
    items: [
      { label: "Quick start", href: "/docs/quick-start" },
      { label: "Install", href: "/docs/install" },
    ],
  },
  {
    title: "Resources",
    items: [
      {
        label: "Providers",
        href: "/docs/providers",
        items: [{ label: "libvirt", href: "/docs/providers/libvirt", current: true }],
      },
    ],
  },
];

describe("DocsNav", () => {
  it("is a named navigation with labelled groups and a nested tree", () => {
    render(<DocsNav groups={groups} />);
    expect(screen.getByRole("navigation", { name: "Docs" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Resources" })).toBeInTheDocument();
    const child = screen.getByRole("link", { name: "libvirt" });
    expect(child).toHaveAttribute("aria-current", "page");
    expect(child.className).toContain("bg-accent-soft");
    const parentItem = screen.getByRole("link", { name: "Providers" }).closest("li")!;
    expect(parentItem).toContainElement(child);
  });

  it("hands the href to onNavigate", async () => {
    const onNavigate = vi.fn();
    render(<DocsNav groups={groups} onNavigate={onNavigate} />);
    await userEvent.click(screen.getByRole("link", { name: "Install" }));
    expect(onNavigate).toHaveBeenCalledWith("/docs/install");
  });
});
