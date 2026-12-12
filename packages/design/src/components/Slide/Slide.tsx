import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { Logo } from "../Logo/Logo.tsx";
import { StrataField } from "../Strata/Strata.tsx";

export const SLIDE_WIDTH = 1920;
export const SLIDE_HEIGHT = 1080;

export interface SlideProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** The small uppercase line above the title: the talk's section. */
  overline?: React.ReactNode;
  title?: React.ReactNode;
  /** Text in the footer beside the mark: the talk and the event. Omit for no footer. */
  footer?: React.ReactNode;
  /** The slide number, at the end of the footer. */
  number?: number;
  /** Slides force a theme so a deck looks the same on every screen. */
  theme?: "light" | "dark";
  /** A strata field at the right edge, for a title or section slide. */
  strata?: boolean;
  /** Speaker notes, kept with the slide and exposed to assistive technology only. */
  notes?: string;
}

/**
 * A talk slide laid out at 1920×1080 and scaled to the width of its
 * container, so a story shows the whole slide and a projector shows it at
 * full size: overline and title, the body as children, and a footer with the
 * mark. Type on a slide is never under 24px.
 */
export const Slide = React.forwardRef<HTMLDivElement, SlideProps>(
  (
    { overline, title, footer, number, theme = "light", strata = false, notes, className, style, children, ...props },
    ref,
  ) => {
    const outer = React.useRef<HTMLDivElement | null>(null);
    const inner = React.useRef<HTMLDivElement | null>(null);
    const setOuter = React.useCallback(
      (el: HTMLDivElement | null) => {
        outer.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      },
      [ref],
    );

    // The scale is written straight to the style, not kept in state: it changes
    // on every resize and nothing else in the slide depends on it.
    React.useLayoutEffect(() => {
      const el = outer.current;
      const body = inner.current;
      if (!el || !body || typeof ResizeObserver === "undefined") return;
      const update = () => {
        body.style.transform = `scale(${el.clientWidth / SLIDE_WIDTH})`;
      };
      update();
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    return (
      <div
        ref={setOuter}
        data-theme={theme}
        className={cn("relative w-full overflow-hidden rounded-base bg-bg text-ink", className)}
        style={{ aspectRatio: `${SLIDE_WIDTH} / ${SLIDE_HEIGHT}`, ...style }}
        {...props}
      >
        <div
          ref={inner}
          className="absolute top-0 left-0 flex origin-top-left flex-col bg-bg px-[120px] pt-[112px] pb-[72px] font-sans"
          style={{ width: SLIDE_WIDTH, height: SLIDE_HEIGHT }}
        >
          {strata && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-[48%]">
              <StrataField fade="right" seed={5} size={200} density={0.72} width={920} height={1080} />
            </div>
          )}
          <div className="relative flex min-h-0 flex-1 flex-col gap-10">
            {(overline || title) && (
              <div className="flex max-w-[1200px] flex-col gap-6">
                {overline && (
                  <span className="text-[28px] font-medium tracking-[0.08em] text-muted uppercase">{overline}</span>
                )}
                {title && (
                  <h2 className="m-0 text-[96px] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
                    {title}
                  </h2>
                )}
              </div>
            )}
            {children && (
              <div className="flex min-h-0 flex-1 flex-col gap-8 text-[36px] leading-[1.45] text-sub">{children}</div>
            )}
          </div>
          {(footer || number != null) && (
            <div className="relative mt-10 flex items-center gap-6 text-[24px] text-muted">
              <Logo lockup="icon" color={theme} title="" className="h-12" />
              <span className="min-w-0 flex-1 truncate">{footer}</span>
              {number != null && <span className="font-mono tabular-nums">{String(number).padStart(2, "0")}</span>}
            </div>
          )}
        </div>
        {notes && <p className="sr-only">{notes}</p>}
      </div>
    );
  },
);
Slide.displayName = "Slide";
