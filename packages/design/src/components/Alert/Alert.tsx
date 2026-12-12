import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { toneBanner, type Tone } from "../../lib/tone.ts";
import { StatusShape } from "../StatusShape/StatusShape.tsx";

export interface AlertProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The state: its shape and colour. Warning and error also tint the ground. */
  tone?: Tone;
  /** A short lead in the label weight: what happened. */
  title?: React.ReactNode;
  /** Something to do about it: a Button or a link, shown under the text. */
  action?: React.ReactNode;
  /**
   * Announce the alert when it appears, for one the page adds in response to
   * something. Off by default, because a callout that is part of the page
   * would otherwise turn every page into a live region.
   */
  live?: boolean;
}

/**
 * A message about the state of the page: the tone's status shape beside a title
 * and a line of body text, on the inner well, or on the warning or danger
 * tint. The words carry the meaning; the colour never stands alone.
 */
export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ tone = "idle", title, action, live = false, className, children, ...props }, ref) => (
    <div
      ref={ref}
      role={live ? (tone === "error" ? "alert" : "status") : undefined}
      data-tone={tone}
      className={cn(
        "grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-base border px-4 py-3 text-label text-ink",
        toneBanner[tone],
        className,
      )}
      {...props}
    >
      <StatusShape tone={tone} className="row-span-2 mt-[5px]" />
      {title ? <div className="min-w-0 font-semibold [overflow-wrap:anywhere]">{title}</div> : null}
      {children ? (
        <div className={cn("min-w-0 font-regular text-sub [overflow-wrap:anywhere]", !title && "row-span-2")}>
          {children}
        </div>
      ) : null}
      {action ? <div className="col-start-2 mt-2 flex flex-wrap items-center gap-2">{action}</div> : null}
    </div>
  ),
);
Alert.displayName = "Alert";
