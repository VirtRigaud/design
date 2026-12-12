import * as React from "react";
import { cn } from "../../lib/cn.ts";

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Classes for the scrolling frame around the table. */
  wrapperClassName?: string;
}

/**
 * A data table in the label step with tabular figures, inside a framed
 * surface that scrolls sideways when the columns do not fit. The frame is
 * focusable so a keyboard can scroll it too.
 */
export const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, wrapperClassName, ...props }, ref) => (
    <div
      tabIndex={0}
      className={cn(
        "overflow-x-auto rounded-base border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-line",
        wrapperClassName,
      )}
    >
      <table
        ref={ref}
        className={cn("w-full border-collapse text-label font-regular tabular-nums", className)}
        {...props}
      />
    </div>
  ),
);
Table.displayName = "Table";

export const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <thead ref={ref} className={className} {...props} />,
);
TableHeader.displayName = "TableHeader";

export const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <tbody ref={ref} className={className} {...props} />,
);
TableBody.displayName = "TableBody";

/** A row. Body rows take the hover tone; the header cells keep their own ground. */
export const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr
      ref={ref}
      className={cn(
        "transition-colors duration-(--duration-fast) ease-out hover:bg-hover data-[state=selected]:bg-accent-soft",
        className,
      )}
      {...props}
    />
  ),
);
TableRow.displayName = "TableRow";

/** A column heading: the overline in JetBrains Mono, uppercase, on the head tone. */
export const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, scope = "col", ...props }, ref) => (
    <th
      ref={ref}
      scope={scope}
      className={cn(
        "bg-head px-4 py-2 text-left font-mono text-overline whitespace-nowrap text-muted uppercase",
        className,
      )}
      {...props}
    />
  ),
);
TableHead.displayName = "TableHead";

export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  /** JetBrains Mono, for identifiers: VM names, providers, addresses. */
  mono?: boolean;
}

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, mono = false, ...props }, ref) => (
    <td
      ref={ref}
      className={cn(
        "border-t border-line px-4 py-3 whitespace-nowrap text-ink",
        mono && "font-mono text-mono",
        className,
      )}
      {...props}
    />
  ),
);
TableCell.displayName = "TableCell";
