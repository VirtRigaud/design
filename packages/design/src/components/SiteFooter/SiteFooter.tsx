import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { Logo } from "../Logo/Logo.tsx";

export interface SiteFooterColumn {
  title: React.ReactNode;
  links: { label: React.ReactNode; href: string }[];
}

export interface SiteFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Replaces the default brand block (the logo and `tagline`). */
  brand?: React.ReactNode;
  /** One line under the logo. */
  tagline?: React.ReactNode;
  /** Link columns: Project, Docs, Community. */
  columns?: SiteFooterColumn[];
  /** The bottom row, start: the licence and copyright. */
  legal?: React.ReactNode;
  /** The bottom row, end: a version or a note. */
  note?: React.ReactNode;
}

const focus = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-line";

/**
 * The site footer. Always the dark ground, in both page themes: it sets
 * `data-theme="dark"`, so the tokens inside it take their dark values. The
 * logo is the dark colourway outright rather than "auto": under a page set to
 * `data-theme="light"` the auto logo's light rule would win inside the footer.
 */
export const SiteFooter = React.forwardRef<HTMLElement, SiteFooterProps>(
  ({ brand, tagline, columns = [], legal, note, className, children, ...props }, ref) => (
    <footer ref={ref} data-theme="dark" className={cn("w-full bg-bg text-sub", className)} {...props}>
      <div className="mx-auto flex w-full max-w-page flex-col gap-10 px-4 pt-14 pb-8 sm:px-8">
        <div className="grid gap-8 [grid-template-columns:repeat(auto-fit,minmax(180px,1fr))]">
          <div className="flex flex-col items-start gap-3 text-label font-regular">
            {brand ?? (
              <>
                <Logo lockup="inline" color="dark" className="h-8" />
                {tagline && <p className="m-0 max-w-[32ch] text-sub">{tagline}</p>}
              </>
            )}
          </div>
          {columns.map((c, i) => (
            <div key={i} className="flex flex-col gap-2.5 text-body">
              <span className="text-label font-semibold text-ink">{c.title}</span>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className={cn("text-sub no-underline hover:text-ink", focus)}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {children}
        </div>
        {(legal || note) && (
          <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-5 text-label font-regular text-muted">
            <span>{legal}</span>
            <span>{note}</span>
          </div>
        )}
      </div>
    </footer>
  ),
);
SiteFooter.displayName = "SiteFooter";
