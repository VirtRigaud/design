import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "./Checkbox.tsx";

describe("Checkbox", () => {
  it("toggles with a click and with Space", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Select app-01" onCheckedChange={onCheckedChange} />);
    const box = screen.getByRole("checkbox", { name: "Select app-01" });
    expect(box).not.toBeChecked();
    await userEvent.click(box);
    expect(box).toBeChecked();
    expect(box).toHaveAttribute("data-state", "checked");
    box.focus();
    await userEvent.keyboard(" ");
    expect(box).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledTimes(2);
  });

  it("reports the mixed state", () => {
    render(<Checkbox aria-label="Select all hosts" checked="indeterminate" />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "mixed");
  });

  it("does not toggle when disabled", async () => {
    render(<Checkbox aria-label="Wipe disks" disabled />);
    const box = screen.getByRole("checkbox");
    await userEvent.click(box);
    expect(box).not.toBeChecked();
  });
});
