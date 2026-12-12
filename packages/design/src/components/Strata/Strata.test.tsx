import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { StrataBar, StrataField, Strata } from "./Strata.tsx";
import { HALF_W, RISE, seeded } from "./geometry.ts";

const xs = (svg: Element) =>
  Array.from(svg.querySelectorAll("polygon")).map((p) => Number(p.getAttribute("points")!.split(",")[0]));

describe("Strata", () => {
  it("draws the mark's roof and two slabs, decorative by default", () => {
    const { container } = render(<Strata />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg.querySelectorAll("[data-layer]")).toHaveLength(3);
    expect(svg.querySelector('[data-layer="0"] polygon')!.getAttribute("class")).toContain("fill-signal");
    // A slab shows two faces, and they differ.
    const faces = Array.from(svg.querySelectorAll('[data-layer="1"] polygon')).map((p) => p.getAttribute("class"));
    expect(new Set(faces).size).toBe(2);
  });

  it("keeps the mark's slope of 74 over 192", () => {
    expect(RISE / HALF_W).toBeCloseTo(74 / 192, 5);
  });

  it("lays the bottom slab first", () => {
    const { container } = render(<Strata motion="drop" count={4} />);
    const top = container.querySelector('[data-layer="0"]') as SVGElement;
    const bottom = container.querySelector('[data-layer="3"]') as SVGElement;
    expect(top.getAttribute("class")).toContain("layer-drop");
    expect(bottom.style.getPropertyValue("--layer-delay")).toBe("calc(var(--duration-slow) * 0)");
    expect(top.style.getPropertyValue("--layer-delay")).toBe("calc(var(--duration-slow) * 1.5)");
  });

  it("is a named status while it cycles", () => {
    render(<Strata motion="cycle" label="Provisioning app-01" />);
    const status = screen.getByRole("status", { name: "Provisioning app-01" });
    expect(status.querySelector("[data-layer]")!.getAttribute("class")).toContain("layer-cycle");
  });

  it("stays hidden when decorative", () => {
    render(<Strata motion="cycle" decorative />);
    expect(screen.queryByRole("status")).toBeNull();
  });
});

describe("StrataField", () => {
  it("renders the same field for the same seed", () => {
    const a = renderToString(<StrataField seed={11} />);
    expect(a).toBe(renderToString(<StrataField seed={11} />));
    expect(a).not.toBe(renderToString(<StrataField seed={12} />));
  });

  it("is decorative and grows from the edge it is given", () => {
    const { container, rerender } = render(<StrataField fade="right" width={1200} density={0.6} />);
    const svg = container.querySelector("svg")!;
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(xs(svg).filter((x) => x > 600).length).toBeGreaterThan(xs(svg).filter((x) => x <= 600).length * 2);
    rerender(<StrataField fade="left" width={1200} density={0.6} />);
    expect(xs(svg).filter((x) => x < 600).length).toBeGreaterThan(xs(svg).filter((x) => x >= 600).length * 2);
  });

  it("colours one layer in the accent and one in gold, and none without tint", () => {
    const { container, rerender } = render(<StrataField />);
    expect(container.querySelectorAll('[data-tone="accent"]')).toHaveLength(1);
    expect(container.querySelectorAll('[data-tone="signal"]')).toHaveLength(1);
    rerender(<StrataField tint={false} />);
    expect(container.querySelector("[data-tone]")).toBeNull();
  });

  it("uses a seeded generator, not Math.random", () => {
    const spy = vi.spyOn(Math, "random");
    render(<StrataField />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
    const r = seeded(3);
    const s = seeded(3);
    expect([r(), r(), r()]).toEqual([s(), s(), s()]);
  });
});

describe("StrataBar", () => {
  it("is a progressbar with the done count", () => {
    render(<StrataBar total={4} done={2} aria-label="Migrating app-01" />);
    const bar = screen.getByRole("progressbar", { name: "Migrating app-01" });
    expect(bar).toHaveAttribute("aria-valuenow", "2");
    expect(bar).toHaveAttribute("aria-valuemax", "4");
    expect(bar).toHaveAttribute("aria-valuetext", "2 of 4");
    const states = Array.from(bar.querySelectorAll("polygon")).map((p) => p.getAttribute("data-state"));
    expect(states).toEqual(["done", "done", "current", "pending"]);
    expect(bar.querySelector('[data-state="current"]')!.getAttribute("class")).toContain("animate-pulse-status");
  });

  it("marks the failed step", () => {
    render(<StrataBar total={4} done={1} failed aria-label="Migrating app-01" />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("data-state", "failed");
    expect(bar.querySelector('[data-state="failed"]')!.getAttribute("class")).toContain("fill-danger");
    expect(bar.querySelector('[data-state="current"]')).toBeNull();
  });

  it("clamps done to the total", () => {
    render(<StrataBar total={3} done={9} aria-label="Batch migration" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("data-state", "complete");
  });
});
