import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { toneLine, toneText, type Tone } from "../../lib/tone.ts";
import { StatusShape } from "../StatusShape/StatusShape.tsx";

export interface StatTileProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What is counted: "Virtual machines", "Running", "Failed". */
  label: string;
  /** The number. */
  value: React.ReactNode;
  /** A unit set small after the value: "VMs", "GiB". */
  unit?: React.ReactNode;
  /** A line of context under the value: "31 Running · 6 Stopped". */
  detail?: React.ReactNode;
  /** A change since the last reading: "+3 since 09:00". */
  delta?: React.ReactNode;
  /** The tone of the delta text; sub ink when absent. */
  deltaTone?: Tone;
  /** A 3px bar in the tone along the top and a status shape beside the label; the number stays in ink. */
  tone?: Tone;
  /** The value in the mono face, for a version or a provider ID. */
  mono?: boolean;
}

/**
 * One reading in a summary band: a label, one large number, and an optional
 * unit, context line and delta. The tone, when given, marks the tile with a
 * bar and a status shape; the label still says what the number is.
 */
export const StatTile = React.forwardRef<HTMLDivElement, StatTileProps>(
  ({ label, value, unit, detail, delta, deltaTone, tone, mono = false, className, children, ...props }, ref) => (
    <div
      ref={ref}
      data-tone={tone}
      className={cn(
        "relative flex min-w-0 flex-col gap-1 overflow-hidden rounded-base border border-line bg-surface p-4",
        className,
      )}
      {...props}
    >
      {tone && <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-[3px]", toneLine[tone])} />}
      <div className="flex items-center gap-2 text-label font-medium text-muted">
        {tone && <StatusShape tone={tone} />}
        <span className="truncate">{label}</span>
      </div>
      <div className="flex min-w-0 items-baseline gap-1.5">
        <span className={cn("truncate text-h2 tabular-nums text-ink", mono ? "font-mono text-h3 font-medium" : "")}>
          {value}
        </span>
        {unit && <span className="text-label font-medium text-sub">{unit}</span>}
      </div>
      {(detail || delta) && (
        <div className="flex flex-wrap items-baseline gap-x-2 text-label font-regular text-sub">
          {detail && <span>{detail}</span>}
          {delta && <span className={cn("font-medium", deltaTone ? toneText[deltaTone] : "text-sub")}>{delta}</span>}
        </div>
      )}
      {children}
    </div>
  ),
);
StatTile.displayName = "StatTile";
