import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SegmentedControl, type SegmentedOption } from "./SegmentedControl.tsx";

const options: SegmentedOption<string>[] = [
  { value: "all", label: "All" },
  { value: "Running", label: "Running" },
  { value: "Stopped", label: "Stopped", disabled: true },
  { value: "Failed", label: "Failed", hint: "VMs that need attention" },
];

function Controlled({ initial = "all" }: { initial?: string }) {
  const [value, setValue] = React.useState(initial);
  return <SegmentedControl aria-label="VM phase" value={value} onChange={setValue} options={options} />;
}

describe("SegmentedControl", () => {
  it("is a radio group with only the chosen option in the tab order", () => {
    render(<Controlled />);
    expect(screen.getByRole("radiogroup", { name: "VM phase" })).toBeInTheDocument();
    const all = screen.getByRole("radio", { name: "All" });
    expect(all).toBeChecked();
    expect(all).toHaveAttribute("tabindex", "0");
    expect(all).toHaveClass("bg-surface");
    expect(screen.getByRole("radio", { name: "Running" })).toHaveAttribute("tabindex", "-1");
  });

  it("moves with the arrow keys and skips disabled options", async () => {
    render(<Controlled />);
    screen.getByRole("radio", { name: "All" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Running" })).toBeChecked();
    await userEvent.keyboard("{ArrowRight}");
    const error = screen.getByRole("radio", { name: /Failed/ });
    expect(error).toBeChecked();
    expect(error).toHaveFocus();
    expect(error).toHaveAccessibleDescription("VMs that need attention");
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "All" })).toBeChecked();
  });

  it("changes on click", async () => {
    render(<Controlled />);
    await userEvent.click(screen.getByRole("radio", { name: "Running" }));
    expect(screen.getByRole("radio", { name: "Running" })).toBeChecked();
  });
});
