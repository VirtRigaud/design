import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { logos } from "./logos.generated.ts";

/**
 * inline is for a header or a sidebar, 28 to 40px tall: the small icon beside a larger name.
 * icon-small has fewer, heavier shapes, for 32px and under.
 */
export type LogoLockup = "inline" | "icon" | "icon-small" | "horizontal" | "stacked";
/** auto follows the theme. Use reversed on the brand green or a photograph, white or black for one-colour print. */
export type LogoColor = "auto" | "light" | "dark" | "reversed" | "white" | "black";

export interface LogoProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children" | "color"> {
  lockup?: LogoLockup;
  color?: LogoColor;
  /** The accessible name. Pass "" when the logo sits beside the word VirtRigaud already. */
  title?: string;
}

function Art({
  lockup = "horizontal",
  color,
  title,
  className,
  ...props
}: LogoProps & { color: Exclude<LogoColor, "auto"> }) {
  const art = logos[`${lockup}/${color}`];
  const decorative = title === "";
  return (
    <svg
      viewBox={art.viewBox}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : (title ?? "VirtRigaud")}
      aria-hidden={decorative ? true : undefined}
      className={cn("h-8 w-auto", className)}
      dangerouslySetInnerHTML={{ __html: art.body }}
      {...props}
    />
  );
}

/**
 * The VirtRigaud logo, inlined from the generated SVGs. The mark is never
 * redrawn or recoloured; pick a lockup and a colourway. "auto" renders both
 * colour versions and lets the theme show one.
 */
export function Logo({ lockup = "horizontal", color = "auto", className, ...props }: LogoProps) {
  if (color !== "auto") return <Art lockup={lockup} color={color} className={className} {...props} />;
  return (
    <>
      <Art lockup={lockup} color="light" className={cn("vr-logo-light", className)} {...props} />
      <Art lockup={lockup} color="dark" className={cn("vr-logo-dark", className)} {...props} title="" />
    </>
  );
}
