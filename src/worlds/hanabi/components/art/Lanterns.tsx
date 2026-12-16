/**
 * Festival lanterns (chōchin) strung across the top of the opening scene.
 * By day they hang unlit, paper and ink. At night they glow and flicker.
 * Each sways from its own hook, a little out of step with its neighbours.
 */
const LETTERS = ["祭", "夢", "粋", "花", "灯", "縁", "技"];

function Lantern({ x, y, k, s }: { x: number; y: number; k: number; s: number }) {
  const ch = LETTERS[k % LETTERS.length];
  const red = k % 3 !== 1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="lantern" style={{ animationDelay: `${-(k * 0.7) % 4}s`, animationDuration: `${3.6 + (k % 3) * 0.6}s` }}>
        <line x1="0" y1="0" x2="0" y2={8 * s} stroke="var(--lantern-line)" strokeWidth="1.5" />
        <rect x={-9 * s} y={8 * s} width={18 * s} height={6 * s} fill="var(--lantern-cap)" />
        <ellipse className="lantern-glow" cx="0" cy={36 * s} rx={30 * s} ry={30 * s} fill="var(--orange)" opacity="0" />
        <path
          d={`M${-9 * s} ${14 * s} C${-24 * s} ${18 * s} ${-26 * s} ${54 * s} ${-9 * s} ${58 * s} L${9 * s} ${58 * s} C${26 * s} ${54 * s} ${24 * s} ${18 * s} ${9 * s} ${14 * s} Z`}
          fill={red ? "var(--lantern-red)" : "var(--lantern-paper)"}
          stroke="var(--lantern-line)"
          strokeWidth="1.6"
          className="lantern-body"
        />
        {/* ribs */}
        {[22, 30, 38, 46, 52].map((yy) => (
          <path key={yy} d={`M${-20 * s} ${yy * s} Q0 ${(yy + 2.5) * s} ${20 * s} ${yy * s}`} fill="none" stroke="var(--lantern-line)" strokeOpacity=".3" strokeWidth="1" />
        ))}
        <text x="0" y={41 * s} textAnchor="middle" fontSize={17 * s} className="font-[family-name:var(--font-brush)]" fill={red ? "var(--lantern-ink-on-red)" : "var(--lantern-cap)"}>
          {ch}
        </text>
        <rect x={-9 * s} y={58 * s} width={18 * s} height={5 * s} fill="var(--lantern-cap)" />
        <path d={`M${-3 * s} ${63 * s} L${-4 * s} ${74 * s} M0 ${63 * s} L0 ${76 * s} M${3 * s} ${63 * s} L${4 * s} ${74 * s}`} stroke={red ? "var(--blood)" : "var(--lantern-cap)"} strokeWidth="1.4" />
      </g>
    </g>
  );
}

export default function Lanterns({ className = "", count = 7 }: { className?: string; count?: number }) {
  const W = 1440;
  const pts = Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.5) / count) * W;
    const u = x / W;
    // a sagging rope: a catenary-ish curve with two dips
    const y = 6 + Math.sin(u * Math.PI * 2) ** 2 * 30;
    return { x, y };
  });
  const rope = `M0 2 ${Array.from({ length: 49 }, (_, i) => {
    const u = i / 48;
    return `L${(u * W).toFixed(1)} ${(6 + Math.sin(u * Math.PI * 2) ** 2 * 30).toFixed(1)}`;
  }).join(" ")}`;
  return (
    <svg aria-hidden viewBox="0 0 1440 140" preserveAspectRatio="xMidYMin slice" className={`pointer-events-none ${className}`}>
      <path d={rope} fill="none" stroke="var(--ink)" strokeWidth="1.6" />
      {pts.map((p, i) => (
        <Lantern key={i} x={p.x} y={p.y} k={i} s={i % 2 ? 0.9 : 1.05} />
      ))}
    </svg>
  );
}
