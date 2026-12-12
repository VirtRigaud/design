import { render, screen } from "@testing-library/react";
import { AnnouncementBar } from "./AnnouncementBar.tsx";

describe("AnnouncementBar", () => {
  it("is a named region with the tag, sentence and action", () => {
    render(
      <AnnouncementBar tag="v0.4.2" action={<a href="/releases/v0.4.2">Read the release notes</a>}>
        Images now publish from ghcr.io/virtrigaud.
      </AnnouncementBar>,
    );
    const region = screen.getByRole("region", { name: "Announcement" });
    expect(region.className).toContain("bg-deep");
    expect(screen.getByText("v0.4.2").className).toContain("text-code-key");
    expect(screen.getByRole("link", { name: "Read the release notes" })).toHaveAttribute("href", "/releases/v0.4.2");
  });
});
