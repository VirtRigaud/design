import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./Select.tsx";

// jsdom has no pointer capture, scrollIntoView or ResizeObserver, which Radix Select uses when it opens.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.releasePointerCapture ??= () => {};
  Element.prototype.scrollIntoView ??= () => {};
});

function ProviderSelect({ onValueChange }: { onValueChange?: (v: string) => void }) {
  return (
    <Select defaultValue="vsphere-prod" onValueChange={onValueChange}>
      <SelectTrigger aria-label="Provider" mono>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="vsphere-prod">vsphere-prod</SelectItem>
        <SelectItem value="libvirt-lab">libvirt-lab</SelectItem>
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  it("shows the value in a trigger drawn like an input", () => {
    render(<ProviderSelect />);
    const trigger = screen.getByRole("combobox", { name: "Provider" });
    expect(trigger).toHaveTextContent("vsphere-prod");
    expect(trigger).toHaveClass("border-line-strong", "font-mono");
  });

  it("opens from the keyboard and picks an option", async () => {
    const onValueChange = vi.fn();
    render(<ProviderSelect onValueChange={onValueChange} />);
    const trigger = screen.getByRole("combobox", { name: "Provider" });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("option", { name: "libvirt-lab" }));
    expect(onValueChange).toHaveBeenCalledWith("libvirt-lab");
    expect(trigger).toHaveTextContent("libvirt-lab");
  });
});
