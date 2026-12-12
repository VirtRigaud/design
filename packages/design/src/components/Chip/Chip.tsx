import * as React from "react";
import { X } from "lucide-react";
import { cn } from "../../lib/cn.ts";

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The filter's key, set muted before the value: "zone", "state". */
  name?: string;
  /** Shows a remove button that calls this. */
  onRemove?: () => void;
  /** The remove button's accessible name. Defaults to "Remove filter <name> <value>" when the value is text. */
  removeLabel?: string;
}

/**
 * An active filter on a list: `zone: vsphere-prod`, `state: Available`. The chip is
 * not a button; with `onRemove` it gets a labelled remove button.
 */
export const Chip = React.forwardRef<HTMLSpanElement, ChipProps>(
  ({ name, onRemove, removeLabel, className, children, ...props }, ref) => {
    const text = typeof children === "string" ? children : undefined;
    const label = removeLabel ?? (text ? `Remove filter ${name ? `${name} ${text}` : text}` : "Remove filter");
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex h-7 max-w-full items-center gap-1.5 rounded-sm border border-line-strong bg-surface font-mono text-min text-ink",
          onRemove ? "pr-0.5 pl-2.5" : "px-2.5",
          className,
        )}
        {...props}
      >
        <span className="min-w-0 truncate">
          {name ? <span className="text-muted">{name}: </span> : null}
          {children}
        </span>
        {onRemove ? (
          <button
            type="button"
            aria-label={label}
            onClick={onRemove}
            className="inline-flex size-6 shrink-0 items-center justify-center rounded-sm text-muted transition-colors duration-(--duration-fast) ease-out hover:bg-raised hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent-line"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </span>
    );
  },
);
Chip.displayName = "Chip";
