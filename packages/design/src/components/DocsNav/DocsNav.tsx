import * as React from "react";
import { cn } from "../../lib/cn.ts";

export interface DocsNavItem {
  label: React.ReactNode;
  href: string;
  /** The page the reader is on. */
  current?: boolean;
  /** Pages under this one, indented beneath it. */
  items?: DocsNavItem[];
}

export interface DocsNavGroup {
  title: React.ReactNode;
  items: DocsNavItem[];
}

export interface DocsNavProps extends React.HTMLAttributes<HTMLElement> {
  groups: DocsNavGroup[];
  /** Called with the href when a link is activated, for an app without full page loads. The default navigation is prevented. */
  onNavigate?: (href: string) => void;
  /** Accessible name of the navigation landmark. */
  label?: string;
}

const focus = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-line";

function Items({
  items,
  depth,
  onNavigate,
}: {
  items: DocsNavItem[];
  depth: number;
  onNavigate?: (href: string) => void;
}) {
  return (
    <ul className={cn("m-0 flex list-none flex-col gap-px p-0", depth > 0 && "ml-4 border-l border-line pl-2")}>
      {items.map((it) => (
        <li key={it.href}>
          <a
            href={it.href}
            aria-current={it.current ? "page" : undefined}
            onClick={
              onNavigate
                ? (e) => {
                    e.preventDefault();
                    onNavigate(it.href);
                  }
                : undefined
            }
            className={cn(
              "flex items-center gap-2 rounded-base px-2.5 py-1.5 text-label font-regular no-underline transition-colors duration-(--duration-fast) ease-out",
              it.current ? "bg-accent-soft font-semibold text-ink" : "text-sub hover:bg-raised hover:text-ink",
              focus,
            )}
          >
            {it.label}
          </a>
          {it.items && it.items.length > 0 && <Items items={it.items} depth={depth + 1} onNavigate={onNavigate} />}
        </li>
      ))}
    </ul>
  );
}

/**
 * The docs sidebar: groups with an overline title, a tree of pages with the
 * current one on the accent tint, children indented
 * under a hairline. Sits on the side surface with a hairline on its right.
 */
export const DocsNav = React.forwardRef<HTMLElement, DocsNavProps>(
  ({ groups, onNavigate, label = "Docs", className, ...props }, ref) => {
    const base = React.useId();
    return (
      <nav
        ref={ref}
        aria-label={label}
        className={cn("flex w-64 flex-none flex-col gap-6 border-r border-line bg-side px-3 py-6", className)}
        {...props}
      >
        {groups.map((g, gi) => {
          const id = `${base}-${gi}`;
          return (
            <div key={gi} role="group" aria-labelledby={id} className="flex flex-col gap-1">
              <span id={id} className="px-2.5 pb-1 font-mono text-overline uppercase text-muted">
                {g.title}
              </span>
              <Items items={g.items} depth={0} onNavigate={onNavigate} />
            </div>
          );
        })}
      </nav>
    );
  },
);
DocsNav.displayName = "DocsNav";
