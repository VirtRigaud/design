import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { isBusy, phaseTone, type Tone } from "../../lib/tone.ts";
import { StatusShape } from "../StatusShape/StatusShape.tsx";

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The state as the API writes it (Running, Provisioning, Validating-Target). Its tone is looked up unless `tone` is given. */
  state: string;
  /** Override the tone the state maps to. */
  tone?: Tone;
  /** Pulse the shape for work under way. Defaults to on for progress states. */
  pulse?: boolean;
}

/**
 * A VM or migration phase: the state's shape and colour beside the state's
 * name, exactly as the API writes it. The words carry the meaning.
 */
export const StatusBadge = React.forwardRef<HTMLSpanElement, StatusBadgeProps>(
  ({ state, tone, pulse, className, children, ...props }, ref) => {
    const t = tone ?? phaseTone(state);
    return (
      <span
        ref={ref}
        className={cn("inline-flex items-center gap-2 whitespace-nowrap text-label font-medium text-ink", className)}
        data-tone={t}
        {...props}
      >
        <StatusShape tone={t} pulse={pulse ?? isBusy(t)} />
        {children ?? state}
      </span>
    );
  },
);
StatusBadge.displayName = "StatusBadge";
