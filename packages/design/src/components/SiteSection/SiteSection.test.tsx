import { render, screen } from "@testing-library/react";
import { SiteSection } from "./SiteSection.tsx";

describe("SiteSection", () => {
  it("is a region labelled by its title, with overline and lead", () => {
    render(
      <SiteSection overline="How it works" title="From manifest to VM" lead="The provider makes the VM.">
        <p>body</p>
      </SiteSection>,
    );
    const region = screen.getByRole("region", { name: "From manifest to VM" });
    expect(screen.getByRole("heading", { level: 2, name: "From manifest to VM" })).toBeInTheDocument();
    expect(region).toHaveTextContent("How it works");
    expect(region).toHaveTextContent("The provider makes the VM.");
  });

  it("puts the deep tone on the dark theme", () => {
    const { container } = render(<SiteSection tone="deep" title="Migration" level={3} />);
    const section = container.querySelector("section")!;
    expect(section).toHaveAttribute("data-theme", "dark");
    expect(section.className).toContain("bg-deep");
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });

  it("draws a decorative strata field only when asked", () => {
    const { container, rerender } = render(<SiteSection title="Providers" />);
    expect(container.querySelector("svg")).toBeNull();
    rerender(<SiteSection title="Providers" strata={{ fade: "left", seed: 2 }} />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});
