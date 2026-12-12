import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Sidebar, SidebarItem, SidebarSection } from "./Sidebar.tsx";

function Console() {
  return (
    <Sidebar header="VirtRigaud" footer="v0.4.2">
      <SidebarSection title="Inventory">
        <SidebarItem href="/vms" active count={38}>
          VirtualMachines
        </SidebarItem>
        <SidebarItem href="/machines">VMMigrations</SidebarItem>
      </SidebarSection>
    </Sidebar>
  );
}

describe("Sidebar", () => {
  it("is a named navigation landmark with labelled groups", () => {
    render(<Console />);
    expect(screen.getByRole("navigation", { name: "Console" })).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Inventory" })).toBeInTheDocument();
    expect(screen.getByText("v0.4.2")).toBeInTheDocument();
  });

  it("marks the active item with aria-current and the accent line", () => {
    render(<Console />);
    const active = screen.getByRole("link", { name: /VirtualMachines/ });
    expect(active).toHaveAttribute("aria-current", "page");
    expect(active.className).toContain("border-accent-line");
    expect(active).toHaveTextContent("38");
    const other = screen.getByRole("link", { name: "VMMigrations" });
    expect(other).not.toHaveAttribute("aria-current");
    expect(other.className).toContain("border-transparent");
  });

  it("is reachable by keyboard", async () => {
    render(<Console />);
    await userEvent.tab();
    expect(screen.getByRole("link", { name: /VirtualMachines/ })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole("link", { name: "VMMigrations" })).toHaveFocus();
  });

  it("renders a router link with asChild", () => {
    render(
      <ul>
        <SidebarItem asChild active>
          <a href="/clusters">Clusters</a>
        </SidebarItem>
      </ul>,
    );
    const link = screen.getByRole("link", { name: "Clusters" });
    expect(link).toHaveAttribute("href", "/clusters");
    expect(link).toHaveAttribute("aria-current", "page");
  });
});
