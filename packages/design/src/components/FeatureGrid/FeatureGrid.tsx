import * as React from "react";
import { cn } from "../../lib/cn.ts";

export interface FeatureGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The narrowest a cell gets, in px; the grid fits as many as the row allows. */
  minWidth?: number;
}

/**
 * Surface cells separated by hairlines: a grid with a 1px gap over the line
 * colour. For the three or six things a page says about the project.
 */
export const FeatureGrid = React.forwardRef<HTMLDivElement, FeatureGridProps>(
  ({ minWidth = 260, className, style, ...props }, ref) => (
    <div
      ref={ref}
      role="list"
      className={cn("grid gap-px overflow-hidden rounded-base border border-line bg-line", className)}
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${minWidth}px, 100%), 1fr))`, ...style }}
      {...props}
    />
  ),
);
FeatureGrid.displayName = "FeatureGrid";

export interface FeatureCellProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** A lucide icon element or a StatusShape at the top of the cell. */
  icon?: React.ReactNode;
  /** A small mono label beside the icon: "01", "vSphere". */
  label?: React.ReactNode;
  title: React.ReactNode;
  /** The heading level of the title; h3 by default. */
  level?: 2 | 3 | 4;
}

/** One cell of a FeatureGrid: an optional icon and label, a title, and the copy as children. */
export const FeatureCell = React.forwardRef<HTMLDivElement, FeatureCellProps>(
  ({ icon, label, title, level = 3, className, children, ...props }, ref) => {
    const Heading = `h${level}` as "h2" | "h3" | "h4";
    return (
      <div ref={ref} role="listitem" className={cn("flex flex-col gap-3 bg-surface p-6", className)} {...props}>
        {(icon || label) && (
          <div className="flex items-center gap-2.5 text-ink [&_svg]:size-5 [&_svg]:shrink-0">
            {icon && (
              <span aria-hidden="true" className="flex">
                {icon}
              </span>
            )}
            {label && <span className="font-mono text-min text-muted">{label}</span>}
          </div>
        )}
        <Heading className="m-0 text-h3 text-ink">{title}</Heading>
        {children && <div className="text-body text-sub [&_p]:m-0">{children}</div>}
      </div>
    );
  },
);
FeatureCell.displayName = "FeatureCell";
