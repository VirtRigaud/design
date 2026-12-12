import { render, screen } from "@testing-library/react";
import { Input } from "../Input/Input.tsx";
import { Field } from "./Field.tsx";

describe("Field", () => {
  it("labels the control and describes it with the hint", () => {
    render(
      <Field id="vm" label="VM name" hint="Lowercase letters, digits and dashes.">
        <Input />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "VM name" });
    expect(input).toHaveAttribute("id", "vm");
    expect(input).toHaveAccessibleDescription("Lowercase letters, digits and dashes.");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("marks the control invalid and describes it with the error", () => {
    render(
      <Field id="endpoint" label="Endpoint" hint="With https://." error="Use https://.">
        <Input />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Endpoint" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", "endpoint-hint endpoint-error");
    expect(screen.getByText("Use https://.")).toHaveClass("text-danger");
  });

  it("passes required and hides the asterisk from assistive technology", () => {
    render(
      <Field id="endpoint" label="Endpoint" required>
        <Input />
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "Endpoint" })).toBeRequired();
    expect(screen.getByText("*")).toHaveAttribute("aria-hidden", "true");
  });

  it("hands the props to a render function", () => {
    render(
      <Field id="ip" label="IP address" error="Not an IP address.">
        {(control) => <input {...control} />}
      </Field>,
    );
    expect(screen.getByRole("textbox", { name: "IP address" })).toHaveAccessibleDescription("Not an IP address.");
  });
});
