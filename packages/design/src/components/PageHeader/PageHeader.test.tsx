import { render, screen } from "@testing-library/react";
import { Breadcrumbs, PageHeader } from "./PageHeader.tsx";

describe("PageHeader", () => {
  it("renders the title as the h1 with description, status and actions", () => {
    render(
      <PageHeader
        title="app-01"
        mono
        description="Dell PowerEdge R650 in vsphere-prod"
        status={<span>Inspecting</span>}
        actions={<button type="button">Take snapshot</button>}
      />,
    );
    const h1 = screen.getByRole("heading", { level: 1, name: "app-01" });
    expect(h1.className).toContain("font-mono");
    expect(screen.getByText("Dell PowerEdge R650 in vsphere-prod")).toBeInTheDocument();
    expect(screen.getByText("Inspecting")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Take snapshot" })).toBeInTheDocument();
  });

  it("renders the breadcrumbs slot above the title", () => {
    render(
      <PageHeader
        title="VirtualMachines"
        breadcrumbs={<Breadcrumbs items={[{ label: "default", href: "/ns/default" }, { label: "VirtualMachines" }]} />}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(screen.getByRole("link", { name: "default" })).toHaveAttribute("href", "/ns/default");
    expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent("VirtualMachines");
  });

  it("passes the crumb classes onto a host link element", () => {
    render(<Breadcrumbs items={[{ label: "x", element: <a href="/clusters">Clusters</a> }, { label: "k3s" }]} />);
    expect(screen.getByRole("link", { name: "Clusters" }).className).toContain("text-link");
  });
});
