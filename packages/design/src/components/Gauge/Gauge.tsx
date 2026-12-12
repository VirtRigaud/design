import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { toneBg, type Tone } from "../../lib/tone.ts";

export interface GaugeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** The reading: GiB allocated, bytes copied. */
  value: number;
  /** The whole: what the provider has. */
  max: number;
  /** Required: what is measured ("Memory allocated on vsphere-prod"). Shown above the track unless `hideLabel`. */
  label: string;
  /** The reading as words; "27 of 38" by default. */
  valueText?: string;
  /** The fill's tone. The accent by default. */
  tone?: Tone;
  /** A share (0 to 1) from which the fill turns to the warning tone, for a pool running out. */
  warnAt?: number;
  /** Keep the label for assistive technology only. */
  hideLabel?: boolean;
}

/**
 * A horizontal meter for capacity: memory allocated on a provider, disks
 * filled. The label and the reading sit above a track; the fill takes a
 * tone and turns to warning past `warnAt`. The words carry the reading.
 */
export const Gauge = React.forwardRef<HTMLDivElement, GaugeProps>(
  ({ value, max, label, valueText, tone = "accent", warnAt, hideLabel = false, className, ...props }, ref) => {
    const whole = max > 0 ? max : 1;
    const v = Math.min(whole, Math.max(0, value));
    const share = v / whole;
    const t: Tone = warnAt != null && share >= warnAt ? "warning" : tone;
    const text = valueText ?? `${v} of ${max}`;
    return (
      <div
        ref={ref}
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={whole}
        aria-valuenow={v}
        aria-valuetext={text}
        data-tone={t}
        className={cn("flex min-w-0 flex-col gap-1.5", className)}
        {...props}
      >
        {!hideLabel && (
          <div aria-hidden="true" className="flex items-baseline justify-between gap-3 text-label">
            <span className="truncate font-medium text-sub">{label}</span>
            <span className="shrink-0 font-semibold tabular-nums text-ink">{text}</span>
          </div>
        )}
        <div aria-hidden="true" className="h-2 w-full overflow-hidden rounded-sm bg-raised">
          <div
            className={cn("h-full transition-[width] duration-(--duration-base) ease-out", toneBg[t])}
            style={{ width: `${share * 100}%` }}
          />
        </div>
      </div>
    );
  },
);
Gauge.displayName = "Gauge";
