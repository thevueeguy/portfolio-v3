/**
 * A loose block of marker colour behind a subject, the way a fashion or
 * comic illustrator blocks in a background before inking.
 *
 * It's built the way a marker actually fills an area: parallel strokes laid
 * side by side, each slightly overlapping the last. Where two strokes
 * overlap, the ink doubles and a darker seam appears. A second, shorter
 * pass in the same colour deepens one side (the shadow), and a smaller
 * swatch in a second colour overlaps a corner so the two blend.
 *
 * Deterministic (seeded), so server and client render the same strokes.
 */

type Props = {
  /** CSS colours, e.g. "var(--sky)". The first is the main swatch. */
  colors: [string, string?];
  seed?: number;
  /** stroke direction in degrees */
  angle?: number;
  /** main swatch size as a fraction of the box (0–1) */
  size?: [number, number];
  /** centre offset, in the 600×400 box */
  offset?: [number, number];
  className?: string;
};

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 10000) / 10000;
  };
}

type Stroke = { x1: number; y1: number; x2: number; y2: number; w: number };

function block(r: () => number, cx: number, cy: number, a: number, b: number, angle: number, step: number, cut = 1): Stroke[] {
  const th = (angle * Math.PI) / 180;
  const ux = Math.cos(th), uy = Math.sin(th); // along the stroke
  const vx = -uy, vy = ux; // across
  const out: Stroke[] = [];
  for (let t = -b; t <= b * cut; t += step * (0.85 + r() * 0.3)) {
    const k = 1 - (t / b) ** 2;
    if (k <= 0.02) continue;
    // A slightly lumpy outline: each stroke ends a little early or late
    const half = a * Math.sqrt(k) * (0.82 + r() * 0.3);
    const shift = (r() - 0.5) * a * 0.18;
    const ox = cx + vx * t, oy = cy + vy * t;
    const tilt = (r() - 0.5) * 3; // hands don't draw perfectly parallel lines
    out.push({
      x1: ox - ux * (half - shift),
      y1: oy - uy * (half - shift) - tilt,
      x2: ox + ux * (half + shift),
      y2: oy + uy * (half + shift) + tilt,
      w: step * (1.32 + r() * 0.2),
    });
  }
  return out;
}

const r2 = (n: number) => Math.round(n * 10) / 10;

export default function MarkerSwatch({ colors, seed = 7, angle = -24, size = [0.78, 0.7], offset = [0, 0], className }: Props) {
  const r = rng(seed * 9973 + 17);
  const W = 600, H = 400;
  const cx = W / 2 + offset[0], cy = H / 2 + offset[1];
  const a = (W * size[0]) / 2, b = (H * size[1]) / 2;
  const step = 30;
  const main = block(r, cx, cy, a, b, angle, step);
  // second pass, same marker: only over the lower part (the side in shadow)
  const deep = block(r, cx + 18, cy + b * 0.35, a * 0.8, b * 0.55, angle, step * 1.05, 0.9);
  const second = colors[1] ? block(r, cx + a * 0.62, cy - b * 0.62, a * 0.42, b * 0.42, angle + 12, step * 0.9) : [];

  const draw = (list: Stroke[], color: string, key: string) => (
    // stroke-opacity is inherited, but each line composites on its own, so overlaps double up
    <g key={key} stroke={color} strokeLinecap="round" style={{ mixBlendMode: "var(--blend)" as React.CSSProperties["mixBlendMode"], strokeOpacity: "var(--wash-alpha)" }}>
      {list.map((s, i) => (
        <line key={i} x1={r2(s.x1)} y1={r2(s.y1)} x2={r2(s.x2)} y2={r2(s.y2)} strokeWidth={r2(s.w)} />
      ))}
    </g>
  );

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${className ?? ""}`}>
      {draw(main, colors[0], "a")}
      {draw(deep, colors[0], "b")}
      {colors[1] && draw(second, colors[1], "c")}
    </svg>
  );
}
