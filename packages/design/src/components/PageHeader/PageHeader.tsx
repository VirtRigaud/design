import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/cn.ts";

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: React.ReactNode;
  /** The title in the mono face: a VM name, a provider name. */
  mono?: boolean;
  /** One line under the title in the sub ink. */
  description?: React.ReactNode;
  /** The breadcrumb trail above the title: a `<Breadcrumbs>` or the app's own. */
  breadcrumbs?: React.ReactNode;
  /** A status beside the title: a StatusBadge. */
  status?: React.ReactNode;
  /** The page's actions, secondary first and the primary last. */
  actions?: React.ReactNode;
}

/**
 * The top of a console page: breadcrumbs, the h1 with an optional status
 * beside it, a description, and the actions at the end of the row, which
 * wrap under the title on a narrow screen.
 */
export const PageHeader = React.forwardRef<HTMLElement, PageHeaderProps>(
  ({ title, mono = false, description, breadcrumbs, status, actions, className, children, ...props }, ref) => (
    <header ref={ref} className={cn("flex flex-col gap-2 pb-6", className)} {...props}>
      {breadcrumbs}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className={cn("m-0 min-w-0 break-words text-ink", mono ? "font-mono text-h3 font-medium" : "text-h2")}>
              {title}
            </h1>
            {status}
          </div>
          {description && <p className="m-0 text-body text-sub">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children}
    </header>
  ),
);
PageHeader.displayName = "PageHeader";

export interface BreadcrumbItem {
  label: React.ReactNode;
  /** Where the crumb goes. The last crumb is the current page and takes none. */
  href?: string;
  /** The app's own link element (a router Link) in place of the anchor; the label is ignored. */
  element?: React.ReactElement;
}

export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
}

const crumbLink =
  "truncate rounded-sm text-link no-underline hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-line";

/** A breadcrumb trail for PageHeader: links separated by slashes, the last item the current page. */
export const Breadcrumbs = React.forwardRef<HTMLElement, BreadcrumbsProps>(({ items, className, ...props }, ref) => (
  <nav ref={ref} aria-label="Breadcrumb" className={className} {...props}>
    <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-label font-medium text-muted">
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <li key={i} className="flex min-w-0 items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.element ? (
              <Slot className={crumbLink}>{item.element}</Slot>
            ) : item.href && !last ? (
              <a href={item.href} className={crumbLink}>
                {item.label}
              </a>
            ) : (
              <span className="truncate text-sub" aria-current={last ? "page" : undefined}>
                {item.label}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
));
Breadcrumbs.displayName = "Breadcrumbs";
