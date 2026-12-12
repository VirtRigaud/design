import { render, screen } from "@testing-library/react";
import { SiteFooter } from "./SiteFooter.tsx";

describe("SiteFooter", () => {
  it("is a contentinfo landmark on the dark theme", () => {
    render(<SiteFooter tagline="A Cluster API provider for bare-metal hosts." />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveAttribute("data-theme", "dark");
    expect(screen.getByText("A Cluster API provider for bare-metal hosts.")).toBeInTheDocument();
  });

  it("renders link columns and the bottom row", () => {
    render(
      <SiteFooter
        columns={[{ title: "Docs", links: [{ label: "Quick start", href: "/docs/quick-start" }] }]}
        legal="Apache-2.0"
        note="v0.4.3"
      />,
    );
    expect(screen.getByRole("link", { name: "Quick start" })).toHaveAttribute("href", "/docs/quick-start");
    expect(screen.getByText("Docs")).toBeInTheDocument();
    expect(screen.getByText("Apache-2.0")).toBeInTheDocument();
    expect(screen.getByText("v0.4.3")).toBeInTheDocument();
  });

  it("takes its own brand block", () => {
    render(<SiteFooter brand={<span>virtrigaud project</span>} />);
    expect(screen.getByText("virtrigaud project")).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: "VirtRigaud" })).toBeNull();
  });
});
