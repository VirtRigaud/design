import { render, screen } from "@testing-library/react";
import { Separator } from "./Separator.tsx";

describe("Separator", () => {
  it("is decorative by default", () => {
    const { container } = render(<Separator />);
    const line = container.firstElementChild!;
    expect(line).toHaveAttribute("role", "none");
    expect(line).toHaveClass("bg-line", "h-px", "w-full");
  });

  it("is a vertical separator for assistive technology when not decorative", () => {
    render(<Separator orientation="vertical" decorative={false} />);
    const line = screen.getByRole("separator");
    expect(line).toHaveAttribute("aria-orientation", "vertical");
    expect(line).toHaveClass("w-px", "h-full");
  });
});
