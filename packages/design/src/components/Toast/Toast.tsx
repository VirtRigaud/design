import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/cn.ts";
import { isBusy } from "../../lib/tone.ts";
import { StatusShape } from "../StatusShape/StatusShape.tsx";
import { useToastListener, type ToastMessage } from "./toast.ts";

export interface ToasterProps {
  /** How long a toast stays, in ms. */
  duration?: number;
  className?: string;
}

/** What a toast has left to run, so a pause can give it back. */
interface Countdown {
  /** When the running stretch started; null while paused. */
  from: number | null;
  left: number;
}

/**
 * Mounts once, near the app root, and shows what `toast()` sends: a surface
 * card with the tone's status shape beside the message, stacked at the bottom
 * right. Each toast is its own live region, so an error interrupts while a
 * confirmation waits its turn. A toast under the pointer or holding focus
 * stays until it is left, so its message can be read (WCAG 2.2.1).
 */
export function Toaster({ duration = 5000, className }: ToasterProps) {
  const [toasts, setToasts] = React.useState<ToastMessage[]>([]);
  const timers = React.useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const clocks = React.useRef(new Map<string, Countdown>());

  const dismiss = React.useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
    clocks.current.delete(id);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const run = React.useCallback(
    (id: string, left: number) => {
      const timer = timers.current.get(id);
      if (timer) clearTimeout(timer);
      clocks.current.set(id, { from: Date.now(), left });
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), left),
      );
    },
    [dismiss],
  );

  const show = React.useCallback(
    (t: ToastMessage) => {
      setToasts((prev) => [...prev, t]);
      run(t.id, duration);
    },
    [duration, run],
  );
  useToastListener(show);

  const hold = React.useCallback((id: string) => {
    const clock = clocks.current.get(id);
    if (!clock || clock.from === null) return;
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
    clocks.current.set(id, { from: null, left: Math.max(0, clock.left - (Date.now() - clock.from)) });
  }, []);

  const release = React.useCallback(
    (id: string) => {
      const clock = clocks.current.get(id);
      if (!clock || clock.from !== null) return;
      run(id, clock.left);
    },
    [run],
  );

  React.useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => clearTimeout(timer));
  }, []);

  return (
    <div
      role="region"
      aria-label="Notifications"
      className={cn(
        "pointer-events-none fixed right-4 bottom-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2",
        className,
      )}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          role={t.tone === "error" ? "alert" : "status"}
          data-tone={t.tone}
          onPointerEnter={() => hold(t.id)}
          onPointerLeave={() => release(t.id)}
          onFocus={() => hold(t.id)}
          onBlur={() => release(t.id)}
          className="pointer-events-auto flex animate-fade-up items-center gap-3 rounded-base border border-line-strong bg-surface py-2 pr-2 pl-4 text-label font-medium text-ink"
        >
          <StatusShape tone={t.tone} pulse={isBusy(t.tone)} />
          <span className="min-w-0 flex-1 py-1 [overflow-wrap:anywhere]">{t.message}</span>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => dismiss(t.id)}
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-base text-muted transition-colors duration-(--duration-fast) ease-out hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent-line"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
