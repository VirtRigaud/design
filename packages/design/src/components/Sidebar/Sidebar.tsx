import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../../lib/cn.ts";

export interface SidebarProps extends React.HTMLAttributes<HTMLElement> {
  /** The top of the sidebar: the logo and the product name. */
  header?: React.ReactNode;
  /** The bottom: the namespace, the version, a theme toggle. */
  footer?: React.ReactNode;
  /** Accessible name of the navigation landmark. */
  label?: string;
}

/**
 * The console's navigation column on the side surface, with a hairline on
 * its right: an optional header, the sections and items, an optional footer.
 * Full height of its container; the app decides when to show it.
 */
export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  ({ header, footer, label = "Console", className, children, ...props }, ref) => (
    <aside
      ref={ref}
      className={cn("flex h-full w-60 flex-none flex-col border-r border-line bg-side text-ink", className)}
      {...props}
    >
      {header && <div className="flex items-center gap-2 border-b border-line px-4 py-4">{header}</div>}
      <nav aria-label={label} className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-2 py-4">
        {children}
      </nav>
      {footer && (
        <div className="flex flex-col gap-2 border-t border-line px-4 py-3 text-label font-regular text-muted">
          {footer}
        </div>
      )}
    </aside>
  ),
);
Sidebar.displayName = "Sidebar";

export interface SidebarSectionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The group's name, set small and muted: "Inventory", "Clusters". Omit for an unlabelled group. */
  title?: React.ReactNode;
}

/** A group of items with an optional overline title. Put SidebarItems inside. */
export const SidebarSection = React.forwardRef<HTMLDivElement, SidebarSectionProps>(
  ({ title, className, children, ...props }, ref) => {
    const id = React.useId();
    return (
      <div ref={ref} className={cn("flex flex-col gap-1", className)} {...props}>
        {title && (
          <span id={id} className="px-3 pb-1 font-mono text-overline uppercase text-muted">
            {title}
          </span>
        )}
        <ul aria-labelledby={title ? id : undefined} className="m-0 flex list-none flex-col gap-px p-0">
          {children}
        </ul>
      </div>
    );
  },
);
SidebarSection.displayName = "SidebarSection";

export interface SidebarItemProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** The page the user is on: the surface tone with the accent line on its left. */
  active?: boolean;
  /** A lucide icon element, 16px: `<Server />`. */
  icon?: React.ReactNode;
  /** A count at the end: VMs in the view, migrations failing. */
  count?: React.ReactNode;
  /** Render the child (a router Link) with the item's styles instead of an <a>. */
  asChild?: boolean;
}

/** One navigation entry in a SidebarSection: icon, label and an optional count. */
export const SidebarItem = React.forwardRef<HTMLAnchorElement, SidebarItemProps>(
  ({ active = false, icon, count, asChild = false, className, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "a";
    const classes = cn(
      "flex min-h-9 items-center gap-2.5 rounded-base border-l-2 py-1.5 pr-2.5 pl-2.5 text-label no-underline transition-colors duration-(--duration-fast) ease-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-line [&_svg]:size-4 [&_svg]:shrink-0",
      active
        ? "border-accent-line bg-surface font-semibold text-ink [&_svg]:text-ink"
        : "border-transparent font-medium text-sub hover:bg-hover hover:text-ink [&_svg]:text-muted",
      className,
    );
    return (
      <li>
        {asChild ? (
          <Comp ref={ref} className={classes} aria-current={active ? "page" : undefined} {...props}>
            {children}
          </Comp>
        ) : (
          <a ref={ref} className={classes} aria-current={active ? "page" : undefined} {...props}>
            {icon && (
              <span aria-hidden="true" className="flex">
                {icon}
              </span>
            )}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {count != null && <span className="font-mono text-min text-muted">{count}</span>}
          </a>
        )}
      </li>
    );
  },
);
SidebarItem.displayName = "SidebarItem";
