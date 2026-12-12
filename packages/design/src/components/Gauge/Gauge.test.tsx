import { render, screen } from "@testing-library/react";
import { Gauge } from "./Gauge.tsx";

describe("Gauge", () => {
  it("is a meter with the reading as words", () => {
    render(<Gauge label="Memory allocated" value={27} max={38} />);
    const meter = screen.getByRole("meter", { name: "Memory allocated" });
    expect(meter).toHaveAttribute("aria-valuenow", "27");
    expect(meter).toHaveAttribute("aria-valuemax", "38");
    expect(meter).toHaveAttribute("aria-valuetext", "27 of 38");
    expect(meter).toHaveTextContent("27 of 38");
  });

  it("fills to the share in the accent by default", () => {
    const { container } = render(<Gauge label="Memory allocated" value={19} max={38} />);
    const fill = container.querySelector(".bg-accent") as HTMLElement;
    expect(fill.style.width).toBe("50%");
  });

  it("turns to warning past warnAt", () => {
    render(<Gauge label="Memory allocated on vsphere-prod" value={11} max={12} warnAt={0.85} />);
    const meter = screen.getByRole("meter");
    expect(meter).toHaveAttribute("data-tone", "warning");
    expect(meter.querySelector(".bg-status-warning")).not.toBeNull();
  });

  it("clamps the reading and can hide the label", () => {
    render(<Gauge label="Disk" value={600} max={480} hideLabel valueText="480 GiB of 480 GiB" />);
    const meter = screen.getByRole("meter", { name: "Disk" });
    expect(meter).toHaveAttribute("aria-valuenow", "480");
    expect(meter).not.toHaveTextContent("Disk");
  });
});
