import * as React from "react";
import { cn } from "../../lib/cn.ts";
import { toneShape } from "../../lib/tone.ts";
import { GAP, HALF_W, RISE, THICK, facet, roof, seeded } from "./geometry.ts";

/**
 * The slab colours. "theme" is the mark's own colourway for the ground it
 * sits on: a gold roof, then green and grey slabs; "quiet" draws the stack in
 * neutrals, for an empty state or a loader inside a busy view.
 */
export type StrataPalette = "theme" | "quiet";

type Faces = readonly [lit: string, shade: string];

const palettes: Record<StrataPalette, { roof: string; slabs: readonly Faces[] }> = {
  theme: {
    roof: "fill-signal",
    slabs: [
      ["fill-accent", "fill-sub"],
      ["fill-sub", "fill-ink"],
    ],
  },
  quiet: {
    roof: "fill-line-strong",
    slabs: [
      ["fill-muted", "fill-line-strong"],
      ["fill-line-strong", "fill-line"],
    ],
  },
};

// --layer-delay staggers .layer-drop and .layer-cycle. It is a multiple of a
// duration token, so the Motion toolbar and reduced motion retime it too.
function delay(step: number): React.CSSProperties {
  return { "--layer-delay": `calc(var(--duration-slow) * ${step})` } as React.CSSProperties;
}

export interface StrataProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  /** Layers in the stack, the roof included; the mark has three. */
  count?: number;
  palette?: StrataPalette;
  /**
   * "drop" lays the slabs once, bottom first; "cycle" loops as a loader and
   * makes the stack a status with `label` as its name. Under reduced motion
   * the stack is shown at rest.
   */
  motion?: "none" | "drop" | "cycle";
  /** Width in px; the height follows the layers. */
  size?: number;
  /** The loader's accessible name ("Provisioning web-01"); "Loading" by default. */
  label?: string;
  /** Hide a cycling stack from assistive technology, when its container is already aria-busy. */
  decorative?: boolean;
}

/**
 * The stack of slabs from the mark: a roof and the two faces of every slab
 * beneath it. Static, laid once, or looping as a loader.
 */
export const Strata = React.forwardRef<SVGSVGElement, StrataProps>(
  (
    { count = 3, palette = "theme", motion = "none", size = 48, label, decorative = false, className, ...props },
    ref,
  ) => {
    const n = Math.max(1, Math.floor(count));
    const step = GAP + THICK;
    const height = 2 * RISE + (n - 1) * step;
    const { roof: roofFill, slabs } = palettes[palette];
    const status = motion === "cycle" && !decorative;
    const layers: React.ReactNode[] = [];
    // Painted bottom first, so a slab dropping in passes in front of the one it lands on.
    for (let i = n - 1; i >= 0; i--) {
      const fromBottom = n - 1 - i;
      // The second lower face of a slab: below the roof by one gap, then one step per slab.
      const y = RISE + GAP + (i - 1) * step;
      const [lit, shade] = slabs[(i - 1) % slabs.length] ?? slabs[0];
      layers.push(
        <g
          key={i}
          data-layer={i}
          className={cn(motion === "drop" && "layer-drop", motion === "cycle" && "layer-cycle")}
          style={motion === "none" ? undefined : delay(fromBottom * (motion === "cycle" ? 0.6 : 0.5))}
        >
          {i === 0 ? (
            <polygon points={roof(HALF_W, RISE)} className={roofFill} />
          ) : (
            <>
              <polygon points={facet(0, y, HALF_W, RISE, THICK, true)} className={lit} />
              <polygon points={facet(HALF_W, y, HALF_W, RISE, THICK, false)} className={shade} />
            </>
          )}
        </g>,
      );
    }
    return (
      <svg
        ref={ref}
        viewBox={`0 0 ${HALF_W * 2} ${height.toFixed(2)}`}
        width={size}
        height={Math.round((size * height) / (HALF_W * 2))}
        role={status ? "status" : undefined}
        aria-label={status ? (label ?? "Loading") : undefined}
        aria-hidden={status ? undefined : true}
        focusable="false"
        className={cn("shrink-0 overflow-visible", className)}
        {...props}
      >
        {layers}
      </svg>
    );
  },
);
Strata.displayName = "Strata";

