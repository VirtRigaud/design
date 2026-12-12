import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import { Info } from "lucide-react";
import { cn } from "../../lib/cn.ts";

export interface InfoTooltipProps extends Omit<
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>,
  "children" | "content"
> {
  /** The help text: a sentence or two, no links or buttons (a tooltip cannot hold focus). */
  children: React.ReactNode;
  /** The button's accessible name. Name what it explains: "About failure domains". */
  label?: string;
  /** Start open, for documentation and screenshots. */
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Milliseconds the pointer rests on the button before the tooltip shows. */
  delayDuration?: number;
}

/**
 * A small info button beside a label that shows a line of help on hover and
 * on keyboard focus, and hides on Escape. The text is plain: anything with a
 * link belongs in the page or in a Field hint.
 */
export const InfoTooltip = React.forwardRef<React.ComponentRef<typeof TooltipPrimitive.Content>, InfoTooltipProps>(
  (
    {
      children,
      label = "More information",
      defaultOpen,
      open,
      onOpenChange,
      delayDuration = 200,
      side = "top",
      sideOffset = 6,
      className,
      ...props
    },
    ref,
  ) => (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root defaultOpen={defaultOpen} open={open} onOpenChange={onOpenChange}>
        <TooltipPrimitive.Trigger asChild>
          <button
            type="button"
            aria-label={label}
            className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm align-middle text-muted transition-colors duration-(--duration-fast) ease-out hover:text-ink focus-visible:text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent-line"
          >
            <Info className="size-4" aria-hidden="true" />
          </button>
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            ref={ref}
            side={side}
            sideOffset={sideOffset}
            collisionPadding={16}
            className={cn(
              "z-50 max-w-xs rounded-base border border-line bg-raised px-3 py-2 text-label font-regular text-ink [&_code]:font-mono [&_code]:text-mono",
              className,
            )}
            {...props}
          >
            {children}
            <TooltipPrimitive.Arrow className="fill-raised" width={10} height={5} />
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  ),
);
InfoTooltip.displayName = "InfoTooltip";
