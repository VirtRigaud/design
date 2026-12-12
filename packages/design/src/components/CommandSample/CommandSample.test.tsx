import { act, render, screen } from "@testing-library/react";
import { CommandSample } from "./CommandSample.tsx";

const COMMAND = "kubectl get virtualmachines -n default";

function stubClipboard() {
  const writeText = vi.fn((_text: string) => Promise.resolve());
  vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
  return writeText;
}

describe("CommandSample", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("shows the prompt as decoration and the command as code", () => {
    render(<CommandSample command={COMMAND} />);
    expect(screen.getByText("$")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByText(COMMAND).tagName).toBe("CODE");
  });

  it("copies only the command and says so", async () => {
    const writeText = stubClipboard();
    render(<CommandSample command={COMMAND} />);
    // A direct click: user-event would put its own clipboard stub in place of this one.
    await act(async () => {
      screen.getByRole("button", { name: "Copy command" }).click();
    });
    expect(writeText).toHaveBeenCalledWith(COMMAND);
    expect(screen.getByRole("button")).toHaveTextContent("Copied");
    expect(screen.getByRole("button")).toHaveClass("bg-status-ready");
    expect(screen.getByRole("status")).toHaveTextContent("Command copied");
  });

  it("selects the command when no clipboard is reachable", async () => {
    vi.stubGlobal("navigator", { ...navigator, clipboard: undefined });
    const exec = vi.fn(() => false);
    Object.defineProperty(document, "execCommand", { value: exec, configurable: true });
    render(<CommandSample command={COMMAND} />);
    await act(async () => {
      screen.getByRole("button", { name: "Copy command" }).click();
    });
    expect(exec).toHaveBeenCalledWith("copy");
    expect(screen.getByRole("button")).toHaveTextContent("Selected");
    expect(window.getSelection()?.toString()).toBe(COMMAND);
  });

  it("returns to Copy after a moment", async () => {
    vi.useFakeTimers();
    try {
      stubClipboard();
      render(<CommandSample command={COMMAND} />);
      await act(async () => {
        screen.getByRole("button").click();
      });
      expect(screen.getByRole("button")).toHaveTextContent("Copied");
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      expect(screen.getByRole("button")).toHaveTextContent("Copy");
    } finally {
      vi.useRealTimers();
    }
  });
});
