import * as React from "react";
import { cn } from "../../lib/cn.ts";

export interface DescriptionItem {
  term: React.ReactNode;
  value: React.ReactNode;
  /** Set the value in the sans face, for words or a StatusBadge rather than an identifier. */
  mono?: boolean;
}

export interface DescriptionListProps extends React.HTMLAttributes<HTMLDListElement> {
  /** The pairs to list. Or pass DescriptionTerm and DescriptionDetails as children. */
  items?: DescriptionItem[];
}

/**
 * Key/value pairs for one resource's details: a VM's provider, class
 * ID, zone. Muted keys in the sans face, values in JetBrains Mono that wrap anywhere
 * so a long provider ID never overflows.
 */
export const DescriptionList = React.forwardRef<HTMLDListElement, DescriptionListProps>(
  ({ items, className, children, ...props }, ref) => (
    <dl
      ref={ref}
      className={cn("m-0 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 text-label", className)}
      {...props}
    >
      {items
        ? items.map((item, i) => (
            <React.Fragment key={i}>
              <DescriptionTerm>{item.term}</DescriptionTerm>
              <DescriptionDetails mono={item.mono}>{item.value}</DescriptionDetails>
            </React.Fragment>
          ))
        : children}
    </dl>
  ),
);
DescriptionList.displayName = "DescriptionList";

export const DescriptionTerm = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => <dt ref={ref} className={cn("font-regular text-muted", className)} {...props} />,
);
DescriptionTerm.displayName = "DescriptionTerm";

export interface DescriptionDetailsProps extends React.HTMLAttributes<HTMLElement> {
  /** JetBrains Mono, for identifiers and addresses. On by default. */
  mono?: boolean;
}

export const DescriptionDetails = React.forwardRef<HTMLElement, DescriptionDetailsProps>(
  ({ mono = true, className, ...props }, ref) => (
    <dd
      ref={ref}
      className={cn(
        "m-0 min-w-0 text-ink [overflow-wrap:anywhere]",
        mono ? "font-mono text-mono" : "font-regular",
        className,
      )}
      {...props}
    />
  ),
);
DescriptionDetails.displayName = "DescriptionDetails";
