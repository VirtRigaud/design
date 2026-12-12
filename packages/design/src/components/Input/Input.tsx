import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn.ts";

/** The control frame Input and SelectTrigger share, as .vr-input draws it. */
export const inputClasses =
  "h-9 w-full rounded-base border border-line-strong bg-surface px-3 text-body text-ink transition-colors duration-(--duration-fast) ease-out placeholder:text-muted hover:border-ink focus-visible:border-accent-line focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-accent-line aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-line-strong";

export const inputVariants = cva(inputClasses, {
  variants: {
    variant: {
      default: "",
      /** JetBrains Mono at the mono step, for an identifier: an endpoint, an IP address, a digest. */
      mono: "font-mono text-mono",
    },
  },
  defaultVariants: { variant: "default" },
});

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>, VariantProps<typeof inputVariants> {}

/** A single-line text control. Wrap it in Field for a label, a hint and an error. */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, type = "text", ...props }, ref) => (
    <input ref={ref} type={type} className={cn(inputVariants({ variant }), className)} {...props} />
  ),
);
Input.displayName = "Input";
