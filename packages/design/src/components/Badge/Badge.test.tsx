import { render, screen } from "@testing-library/react";
import { Badge } from "./Badge.tsx";

describe("Badge", () => {
  it("is a neutral mono tag by default", () => {
    render(<Badge>vsphere-prod</Badge>);
    const badge = screen.getByText("vsphere-prod");
    expect(badge).toHaveClass("font-mono", "bg-raised", "text-ink", "rounded-sm");
    expect(badge).not.toHaveAttribute("data-tone");
  });

  it("fills with a tone and its ink", () => {
    render(<Badge tone="error">2</Badge>);
    const badge = screen.getByText("2");
    expect(badge).toHaveClass("bg-status-error", "text-status-ink");
    expect(badge).toHaveAttribute("data-tone", "error");
  });

  it("outlines with the tone's text colour", () => {
    render(
      <Badge variant="outline" tone="ready">
        Provisioned
      </Badge>,
    );
    const badge = screen.getByText("Provisioned");
    expect(badge).toHaveClass("border-line-strong", "bg-transparent", "text-ok");
    expect(badge).not.toHaveClass("bg-status-ready");
  });
});
