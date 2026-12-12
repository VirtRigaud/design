import { render, screen } from "@testing-library/react";
import { FeatureCell, FeatureGrid } from "./FeatureGrid.tsx";

describe("FeatureGrid", () => {
  it("renders a list of cells with headings", () => {
    render(
      <FeatureGrid minWidth={200}>
        <FeatureCell title="Snapshots" label="01">
          Take one, then revert by name.
        </FeatureCell>
        <FeatureCell title="Migration" label="02" level={4}>
          Network boot into the inspector.
        </FeatureCell>
      </FeatureGrid>,
    );
    const list = screen.getByRole("list");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(list.style.gridTemplateColumns).toContain("200px");
    expect(screen.getByRole("heading", { level: 3, name: "Snapshots" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 4, name: "Migration" })).toBeInTheDocument();
    expect(screen.getByText("Take one, then revert by name.")).toBeInTheDocument();
  });
});
