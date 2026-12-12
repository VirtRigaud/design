import * as React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/cn.ts";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** A lucide icon in the muted ink. */
  icon?: LucideIcon;
  title: React.ReactNode;
  /** One sentence on what would fill the list, or why it is empty. */
  description?: React.ReactNode;
  /** The way out: usually one primary button. */
  action?: React.ReactNode;
}

/** What a list or a panel shows when it has nothing to show: an icon, a title, one sentence, one way out. */
export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ icon: Icon, title, description, action, className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-base border border-dashed border-line-strong bg-inner px-6 py-12 text-center",
        className,
      )}
      {...props}
    >
      {Icon ? <Icon className="mb-1 size-8 text-muted" strokeWidth={1.5} aria-hidden="true" /> : null}
      <p className="m-0 text-body-lg font-semibold text-ink">{title}</p>
      {description ? <p className="m-0 max-w-md text-body text-sub">{description}</p> : null}
      {action ? <div className="mt-3 flex flex-wrap items-center justify-center gap-3">{action}</div> : null}
    </div>
  ),
);
EmptyState.displayName = "EmptyState";
