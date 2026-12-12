import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Label } from "./Label.tsx";

describe("Label", () => {
  it("names its control and focuses it on click", async () => {
    render(
      <>
        <Label htmlFor="host">VM name</Label>
        <input id="host" />
      </>,
    );
    const input = screen.getByRole("textbox", { name: "VM name" });
    await userEvent.click(screen.getByText("VM name"));
    expect(input).toHaveFocus();
  });
});
