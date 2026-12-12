import { render, screen } from "@testing-library/react";
import { StatTile } from "./StatTile.tsx";

describe("StatTile", () => {
  it("renders the label, value, unit and detail", () => {
    render(<StatTile label="VMs" value={38} unit="running" detail="31 Running · 6 Stopped" />);
    expect(screen.getByText("VMs")).toBeInTheDocument();
    expect(screen.getByText("38")).toBeInTheDocument();
    expect(screen.getByText("running")).toBeInTheDocument();
    expect(screen.getByText("31 Running · 6 Stopped")).toBeInTheDocument();
  });

  it("marks the tone with a bar, not the number", () => {
    const { container } = render(<StatTile label="Error" value={2} tone="error" />);
    const tile = container.firstElementChild as HTMLElement;
    expect(tile).toHaveAttribute("data-tone", "error");
    expect(tile.querySelector(".bg-danger")).not.toBeNull();
    expect(screen.getByText("2").className).toContain("text-ink");
  });

  it("colours the delta in its tone", () => {
    render(<StatTile label="Ready" value={31} delta="+3 since 09:00" deltaTone="ready" />);
    expect(screen.getByText("+3 since 09:00").className).toContain("text-ok");
  });

  it("forwards its ref", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<StatTile ref={ref} label="Stopped" value={27} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
