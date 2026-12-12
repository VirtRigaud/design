import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button.tsx";

describe("Button", () => {
  it("renders a button that defaults to type=button", () => {
    render(<Button>Create VM</Button>);
    const btn = screen.getByRole("button", { name: "Create VM" });
    expect(btn).toHaveAttribute("type", "button");
    expect(btn.className).toContain("bg-accent");
  });

  it("applies the variant and size", () => {
    render(
      <Button variant="danger" size="sm">
        Delete VM
      </Button>,
    );
    const btn = screen.getByRole("button", { name: "Delete VM" });
    expect(btn.className).toContain("bg-status-error");
    expect(btn.className).toContain("h-7");
  });

  it("renders its child with asChild", () => {
    render(
      <Button asChild variant="secondary">
        <a href="/hosts">View VMs</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "View VMs" });
    expect(link).toHaveAttribute("href", "/hosts");
    expect(link).not.toHaveAttribute("type");
  });

  it("does not fire when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Create VM
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });
});
