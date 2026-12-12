import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Chip } from "./Chip.tsx";

describe("Chip", () => {
  it("shows the filter and removes it from a labelled button", async () => {
    const onRemove = vi.fn();
    const { container } = render(
      <Chip name="zone" onRemove={onRemove}>
        vsphere-prod
      </Chip>,
    );
    expect(container.firstElementChild).toHaveTextContent("zone: vsphere-prod");
    expect(screen.getByText("zone:")).toHaveClass("text-muted");
    const remove = screen.getByRole("button", { name: "Remove filter zone vsphere-prod" });
    await userEvent.click(remove);
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("removes with the keyboard", async () => {
    const onRemove = vi.fn();
    render(<Chip onRemove={onRemove}>Available</Chip>);
    screen.getByRole("button", { name: "Remove filter Available" }).focus();
    await userEvent.keyboard("{Enter}");
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("has no button without onRemove", () => {
    render(<Chip name="arch">x86_64</Chip>);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
