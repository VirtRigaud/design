import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { Label } from "../Label/Label.tsx";

export interface FieldControlProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  /** The native attribute, so browser validation applies. */
  required?: boolean;
}

export interface FieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** The control's id. The hint and error ids derive from it. */
  id: string;
  label: React.ReactNode;
  /** A line under the control on what to enter, in the muted ink. */
  hint?: React.ReactNode;
  /** What is wrong and how to fix it. Marks the control invalid. */
  error?: React.ReactNode;
  required?: boolean;
  /**
   * The control: an element (Input, SelectTrigger) that receives id,
   * aria-describedby and aria-invalid, or a render function that gets them.
   */
  children: React.ReactElement<FieldControlProps> | ((control: FieldControlProps) => React.ReactNode);
}

/**
 * A labelled form control with optional hint and error text. It wires the
 * ids: the label names the control, the hint and the error describe it, and
 * an error marks it invalid.
 */
export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ id, label, hint, error, required, className, children, ...props }, ref) => {
    const hintId = hint ? `${id}-hint` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const control: FieldControlProps = {
      id,
      "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
      "aria-invalid": error ? true : undefined,
      required: required || undefined,
    };
    return (
      <div ref={ref} className={cn("grid gap-1", className)} {...props}>
        <Label htmlFor={id}>
          {label}
          {required ? (
            <span className="ml-0.5 text-danger" aria-hidden="true">
              *
            </span>
          ) : null}
        </Label>
        {typeof children === "function" ? children(control) : React.cloneElement(children, control)}
        {hint ? (
          <p id={hintId} className="m-0 text-min text-muted">
            {hint}
          </p>
        ) : null}
        {error ? (
          <p id={errorId} className="m-0 text-min text-danger">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);
Field.displayName = "Field";
