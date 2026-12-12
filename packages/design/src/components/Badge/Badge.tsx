import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn.ts";
import { toneBg, toneOnBg, toneText, type Tone } from "../../lib/tone.ts";

// Both variants carry a 1px border so a filled and an outlined badge in the
// same row are the same height.
export const badgeVariants = cva(
  "inline-flex h-5 shrink-0 items-center whitespace-nowrap rounded-sm border px-2 font-mono text-min leading-none font-medium",
  {
    variants: {
      variant: {
        solid: "border-transparent",
        outline: "border-line-strong bg-transparent",
      },
    },
    defaultVariants: { variant: "solid" },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
  /** Fill (solid) or colour the text (outline) in a tone. Without one, a neutral raised tag. */
  tone?: Tone;
}

/**
 * A small mono tag for counts and short labels: a zone, a CPU count, an
 * architecture. Not for a state: that is a StatusBadge.
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(({ className, variant, tone, ...props }, ref) => {
  const outline = variant === "outline";
  const colour = outline
    ? tone
      ? toneText[tone]
      : "text-sub"
    : tone
      ? cn(toneBg[tone], toneOnBg[tone])
      : "bg-raised text-ink";
  return <span ref={ref} data-tone={tone} className={cn(badgeVariants({ variant }), colour, className)} {...props} />;
});
Badge.displayName = "Badge";
