import { render, screen } from "@testing-library/react";
import { StatusBadge } from "./StatusBadge.tsx";

describe("StatusBadge", () => {
  it.each([
    // VirtualMachine
    ["Running", "ready"],
    ["Stopped", "idle"],
    ["Pending", "progress"],
    ["Provisioning", "progress"],
    ["Reconfiguring", "progress"],
    ["Deleting", "progress"],
    ["Failed", "error"],
    // VMMigration
    ["Validating", "progress"],
    ["Snapshotting", "progress"],
    ["Exporting", "progress"],
    ["Transferring", "progress"],
    ["Converting", "progress"],
    ["Importing", "progress"],
    ["Creating", "progress"],
    ["Validating-Target", "progress"],
    ["Ready", "ready"],
    // VMClone and VMSnapshot
    ["Powering-On", "progress"],
    ["Reverting", "progress"],
    ["Expired", "idle"],
    ["something-new", "unknown"],
  ])("%s is %s", (state, tone) => {
    render(<StatusBadge state={state} />);
    expect(screen.getByText(state)).toHaveAttribute("data-tone", tone);
  });

  it("pulses only while work is under way", () => {
    const { container, rerender } = render(<StatusBadge state="Provisioning" />);
    expect(container.querySelector("svg")!.getAttribute("class")).toContain("animate-pulse-status");
    rerender(<StatusBadge state="Running" />);
    expect(container.querySelector("svg")!.getAttribute("class")).not.toContain("animate-pulse-status");
  });

  it("takes an explicit tone and label", () => {
    render(
      <StatusBadge state="Healthy" tone="warning">
        Not healthy
      </StatusBadge>,
    );
    expect(screen.getByText("Not healthy")).toHaveAttribute("data-tone", "warning");
  });
});
