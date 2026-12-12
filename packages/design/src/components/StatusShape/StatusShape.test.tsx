import { render } from "@testing-library/react";
import { tones } from "../../tokens/index.ts";
import { StatusShape } from "./StatusShape.tsx";

describe("StatusShape", () => {
  it("is decorative and takes the tone's colour", () => {
    const { container } = render(<StatusShape tone="ready" />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg.getAttribute("class")).toContain("fill-ok");
  });

  it("gives every tone a shape of its own, so colour is never the only signal", () => {
    const drawn = tones.map((tone) => render(<StatusShape tone={tone} />).container.querySelector("svg")!.innerHTML);
    expect(new Set(drawn).size).toBe(tones.length);
  });

  it("pulses only when asked", () => {
    const { container, rerender } = render(<StatusShape tone="progress" pulse />);
    expect(container.querySelector("svg")!.getAttribute("class")).toContain("animate-pulse-status");
    rerender(<StatusShape tone="progress" />);
    expect(container.querySelector("svg")!.getAttribute("class")).not.toContain("animate-pulse-status");
  });
});
