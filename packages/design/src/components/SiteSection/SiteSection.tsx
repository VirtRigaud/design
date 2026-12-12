import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn.ts";
import { StrataField, type StrataFieldProps } from "../Strata/Strata.tsx";

const sectionVariants = cva("relative w-full overflow-hidden", {
  variants: {
    tone: {
      /** The page canvas. */
      canvas: "bg-bg",
      /** The surface tone, for a band between canvas sections. */
      surface: "bg-surface",
      /** The inner well, with hairlines above and below. */
      inner: "border-y border-line bg-inner",
      /** The deep ground, dark in both themes. Its content takes the dark tokens. */
      deep: "bg-deep",
    },
    padding: {
      none: "",
      sm: "py-8",
      base: "py-16 md:py-24",
      lg: "py-20 md:py-32",
    },
  },
  defaultVariants: { tone: "canvas", padding: "base" },
});

export interface SiteSectionProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title">, VariantProps<typeof sectionVariants> {
  /** The small uppercase line above the title: "How it provisions". */
  overline?: React.ReactNode;
  title?: React.ReactNode;
  /** One paragraph under the title, capped at a readable measure. */
  lead?: React.ReactNode;
  /** A link or button at the end of the heading row. */
  action?: React.ReactNode;
  /** The heading level of the title; h2 by default. */
  level?: 2 | 3;
  /** A StrataField behind the content: true for the default, or its props. Hidden on phones. */
  strata?: boolean | Partial<StrataFieldProps>;
  /** Class for the inner measure (max-width of the page, 32px gutters). */
  innerClassName?: string;
}

/**
 * A full-width band of a site page: the content capped at the page measure
 * with 16px gutters on a phone and 32px above, an optional heading block
 * (overline, title, lead, action) and an optional strata field behind it. The
 * section is labelled by its title.
 */
export const SiteSection = React.forwardRef<HTMLElement, SiteSectionProps>(
  (
    {
      overline,
      title,
      lead,
      action,
      level = 2,
      strata = false,
      tone,
      padding,
      className,
      innerClassName,
      children,
      ...props
    },
    ref,
  ) => {
    const id = React.useId();
    const Heading: "h2" | "h3" = level === 2 ? "h2" : "h3";
    const deep = tone === "deep";
    return (
      <section
        ref={ref}
        aria-labelledby={title ? id : undefined}
        data-theme={deep ? "dark" : undefined}
        className={cn(sectionVariants({ tone, padding }), deep && "text-ink", className)}
        {...props}
      >
        {strata !== false && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
            <StrataField fade="right" seed={5} {...(strata === true ? {} : strata)} />
          </div>
        )}
        <div className={cn("relative mx-auto flex w-full max-w-page flex-col gap-10 px-4 sm:px-8", innerClassName)}>
          {(overline || title || lead || action) && (
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex max-w-[680px] flex-col gap-3">
                {overline && <span className="font-mono text-overline uppercase text-muted">{overline}</span>}
                {title && (
                  <Heading
                    id={id}
                    className={cn("m-0 text-balance text-ink", level === 2 ? "text-h1 max-sm:text-[34px]" : "text-h3")}
                  >
                    {title}
                  </Heading>
                )}
                {lead && <p className="m-0 text-body-lg text-pretty text-sub">{lead}</p>}
              </div>
              {action}
            </div>
          )}
          {children}
        </div>
      </section>
    );
  },
);
SiteSection.displayName = "SiteSection";
