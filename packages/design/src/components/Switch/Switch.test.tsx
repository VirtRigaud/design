import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Switch } from "./Switch.tsx";

describe("Switch", () => {
  it("flips with a click and with Space", async () => {
    render(<Switch aria-label="Pause reconciliation" />);
    const sw = screen.getByRole("switch", { name: "Pause reconciliation" });
    expect(sw).not.toBeChecked();
    await userEvent.click(sw);
    expect(sw).toBeChecked();
    expect(sw.className).toContain("data-[state=checked]:bg-accent");
    sw.focus();
    await userEvent.keyboard(" ");
    expect(sw).not.toBeChecked();
  });

  it("does not flip when disabled", async () => {
    render(<Switch aria-label="Pause reconciliation" disabled />);
    const sw = screen.getByRole("switch");
    await userEvent.click(sw);
    expect(sw).not.toBeChecked();
  });
});
