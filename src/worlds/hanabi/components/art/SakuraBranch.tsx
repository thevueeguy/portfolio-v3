/**
 * A sakura branch in sumi ink, blossoms touched with pink and blood red.
 * Grows in from its edge when it scrolls into view.
 */
const BLOOMS: [number, number, number][] = [
  [86, 40, 1],
  [150, 62, 0.8],
  [206, 44, 1.1],
  [262, 92, 0.85],
  [312, 70, 1],
  [196, 118, 0.7],
  [118, 98, 0.75],
  [356, 116, 0.8],
];

function Bloom({ x, y, s, k }: { x: number; y: number; s: number; k: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${k * 37})`} className="bloom" style={{ animationDelay: `${0.4 + k * 0.08}s` }}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} transform={`rotate(${a})`} d="M0 0 C-7 -6 -8 -15 -3 -19 L0 -16 L3 -19 C8 -15 7 -6 0 0 Z" fill={k % 3 === 2 ? "var(--blood)" : "var(--petal)"} stroke="var(--ink)" strokeWidth="1.2" />
      ))}
      <circle r="3" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1" />
    </g>
  );
}

export default function SakuraBranch({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 420 180" className={`sakura-branch pointer-events-none ${className}`}>
      <path
        className="branch-ink"
        pathLength={1}
        d="M0 26 C60 30 110 52 160 60 C210 68 250 82 300 80 C340 78 380 98 418 118 M160 60 C180 40 196 30 214 26 M240 76 C252 96 262 104 276 108 M90 38 C100 60 108 76 120 92 M300 80 C312 66 322 60 336 58"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {BLOOMS.map(([x, y, s], k) => (
        <Bloom key={k} x={x} y={y} s={s} k={k} />
      ))}
    </svg>
  );
}
