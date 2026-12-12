import { render, screen, within } from "@testing-library/react";
import { MIGRATION_PHASES, Phases } from "./Phases.tsx";

function states() {
  return screen.getAllByRole("listitem").map((li) => li.getAttribute("data-state"));
}

describe("Phases", () => {
  it("walks the VirtualMachine phases by default", () => {
    render(<Phases current="Provisioning" />);
    const list = screen.getByRole("list", { name: "Phases" });
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((li) => li.textContent),
    ).toEqual(["01Pending, done", "02Provisioning, in progress", "03Running, not started"]);
    expect(states()).toEqual(["done", "current", "pending"]);
  });

  it("marks the current step for assistive technology", () => {
    render(<Phases phases={MIGRATION_PHASES} current={2} />);
    expect(screen.getByText("Exporting").closest("li")).toHaveAttribute("aria-current", "step");
  });

  it("shows a failed phase on the danger tint", () => {
    render(<Phases phases={MIGRATION_PHASES} current="Importing" failed aria-label="Migrating app-01" />);
    const li = screen.getByText("Importing").closest("li")!;
    expect(li).toHaveAttribute("data-state", "failed");
    expect(li.className).toContain("bg-danger-bg");
    expect(screen.getByRole("list", { name: "Migrating app-01" })).toBeInTheDocument();
  });

  it("marks every phase done when complete", () => {
    render(<Phases current="Running" complete />);
    expect(states()).toEqual(["done", "done", "done"]);
  });

  it("takes custom phases with details and explicit states", () => {
    render(
      <Phases
        phases={[
          { label: "Exporting", state: "done" },
          { label: "Importing", state: "current", detail: "libvirt-lab" },
          { label: "Creating" },
        ]}
      />,
    );
    expect(states()).toEqual(["done", "current", "pending"]);
    expect(screen.getByText("libvirt-lab")).toBeInTheDocument();
  });
});
