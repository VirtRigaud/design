import { render, screen } from "@testing-library/react";
import { Hero } from "./Hero.tsx";

describe("Hero", () => {
  it("renders the display headline, lead and actions", () => {
    render(
      <Hero
        overline="Kubernetes · virtual machines"
        title="One API for the VMs you already run."
        lead="vSphere, libvirt/KVM and Proxmox VE."
        actions={<a href="/docs/quickstart">Get started</a>}
      />,
    );
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.className).toContain("text-display");
    expect(screen.getByText("vSphere, libvirt/KVM and Proxmox VE.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Get started" })).toBeInTheDocument();
  });

  it("draws a decorative strata field when there is no visual", () => {
    const { container } = render(<Hero title="VirtRigaud" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("puts the visual beside the copy and drops the field", () => {
    const { container } = render(<Hero title="VirtRigaud" visual={<pre>kubectl get virtualmachines</pre>} />);
    expect(screen.getByText("kubectl get virtualmachines")).toBeInTheDocument();
    expect(container.querySelector("svg")).toBeNull();
  });
});
