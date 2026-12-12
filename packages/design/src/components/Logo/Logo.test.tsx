import { render, screen } from "@testing-library/react";
import { Logo } from "./Logo.tsx";

describe("Logo", () => {
  it("is an image named VirtRigaud", () => {
    render(<Logo color="dark" />);
    expect(screen.getByRole("img", { name: "VirtRigaud" })).toBeInTheDocument();
  });

  it("renders both colourways under auto, one of them hidden from assistive technology", () => {
    const { container } = render(<Logo />);
    expect(container.querySelectorAll("svg")).toHaveLength(2);
    expect(screen.getAllByRole("img")).toHaveLength(1);
  });

  it("is decorative with an empty title", () => {
    const { container } = render(<Logo lockup="icon" color="white" title="" />);
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("draws a simpler icon for small sizes", () => {
    const { container: full } = render(<Logo lockup="icon" color="light" />);
    const { container: small } = render(<Logo lockup="icon-small" color="light" />);
    expect(small.querySelectorAll("path").length).toBeLessThan(full.querySelectorAll("path").length);
  });
});
