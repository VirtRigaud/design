// The VirtRigaud design tokens as data, for charts, canvases and config files.
//
// tokens.json at the package root is the single source of truth: scripts/build.cjs
// writes tokens.css, tailwind.css and resolved.json from it, and this module is a
// typed view of resolved.json, so a value here is always the value the stylesheets carry.
import data from "./resolved.json" with { type: "json" };

export const tokens = data;
export default tokens;

/** The colours of the mark (the Forêt palette). They do not change with the theme. */
export const brand = data.color.brand;
export type BrandColor = keyof typeof brand;

/** The neutral ramp: greys with a little of the forest in them. The themes take their neutrals from it. */
export const lichen = data.color.lichen;

/** State fills for badges, bars and buttons, and the inks that sit on them. The same in both themes. */
export const status = data.color.status;

/** The semantic colours: one value per theme (bg, surface, ink, line, accent, ...). */
export const themes = data.themes;
export const themeLight = data.themes.light;
export const themeDark = data.themes.dark;
export type ThemeToken = keyof typeof data.themes.light;
export const themeTokens = Object.keys(data.themes.light) as ThemeToken[];
export type ThemeName = keyof typeof data.themes;

export const font = data.font;
export const fonts = { sans: data.font.family.sans, mono: data.font.family.mono } as const;
export type TypeStep = keyof typeof data.font.size;

/** The spacing scale in px: 4, 8, 12, 16, 24, 32, 48, 64, 96. Tailwind's step is 4px, so p-4 is 16px. */
export const space = data.space;
export const radius = data.radius;
export const layout = data.layout;
export const motion = data.motion;
export const rules = data.rules;

/** Responsive breakpoints in px (min-width): Tailwind's, which the components use through sm:, md:, lg:. */
export const breakpoints = { sm: 640, md: 768, lg: 1024, xl: 1280, "2xl": 1536 } as const;

/**
 * The tones every status, badge and alert understands. All but one are states,
 * named for what a resource is doing rather than for a mood. `accent` is not a
 * state: it marks the current item or an emphasis.
 */
export const tones = ["ready", "progress", "idle", "warning", "error", "unknown", "accent"] as const;
export type Tone = (typeof tones)[number];

/**
 * What each tone paints with: the fill and the ink on that fill (the same in
 * both themes), the colour of its shape on a surface, and the ink for text
 * that carries the tone itself.
 */
export const toneTokens: Record<Tone, { fill: string; onFill: string; shape: string; text: string }> = {
  ready: { fill: "status-ready", onFill: "status-ink", shape: "ok", text: "ok" },
  progress: { fill: "status-progress", onFill: "status-ink", shape: "info", text: "info" },
  idle: { fill: "status-idle", onFill: "status-ink-dark", shape: "idle", text: "sub" },
  warning: { fill: "status-warning", onFill: "status-ink-dark", shape: "warn", text: "warn" },
  error: { fill: "status-error", onFill: "status-ink", shape: "danger", text: "danger" },
  unknown: { fill: "status-unknown", onFill: "status-ink-dark", shape: "idle", text: "muted" },
  accent: { fill: "accent", onFill: "on-accent", shape: "accent", text: "link" },
};
