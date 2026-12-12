import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "../../lib/cn.ts";

export type LabelProps = React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>;

/** A form label in the label step. Clicking it focuses its control; it dims beside a disabled peer. */
export const Label = React.forwardRef<React.ComponentRef<typeof LabelPrimitive.Root>, LabelProps>(
  ({ className, ...props }, ref) => (
    <LabelPrimitive.Root
      ref={ref}
      className={cn("text-label text-ink peer-disabled:cursor-not-allowed peer-disabled:opacity-45", className)}
      {...props}
    />
  ),
);
Label.displayName = "Label";
