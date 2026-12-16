/**
 * Ensō (円相): one breath, one stroke of the brush. A filled outline whose
 * width swells and tapers like a loaded brush, with dry-brush streaks where
 * the ink runs out. `draw` paints it in once it scrolls into view.
 * Deterministic: server and client build the same path.
 */
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 10000) / 10000;
  };
}

function path(seed: number) {
  const r = rng(seed);
  const N = 120;
  const start = -100; // degrees: starts lower left, sweeps clockwise
  const sweep = 320;
  const R = 160;
  const outer: string[] = [];
  const inner: string[] = [];
  const wob = [r() * 6, r() * 6, r() * 6];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const a = ((start + sweep * t) * Math.PI) / 180;
    // loaded at the start, thick through the middle, dry and thin at the tail
    const w = 34 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.04)), 0.6) * (1 - 0.55 * t) + 3;
    const rr = R + Math.sin(t * 9 + wob[0]) * 3 + Math.sin(t * 23 + wob[1]) * 1.4;
    const cx = 200 + Math.cos(a) * rr,
      cy = 200 + Math.sin(a) * rr;
    const nx = Math.cos(a),
      ny = Math.sin(a);
    outer.push(`${(cx + nx * w * 0.5).toFixed(1)} ${(cy + ny * w * 0.5).toFixed(1)}`);
    inner.push(`${(cx - nx * w * 0.5).toFixed(1)} ${(cy - ny * w * 0.5).toFixed(1)}`);
  }
  return `M${outer.join(" L")} L${inner.reverse().join(" L")}Z`;
}

export default function Enso({ className = "", seed = 7, color = "var(--blood)", id = "enso" }: { className?: string; seed?: number; color?: string; id?: string }) {
  const d = path(seed);
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={`enso pointer-events-none ${className}`}>
      <defs>
        <filter id={`${id}-dry`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.9" numOctaves="2" seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" />
          <feComponentTransfer>
            <feFuncA type="discrete" tableValues="0 1 1 1 1" />
          </feComponentTransfer>
        </filter>
        <mask id={`${id}-m`}>
          <circle className="enso-draw" cx="200" cy="200" r="160" fill="none" stroke="#fff" strokeWidth="80" pathLength={1} transform="rotate(-100 200 200)" />
        </mask>
      </defs>
      <g mask={`url(#${id}-m)`}>
        <path d={d} fill={color} filter={`url(#${id}-dry)`} />
      </g>
    </svg>
  );
}
