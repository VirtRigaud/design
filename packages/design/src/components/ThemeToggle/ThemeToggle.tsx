import * as React from "react";
import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTheme } from "../../hooks/useTheme.ts";
import { cn } from "../../lib/cn.ts";
import type { ThemeMode } from "../../lib/theme.ts";

const modes: { mode: ThemeMode; icon: LucideIcon; label: string }[] = [
  { mode: "system", icon: Monitor, label: "System theme" },
  { mode: "light", icon: Sun, label: "Light theme" },
  { mode: "dark", icon: Moon, label: "Dark theme" },
];

const nextMode: Record<ThemeMode, ThemeMode> = { system: "light", light: "dark", dark: "system" };

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-line";

export interface ThemeToggleProps extends React.HTMLAttributes<HTMLElement> {
  /** One icon button that cycles system, light, dark, for a crowded header. */
  compact?: boolean;
  /** The localStorage key the choice is kept under. */
  storageKey?: string;
}

/**
 * Switches between the system, light and dark themes and remembers the
 * choice. The full control is a group of three pressed-state buttons on a
 * raised track; the compact one is a single button that cycles.
 */
export const ThemeToggle = React.forwardRef<HTMLElement, ThemeToggleProps>(
  ({ compact = false, storageKey, className, ...props }, ref) => {
    const { mode, setMode } = useTheme({ storageKey });

    if (compact) {
      const current = modes.find((m) => m.mode === mode) ?? modes[0];
      const Icon = current.icon;
      const next = modes.find((m) => m.mode === nextMode[mode]) ?? modes[0];
      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          aria-label={`${current.label}. Switch to ${next.label.toLowerCase()}`}
          title={current.label}
          onClick={() => setMode(nextMode[mode])}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-base text-ink transition-colors duration-(--duration-fast) ease-out hover:bg-raised",
            focus,
            className,
          )}
          {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          <Icon className="size-4" aria-hidden="true" />
        </button>
      );
    }

    return (
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        role="group"
        aria-label="Theme"
        className={cn("inline-flex gap-1 rounded-base bg-raised p-1", className)}
        {...props}
      >
        {modes.map(({ mode: m, icon: Icon, label }) => (
          <button
            key={m}
            type="button"
            aria-label={label}
            aria-pressed={mode === m}
            title={label}
            onClick={() => setMode(m)}
            className={cn(
              "inline-flex h-7 w-8 items-center justify-center rounded-sm transition-colors duration-(--duration-fast) ease-out",
              focus,
              mode === m ? "bg-surface text-ink" : "text-muted hover:text-ink",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
          </button>
        ))}
      </div>
    );
  },
);
ThemeToggle.displayName = "ThemeToggle";
