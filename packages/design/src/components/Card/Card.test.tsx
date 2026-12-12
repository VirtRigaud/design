import { render, screen } from "@testing-library/react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./Card.tsx";

describe("Card", () => {
  it("renders a surface with a heading, content and footer", () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>app-01</CardTitle>
        </CardHeader>
        <CardContent>Two NVMe disks.</CardContent>
        <CardFooter>
          <button type="button">Delete VM</button>
        </CardFooter>
      </Card>,
    );
    expect(container.firstElementChild).toHaveClass("bg-surface", "border-line", "rounded-base");
    expect(screen.getByRole("heading", { level: 3, name: "app-01" })).toBeInTheDocument();
    expect(screen.getByText("Two NVMe disks.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Delete VM" }).parentElement).toHaveClass("border-t");
  });

  it("drops a tone for the inset variant", () => {
    const { container } = render(<Card variant="inset" />);
    expect(container.firstElementChild).toHaveClass("bg-inner");
    expect(container.firstElementChild).not.toHaveClass("bg-surface");
  });

  it("takes the heading level", () => {
    render(<CardTitle as="h2">Hardware</CardTitle>);
    expect(screen.getByRole("heading", { level: 2, name: "Hardware" })).toBeInTheDocument();
  });
});
