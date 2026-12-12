import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn.ts";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-base border border-transparent text-label font-semibold transition-colors duration-(--duration-fast) ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-line disabled:cursor-not-allowed disabled:opacity-45 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-press",
        secondary: "border-line-strong bg-surface text-ink hover:border-ink hover:bg-hover",
        ghost: "bg-transparent text-ink hover:bg-raised",
        danger: "bg-status-error text-status-ink hover:bg-danger hover:text-surface",
      },
      size: {
        sm: "h-7 px-3",
        md: "h-9 px-4",
        lg: "h-11 px-6 text-body",
        icon: "size-9 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  /** Render the child element (a link, a router Link) with the button's styles instead of a <button>. */
  asChild?: boolean;
}

/**
 * A button starts an action on a VM, a migration or a provider. One primary per
 * view; labels say what happens, verb first ("Create VM").
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...(asChild ? {} : { type: type ?? "button" })}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
