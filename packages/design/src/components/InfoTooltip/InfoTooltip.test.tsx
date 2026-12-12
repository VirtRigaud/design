import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { InfoTooltip } from "./InfoTooltip.tsx";

// Radix positions the tooltip with a ResizeObserver, which jsdom lacks.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe("InfoTooltip", () => {
  it("is a named button with nothing shown until asked", () => {
    render(<InfoTooltip label="About failure domains">Machines claim hosts in their zone.</InfoTooltip>);
    expect(screen.getByRole("button", { name: "About failure domains" })).toBeInTheDocument();
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("shows on keyboard focus, describes the button, and hides on Escape", async () => {
    render(
      <InfoTooltip label="About failure domains" delayDuration={0}>
        Machines claim hosts in their zone.
      </InfoTooltip>,
    );
    await userEvent.tab();
    const button = screen.getByRole("button", { name: "About failure domains" });
    expect(button).toHaveFocus();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Machines claim hosts in their zone.");
    expect(button).toHaveAccessibleDescription("Machines claim hosts in their zone.");
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("starts open with defaultOpen", () => {
    render(<InfoTooltip defaultOpen>Set when the host reaches Ready.</InfoTooltip>);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Set when the host reaches Ready.");
  });
});
