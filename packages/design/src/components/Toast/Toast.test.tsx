import { act, fireEvent, render, screen } from "@testing-library/react";
import { toast } from "./toast.ts";
import { Toaster } from "./Toast.tsx";

describe("Toaster", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows what toast() sends, each toast its own polite live region", () => {
    render(<Toaster />);
    act(() => {
      toast("app-01 released");
    });
    const region = screen.getByRole("region", { name: "Notifications" });
    expect(region).toHaveTextContent("app-01 released");
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("data-tone", "ready");
    expect(status.querySelector("svg")!.getAttribute("class")).toContain("fill-ok");
  });

  it("interrupts for an error and stays polite for the rest", () => {
    render(<Toaster />);
    act(() => {
      toast("web-01 is running", "accent");
      toast("Could not reach https://vcenter.example.com", "error");
    });
    expect(screen.getByRole("alert")).toHaveTextContent("Could not reach https://vcenter.example.com");
    expect(screen.getByRole("status")).toHaveTextContent("web-01 is running");
  });

  it("leaves after the duration and on Dismiss", () => {
    vi.useFakeTimers();
    render(<Toaster duration={1000} />);
    act(() => {
      toast("app-01 released");
      toast("web-02 released");
    });
    fireEvent.click(screen.getAllByRole("button", { name: "Dismiss" })[0]);
    expect(screen.queryByText("app-01 released")).not.toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText("web-02 released")).not.toBeInTheDocument();
  });

  it("holds a toast while the pointer is on it, then gives it the time it had left", () => {
    vi.useFakeTimers();
    render(<Toaster duration={1000} />);
    act(() => {
      toast("app-01 released");
    });
    const el = screen.getByRole("status");
    fireEvent.pointerEnter(el);
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText("app-01 released")).toBeInTheDocument();
    fireEvent.pointerLeave(el);
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText("app-01 released")).not.toBeInTheDocument();
  });

  it("holds a toast while focus is inside it", () => {
    vi.useFakeTimers();
    render(<Toaster duration={1000} />);
    act(() => {
      toast("app-01 released");
    });
    const dismiss = screen.getByRole("button", { name: "Dismiss" });
    act(() => {
      dismiss.focus();
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByText("app-01 released")).toBeInTheDocument();
    act(() => {
      dismiss.blur();
      vi.advanceTimersByTime(1000);
    });
    expect(screen.queryByText("app-01 released")).not.toBeInTheDocument();
  });
});
