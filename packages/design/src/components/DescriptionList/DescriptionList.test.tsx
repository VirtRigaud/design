import { render, screen } from "@testing-library/react";
import { DescriptionDetails, DescriptionList, DescriptionTerm } from "./DescriptionList.tsx";

describe("DescriptionList", () => {
  it("renders terms and mono values from items", () => {
    render(
      <DescriptionList
        items={[
          { term: "Endpoint", value: "https://vcenter.example.com" },
          { term: "Power", value: "On", mono: false },
        ]}
      />,
    );
    expect(screen.getByText("Endpoint").tagName).toBe("DT");
    const endpoint = screen.getByText("https://vcenter.example.com");
    expect(endpoint.tagName).toBe("DD");
    expect(endpoint).toHaveClass("font-mono");
    expect(screen.getByText("On")).not.toHaveClass("font-mono");
  });

  it("takes terms and details as children", () => {
    const { container } = render(
      <DescriptionList>
        <DescriptionTerm>Provider</DescriptionTerm>
        <DescriptionDetails>vsphere-prod</DescriptionDetails>
      </DescriptionList>,
    );
    expect(container.querySelector("dl")).toHaveClass("grid", "grid-cols-[max-content_1fr]");
    expect(screen.getByText("Provider")).toHaveClass("text-muted");
    expect(screen.getByText("vsphere-prod")).toHaveClass("[overflow-wrap:anywhere]");
  });
});