export type StrataFade = "left" | "right" | "top" | "bottom" | "none";

export interface StrataFieldProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  /** The edge the layers grow from; they break off toward the opposite one. */
  fade?: StrataFade;
  /** Same seed, same field, on the server and in the browser. */
  seed?: number;
  /** The run of one facet in viewBox units: 80 reads as texture, 160 as shapes. */
  size?: number;
  /** The viewBox; the SVG fills its box and crops (slice). */
  width?: number;
  height?: number;
  /** 0 to 1: how far the layers reach from their edge. */
  density?: number;
  /** Colour one layer in the accent and one in birch gold. Off, the field is neutral. */
  tint?: boolean;
}

/** How near (1) or far (0) a point is from the edge the layers grow from. */
function weight(fade: StrataFade, u: number, v: number): number {
  switch (fade) {
    case "right":
      return u;
    case "left":
      return 1 - u;
    case "top":
      return 1 - v;
    case "bottom":
      return v;
    default:
      return 1;
  }
}

// Lit and shaded face of each layer. Neighbours always differ, so every layer reads.
const shades: readonly Faces[] = [
  ["fill-raised", "fill-line"],
  ["fill-inner", "fill-raised"],
  ["fill-line", "fill-raised"],
];
const accentLayer: Faces = ["fill-accent", "fill-accent-hover"];
const signalLayer: Faces = ["fill-signal", "fill-signal"];

/**
 * A cut through layered rock for the background of a hero or a section: the
 * folded slabs of the mark, stacked to the edge they grow from and broken off
 * at different lengths toward the copy. Decorative; it never carries meaning
 * and never sits behind text.
 */
export const StrataField = React.forwardRef<SVGSVGElement, StrataFieldProps>(
  (
    {
      fade = "right",
      seed = 7,
      size = 128,
      width = 1200,
      height = 640,
      density = 0.75,
      tint = true,
      preserveAspectRatio = "xMidYMid slice",
      className,
      ...props
    },
    ref,
  ) => {
    const layers = React.useMemo(() => {
      const rand = seeded(seed);
      const rise = (RISE / HALF_W) * size;
      const cols = Math.ceil(width / size) + 1;
      const out: {
        key: number;
        tone: "accent" | "signal" | undefined;
        faces: Faces;
        facets: { points: string; lit: boolean }[];
      }[] = [];
      const thicknesses = [0.34, 0.14, 0.26, 0.1, 0.42, 0.18];
      // The accent layer sits just above the middle: an average layer is about a quarter of a facet deep.
      const accentRow = tint ? Math.max(2, Math.round((height * 0.4) / (size * 0.26))) : -2;
      let y = -rise - size * 0.4;
      let row = 0;
      const rows: { y: number; thick: number; reach: number; jitter: number }[] = [];
      while (y < height) {
        const thick =
          size *
          (row === accentRow
            ? 0.4
            : row === accentRow + 1
              ? 0.09
              : thicknesses[(row + (seed % thicknesses.length)) % thicknesses.length]);
        // Two draws per layer whatever happens, so one layer never shifts the next.
        rows.push({ y, thick, reach: rand(), jitter: rand() });
        y += thick + 2;
        row++;
      }
      rows.forEach((r, i) => {
        const tone = i === accentRow ? "accent" : i === accentRow + 1 ? "signal" : undefined;
        // The two coloured layers break off together.
        const reach = tone ? 0.6 : r.reach;
        const limit = 1 - density * (0.45 + 0.55 * reach);
        const facets: { points: string; lit: boolean }[] = [];
        for (let c = 0; c < cols; c++) {
          const u = (c + 0.5) / (cols - 1);
          const v = Math.min(1, Math.max(0, (r.y + rise) / height));
          const across = fade === "top" || fade === "bottom";
          // Along a horizontal edge whole layers thin out, and break where the jitter says so.
          const broken =
            across && ((c * 7 + Math.floor(r.jitter * 11)) % 11) / 11 > weight(fade, u, v) + density * 0.35;
          if (across ? broken : weight(fade, u, v) < limit) continue;
          const lit = c % 2 === 0;
          facets.push({ points: facet(c * size, r.y, size + 0.4, rise, r.thick, lit), lit });
        }
        if (facets.length === 0) return;
        out.push({
          key: i,
          tone,
          faces: tone === "accent" ? accentLayer : tone === "signal" ? signalLayer : shades[i % shades.length],
          facets,
        });
      });
      return out;
    }, [fade, seed, size, width, height, density, tint]);

    return (
      <svg
        ref={ref}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio={preserveAspectRatio}
        aria-hidden="true"
        focusable="false"
        className={cn("block h-full w-full", className)}
        {...props}
      >
        {layers.map((l) => (
          <g key={l.key} data-tone={l.tone}>
            {l.facets.map((f) => (
              <polygon key={f.points} points={f.points} className={l.faces[f.lit ? 0 : 1]} />
            ))}
          </g>
        ))}
      </svg>
    );
  },
);
StrataField.displayName = "StrataField";

