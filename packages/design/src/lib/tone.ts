import type { Tone } from "../tokens/index.ts";

export type { Tone };

// The phases the VirtRigaud API reports, lowercased. VirtualMachine: Pending,
// Provisioning, Running, Stopped, Reconfiguring, Deleting, Failed. VMMigration:
// Pending to Validating-Target, then Ready or Failed. VMSnapshot, VMClone and
// VMImage add the phases listed under them. On, Off and Suspended are power
// states; Healthy is a Provider condition.
const phaseTones: Record<string, Tone> = {
  running: "ready",
  ready: "ready",
  healthy: "ready",
  completed: "ready",
  on: "ready",

  pending: "progress",
  provisioning: "progress",
  reconfiguring: "progress",
  deleting: "progress",
  // VMMigration
  validating: "progress",
  snapshotting: "progress",
  exporting: "progress",
  transferring: "progress",
  converting: "progress",
  importing: "progress",
  creating: "progress",
  validatingtarget: "progress",
  // VMSnapshot, VMClone, VMImage
  reverting: "progress",
  cloning: "progress",
  customizing: "progress",
  poweringon: "progress",
  downloading: "progress",
  preparing: "progress",

  stopped: "idle",
  off: "idle",
  suspended: "idle",
  paused: "idle",
  expired: "idle",

  degraded: "warning",
  warning: "warning",

  failed: "error",
  error: "error",
  unhealthy: "error",

  unknown: "unknown",
};

/** Maps a phase, power state or health word, as the API writes it, to its tone; anything else is unknown. */
export function phaseTone(phase: string | null | undefined): Tone {
  return phaseTones[(phase ?? "").replace(/[\s_-]/g, "").toLowerCase()] ?? "unknown";
}

/** Whether a tone means work is under way: the one state whose shape pulses. */
export function isBusy(tone: Tone): boolean {
  return tone === "progress";
}

// Written out in full so Tailwind finds every class in the source.

/** Solid tone background, the same in both themes: badges, bars, meters. */
export const toneBg: Record<Tone, string> = {
  ready: "bg-status-ready",
  progress: "bg-status-progress",
  accent: "bg-accent",
  idle: "bg-status-idle",
  warning: "bg-status-warning",
  error: "bg-status-error",
  unknown: "bg-status-unknown",
};

/** The ink that sits on a tone's fill. */
export const toneOnBg: Record<Tone, string> = {
  ready: "text-status-ink",
  progress: "text-status-ink",
  accent: "text-on-accent",
  idle: "text-status-ink-dark",
  warning: "text-status-ink-dark",
  error: "text-status-ink",
  unknown: "text-status-ink-dark",
};

/** Tone text on a surface, for the few words and numbers that carry a status themselves. */
export const toneText: Record<Tone, string> = {
  ready: "text-ok",
  progress: "text-info",
  accent: "text-link",
  idle: "text-sub",
  warning: "text-warn",
  error: "text-danger",
  unknown: "text-muted",
};

/** SVG fill for a status shape on a surface; it follows the theme, so it stays clear on a dark ground. */
export const toneShape: Record<Tone, string> = {
  ready: "fill-ok",
  progress: "fill-info",
  accent: "fill-accent",
  idle: "fill-idle",
  warning: "fill-warn",
  error: "fill-danger",
  unknown: "fill-idle",
};

/** The same colours as a background, for a thin bar or an underline on a surface. */
export const toneLine: Record<Tone, string> = {
  ready: "bg-ok",
  progress: "bg-info",
  accent: "bg-accent",
  idle: "bg-idle",
  warning: "bg-warn",
  error: "bg-danger",
  unknown: "bg-idle",
};

/** A banner's ground: warning and error take their own tint, the rest sit on the inner well. */
export const toneBanner: Record<Tone, string> = {
  ready: "bg-inner border-line",
  progress: "bg-inner border-line",
  accent: "bg-inner border-line",
  idle: "bg-inner border-line",
  warning: "bg-warn-bg border-transparent",
  error: "bg-danger-bg border-transparent",
  unknown: "bg-inner border-line",
};
