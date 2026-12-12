// The slab geometry of the mark (scripts/logo/logo.mjs), scaled to a slab 100
// units wide: a roof seen almost edge-on, and the two lower faces of each slab
// beneath it. The mark rises 74 over a run of 192; the thickness (40) and the
// gap (44) keep its proportions.

export const HALF_W = 50;
export const RISE = (74 / 192) * HALF_W;
export const THICK = (40 / 192) * HALF_W;
export const GAP = (44 / 192) * HALF_W;

type Point = readonly [number, number];

// Two decimals, so the server and the browser print the same attribute.
export function points(pts: readonly Point[]): string {
  return pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");
}

/** The roof: a flat rhombus centred on (cx, cy). */
export function roof(cx: number, cy: number, halfW: number = HALF_W): string {
  const rise = (halfW / HALF_W) * RISE;
  return points([
    [cx, cy - rise],
    [cx + halfW, cy],
    [cx, cy + rise],
    [cx - halfW, cy],
  ]);
}

/** One facet of a layer: a parallelogram from (x, y) that falls (`down`) or rises by `rise` over `run`. */
export function facet(x: number, y: number, run: number, rise: number, thick: number, down: boolean): string {
  const a = down ? y : y + rise;
  const b = down ? y + rise : y;
  return points([
    [x, a],
    [x + run, b],
    [x + run, b + thick],
    [x, a + thick],
  ]);
}

/** A small seeded generator (mulberry32): the same seed gives the same sequence on every render. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
