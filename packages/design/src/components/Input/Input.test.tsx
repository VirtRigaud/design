import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "./Input.tsx";

describe("Input", () => {
  it("is a text box that takes typing", async () => {
    render(<Input aria-label="VM name" />);
    const input = screen.getByRole("textbox", { name: "VM name" });
    expect(input).toHaveAttribute("type", "text");
    await userEvent.type(input, "app-01");
    expect(input).toHaveValue("app-01");
    expect(input).toHaveClass("border-line-strong", "bg-surface");
  });

  it("applies the mono variant", () => {
    render(<Input aria-label="Endpoint" variant="mono" />);
    expect(screen.getByRole("textbox")).toHaveClass("font-mono", "text-mono");
  });

  it("marks the error border through aria-invalid", () => {
    render(<Input aria-label="VM name" aria-invalid />);
    const input = screen.getByRole("textbox");
    expect(input).toBeInvalid();
    expect(input.className).toContain("aria-invalid:border-danger");
  });
});
