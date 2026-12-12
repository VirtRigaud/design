// Every duration token is its value times --duration-scale, so one property on
// <html> retimes the whole system: the Storybook's Motion toolbar uses it to
// watch an animation slowly, and 0 stops everything. prefers-reduced-motion
// still wins, because tokens.css sets the durations to 0ms under it.

export const MOTION_SCALE_PROPERTY = "--duration-scale";

/** Sets --duration-scale on the root; 1 is the default speed and 0 stops motion. */
export function setMotionScale(
  scale: number,
  root: HTMLElement | undefined = typeof document === "undefined" ? undefined : document.documentElement,
): void {
  if (!root) return;
  if (!Number.isFinite(scale) || scale < 0) return;
  if (scale === 1) root.style.removeProperty(MOTION_SCALE_PROPERTY);
  else root.style.setProperty(MOTION_SCALE_PROPERTY, String(scale));
}

/** Whether the viewer asked for reduced motion. False where there is no window. */
export function prefersReducedMotion(): boolean {
  try {
    return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}
