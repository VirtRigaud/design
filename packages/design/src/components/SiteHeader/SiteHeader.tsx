import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { Logo } from "../Logo/Logo.tsx";

export interface SiteLink {
  label: React.ReactNode;
  href: string;
  /** The page the visitor is on: underlined in the accent line. */
  current?: boolean;
}

export interface SiteHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Replaces the default logo, linked to `homeHref`. Pass the app's own linked logo here. */
  logo?: React.ReactNode;
  /** Where the default logo links. */
  homeHref?: string;
  /** The primary navigation: Docs, Guides, Releases. */
  links?: SiteLink[];
  /** The repository; shows a GitHub link with the GitHub mark. */
  githubHref?: string;
  /** The theme toggle, passed in by the app. */
  themeToggle?: React.ReactNode;
  /** Controls at the very end: a Get started button. */
  actions?: React.ReactNode;
  /** A hairline under the header. */
  bordered?: boolean;
  /** Accessible name of the navigation landmark. */
  navLabel?: string;
}

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-line";

// The GitHub mark (Octicons mark-github, MIT). lucide-react no longer ships brand icons.
function GitHubMark() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 16 16" className="size-4 fill-current">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/**
 * The header of the VirtRigaud site and docs: the logo, the primary links, a
 * GitHub link, the theme toggle and any actions, on one row that wraps on a
 * narrow screen. Links take `href`; an app with a router passes its own
 * linked logo through `logo` and its own controls through `actions`.
 */
export const SiteHeader = React.forwardRef<HTMLElement, SiteHeaderProps>(
  (
    {
      logo,
      homeHref = "/",
      links = [],
      githubHref,
      themeToggle,
      actions,
      bordered = false,
      navLabel = "Primary",
      className,
      ...props
    },
    ref,
  ) => (
    <header ref={ref} className={cn("w-full bg-bg", bordered && "border-b border-line", className)} {...props}>
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-8">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
          <div className="flex shrink-0 items-center">
            {logo ?? (
              <a href={homeHref} className={cn("flex rounded-sm", focus)}>
                <Logo lockup="inline" className="h-8" />
              </a>
            )}
          </div>
          {links.length > 0 && (
            <nav aria-label={navLabel}>
              <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-body font-semibold">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      aria-current={l.current ? "page" : undefined}
                      className={cn(
                        "inline-block rounded-sm border-b-2 py-1 text-ink no-underline transition-colors duration-(--duration-fast) ease-out hover:text-link",
                        l.current ? "border-accent-line" : "border-transparent",
                        focus,
                      )}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
        {(githubHref || themeToggle || actions) && (
          <div className="flex flex-wrap items-center gap-2">
            {githubHref && (
              <a
                href={githubHref}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-base px-2.5 text-label font-semibold text-ink no-underline hover:bg-raised",
                  focus,
                )}
              >
                <GitHubMark />
                GitHub
              </a>
            )}
            {themeToggle}
            {actions}
          </div>
        )}
      </div>
    </header>
  ),
);
SiteHeader.displayName = "SiteHeader";
