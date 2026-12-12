import { render, screen } from "@testing-library/react";
import { Alert } from "./Alert.tsx";

describe("Alert", () => {
  it("shows the title and body and is not a live region by default", () => {
    const { container } = render(<Alert title="Provider unhealthy">Check the endpoint.</Alert>);
    expect(screen.getByText("Provider unhealthy")).toBeInTheDocument();
    expect(screen.getByText("Check the endpoint.")).toHaveClass("text-sub");
    expect(container.firstElementChild).not.toHaveAttribute("role");
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("tints the ground for warning and error", () => {
    const { container, rerender } = render(<Alert tone="warning" title="Provider unhealthy" />);
    expect(container.firstElementChild).toHaveClass("bg-warn-bg");
    rerender(<Alert tone="error" title="Migration failed" />);
    expect(container.firstElementChild).toHaveClass("bg-danger-bg");
    rerender(<Alert tone="ready" title="VM running" />);
    expect(container.firstElementChild).toHaveClass("bg-inner", "border-line");
  });

  it("announces errors assertively and the rest politely when live", () => {
    const { rerender } = render(<Alert live tone="error" title="Migration failed" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Migration failed");
    rerender(<Alert live tone="ready" title="VM running" />);
    expect(screen.getByRole("status")).toHaveTextContent("VM running");
  });

  it("renders an action", () => {
    render(<Alert title="Import timed out" action={<button type="button">Take snapshot</button>} />);
    expect(screen.getByRole("button", { name: "Take snapshot" })).toBeInTheDocument();
  });
});
