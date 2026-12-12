import * as React from "react";
import { cn } from "../../lib/cn.ts";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  /** A line under the label, read as the option's description. */
  hint?: string;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string> extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onChange" | "role" | "defaultValue"
> {
  value: T;
  onChange: (value: T) => void;
  options: SegmentedOption<T>[];
  /** The group's name ("VM phase"), as the group has no visible legend. */
  "aria-label": string;
  /** Every option the same width. Off, each option takes its own width. */
  fill?: boolean;
  size?: "sm" | "md";
}

function SegmentedControlInner<T extends string>(
  { value, onChange, options, fill = false, size = "md", className, ...props }: SegmentedControlProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const id = React.useId();
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const move = (from: number, dir: 1 | -1) => {
    const n = options.length;
    for (let step = 1; step <= n; step++) {
      const i = (from + dir * step + n) % n;
      if (!options[i].disabled) {
        onChange(options[i].value);
        refs.current[i]?.focus();
        return;
      }
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      move(index, 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      move(index, -1);
    }
  };

  // With nothing chosen the group still needs one tab stop, and a disabled
  // option cannot be it.
  const hasSelected = options.some((o) => o.value === value && !o.disabled);
  const firstEnabled = options.findIndex((o) => !o.disabled);

  return (
    <div
      ref={ref}
      role="radiogroup"
      className={cn(
        "gap-1 rounded-base bg-raised p-1",
        fill ? "grid auto-cols-fr grid-flow-col" : "inline-flex flex-wrap",
        className,
      )}
      {...props}
    >
      {options.map((o, i) => {
        const selected = o.value === value;
        const hintId = o.hint ? `${id}-${i}-hint` : undefined;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-describedby={hintId}
            disabled={o.disabled}
            tabIndex={selected || (!hasSelected && i === firstEnabled) ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "flex flex-col items-start justify-center rounded-sm text-left text-label transition-colors duration-(--duration-fast) ease-out focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent-line disabled:cursor-not-allowed disabled:opacity-45",
              size === "sm" ? "min-h-7 px-2.5 py-1" : "min-h-8 px-3 py-1.5",
              fill && "items-center text-center",
              selected ? "bg-surface text-ink" : "text-muted hover:text-ink",
            )}
          >
            {o.label}
            {o.hint ? (
              <span id={hintId} className="mt-0.5 text-min font-regular text-muted">
                {o.hint}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * A single choice among two to four short options, as a radio group: a raised
 * track with the chosen option lifted to the surface. Arrow keys move the
 * choice and skip disabled options; only the chosen option is in the tab order.
 */
export const SegmentedControl = React.forwardRef(SegmentedControlInner) as (<T extends string>(
  props: SegmentedControlProps<T> & React.RefAttributes<HTMLDivElement>,
) => React.ReactElement) & { displayName?: string };
SegmentedControl.displayName = "SegmentedControl";
