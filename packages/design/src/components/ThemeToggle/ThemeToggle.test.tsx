import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeToggle } from "./ThemeToggle.tsx";

const KEY = "virtrigaud-theme-test";

describe("ThemeToggle", () => {
  afterEach(() => {
    window.localStorage.removeItem(KEY);
    document.documentElement.removeAttribute("data-theme");
  });

  it("presses the stored mode and applies a new one", async () => {
    window.localStorage.setItem(KEY, "light");
    render(<ThemeToggle storageKey={KEY} />);
    expect(screen.getByRole("group", { name: "Theme" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Light theme" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: "Dark theme" }));
    expect(screen.getByRole("button", { name: "Dark theme" })).toHaveAttribute("aria-pressed", "true");
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(window.localStorage.getItem(KEY)).toBe("dark");
    await userEvent.click(screen.getByRole("button", { name: "System theme" }));
    expect(document.documentElement).not.toHaveAttribute("data-theme");
  });

  it("cycles system, light, dark in the compact form", async () => {
    render(<ThemeToggle compact storageKey={KEY} />);
    const button = screen.getByRole("button", { name: /^System theme/ });
    await userEvent.click(button);
    expect(screen.getByRole("button", { name: /^Light theme/ })).toBeInTheDocument();
    await userEvent.click(button);
    expect(screen.getByRole("button", { name: /^Dark theme/ })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  });

  it("survives storage that throws", () => {
    const spy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    try {
      render(<ThemeToggle storageKey={KEY} />);
      expect(screen.getByRole("button", { name: "System theme" })).toHaveAttribute("aria-pressed", "true");
    } finally {
      spy.mockRestore();
    }
  });
});
