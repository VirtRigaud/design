import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { StrataField, type StrataFieldProps } from "../Strata/Strata.tsx";

export interface HeroProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** The small uppercase line above the headline: "Kubernetes · virtual machines". */
  overline?: React.ReactNode;
  /** The display headline. One or two lines. */
  title: React.ReactNode;
  /** The paragraph under the headline, capped at a readable measure. */
  lead?: React.ReactNode;
  /** The calls to action: one primary Button, one secondary. */
  actions?: React.ReactNode;
  /** The right-hand column: a Terminal, a screenshot, a Strata. */
  visual?: React.ReactNode;
  /**
   * A StrataField at the right edge, fading toward the copy: true, false or
   * its props. On by default when there is no `visual`. Hidden on phones.
   */
  strata?: boolean | Partial<StrataFieldProps>;
  /** A hairline under the hero. */
  bordered?: boolean;
}

/**
 * The homepage hero: overline, a display headline, a lead, the actions, and an optional visual beside them. Without a visual a
 * strata field grows from the right edge; the copy is capped so the field
 * never sits behind text.
 */
export const Hero = React.forwardRef<HTMLElement, HeroProps>(
  ({ overline, title, lead, actions, visual, strata, bordered = false, className, ...props }, ref) => {
    const field = strata ?? !visual;
    return (
      <section
        ref={ref}
        className={cn("relative w-full overflow-hidden bg-bg", bordered && "border-b border-line", className)}
        {...props}
      >
        {field !== false && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[min(55%,760px)] md:block"
          >
            <StrataField
              fade="right"
              seed={3}
              size={152}
              density={0.85}
              width={760}
              height={640}
              preserveAspectRatio="xMaxYMid slice"
              {...(field === true ? {} : field)}
            />
          </div>
        )}
        <div
          className={cn(
            "relative mx-auto grid w-full max-w-page items-center gap-12 px-4 py-16 sm:px-8 md:py-24",
            visual && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
          )}
        >
          <div className="flex max-w-[720px] flex-col gap-6">
            {overline && <span className="font-mono text-overline uppercase text-muted">{overline}</span>}
            <h1 className="m-0 text-display text-balance text-ink max-sm:text-[42px]">{title}</h1>
            {lead && <p className="m-0 max-w-[560px] text-body-lg text-pretty text-sub">{lead}</p>}
            {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {visual && <div className="min-w-0">{visual}</div>}
        </div>
      </section>
    );
  },
);
Hero.displayName = "Hero";
