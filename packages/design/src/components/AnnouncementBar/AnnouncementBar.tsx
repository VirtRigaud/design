import * as React from "react";
import { cn } from "../../lib/cn.ts";

export interface AnnouncementBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** A mono tag at the start: a version. */
  tag?: React.ReactNode;
  /** The one sentence. */
  children: React.ReactNode;
  /** The link at the end: "Read the release notes". */
  action?: React.ReactNode;
}

/**
 * The strip above the site header for a release: the deep ground, dark in
 * both themes, with the code ink as text and the tag in the key colour. One
 * line that wraps and centres on a phone.
 */
export const AnnouncementBar = React.forwardRef<HTMLDivElement, AnnouncementBarProps>(
  ({ tag, action, className, children, ...props }, ref) => (
    <div
      ref={ref}
      role="region"
      aria-label="Announcement"
      className={cn(
        "flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-deep px-4 py-2 text-center text-label font-regular text-code-ink",
        className,
      )}
      {...props}
    >
      {tag && <span className="font-mono text-min text-code-key">{tag}</span>}
      <span>{children}</span>
      {action && (
        <span className="font-semibold [&_a]:rounded-sm [&_a]:text-code-ink [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-code-key">
          {action}
        </span>
      )}
    </div>
  ),
);
AnnouncementBar.displayName = "AnnouncementBar";