export interface StrataBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Facets in the bar: one per step, or one per VM of a wave. */
  total: number;
  /** Steps completed. */
  done: number;
  /** The step after the done ones failed: it turns red and stops. */
  failed?: boolean;
  /** Pulse the step under way. On by default while the bar is not complete or failed. */
  active?: boolean;
  /** Width of one facet in px. The bar shrinks to fit a narrower column. */
  size?: number;
  /** Required: what is progressing ("Migrating app-01 to vsphere-prod"). */
  "aria-label": string;
  /** Read instead of "2 of 4" ("Transferring, step 5 of 9"). */
  valueText?: string;
}

/**
 * A progress bar drawn as one folded layer: finished facets in green, the one
 * under way in the accent and pulsing, a failed one in red, the rest on the
 * hairline tone. For work with a handful of steps; use Gauge for a capacity
 * reading.
 */
export const StrataBar = React.forwardRef<HTMLDivElement, StrataBarProps>(
  ({ total, done, failed = false, active, size = 20, valueText, className, ...props }, ref) => {
    const n = Math.max(1, Math.floor(total));
    const d = Math.min(n, Math.max(0, Math.floor(done)));
    const busy = active ?? (!failed && d < n);
    const run = HALF_W;
    const gap = 5;
    const thick = THICK * 1.7;
    const vbW = n * run + (n - 1) * gap;
    const vbH = RISE + thick;
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={n}
        aria-valuenow={d}
        aria-valuetext={valueText ?? `${d} of ${n}${failed ? ", failed" : ""}`}
        data-state={failed ? "failed" : d === n ? "complete" : "running"}
        className={cn("w-full", className)}
        style={{ maxWidth: n * size + (n - 1) * (size * 0.1) }}
        {...props}
      >
        <svg
          viewBox={`0 0 ${vbW.toFixed(2)} ${vbH.toFixed(2)}`}
          aria-hidden="true"
          focusable="false"
          className="block h-auto w-full"
        >
          {Array.from({ length: n }, (_, i) => {
            const state = i < d ? "done" : i === d && failed ? "failed" : i === d && busy ? "current" : "pending";
            return (
              <polygon
                key={i}
                data-state={state}
                points={facet(i * (run + gap), 0, run, RISE, thick, i % 2 === 1)}
                className={cn(
                  state === "done" && toneShape.ready,
                  state === "failed" && toneShape.error,
                  state === "current" && "animate-pulse-status fill-info",
                  state === "pending" && "fill-line",
                )}
              />
            );
          })}
        </svg>
      </div>
    );
  },
);
StrataBar.displayName = "StrataBar";
