import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { toneShape, type Tone } from "../../lib/tone.ts";

export interface StatusShapeProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  /** The state: it picks both the colour and the shape. */
  tone?: Tone;
  /** Width and height in px. */
  size?: number;
  /** Fade in and out, for work under way. Stops under reduced motion. */
  pulse?: boolean;
}

// One shape per state, so a column of statuses reads without colour.
const shapes: Record<Tone, React.ReactNode> = {
  ready: <circle cx="6" cy="6" r="5" />,
  progress: (
    <>
      <path d="M6 1a5 5 0 0 1 0 10Z" />
      <path d="M6 0a6 6 0 1 1 0 12A6 6 0 0 1 6 0Zm0 1.75a4.25 4.25 0 1 0 0 8.5 4.25 4.25 0 0 0 0-8.5Z" />
    </>
  ),
  idle: <path d="M6 1a5 5 0 1 1 0 10A5 5 0 0 1 6 1Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />,
  error: <path d="M6 0l6 6-6 6-6-6Z" />,
  warning: <path d="M6 .75 12 11.25H0Z" />,
  unknown: <path d="M0 4.75h3v2.5H0Zm4.5 0h3v2.5h-3Zm4.5 0h3v2.5H9Z" />,
  accent: <path d="M6 0l5.2 3v6L6 12 .8 9V3Z" />,
};

/**
 * The status glyph. Each state has its own shape as well as its own colour: a
 * filled disc for running, a half disc for work under way, a ring for stopped,
 * a diamond for failed, a triangle for a warning and three dashes for unknown.
 * The hexagon of the mark is the accent and is not a state. It never stands
 * alone, always beside the words it marks, so it is hidden from assistive
 * technology.
 */
export function StatusShape({ tone = "unknown", size = 10, pulse = false, className, ...props }: StatusShapeProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 12 12"
      data-shape={tone}
      className={cn("shrink-0", toneShape[tone], pulse && "animate-pulse-status", className)}
      {...props}
    >
      {shapes[tone]}
    </svg>
  );
}
