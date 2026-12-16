/**
 * A band of breaking waves in the woodblock manner: three ranks of water,
 * each with a curling crest, carved line-work inside, and beads of foam on
 * the lip. The ranks drift at different speeds (parallax). Original drawing,
 * built from one repeating crest so it tiles across any width.
 */
const W = 240;

// One crest: rises, curls over into a hook, falls away. Tiles at x = W.
const crest = (h: number) =>
  `M0 ${h} C38 ${h - 4} 76 ${h - 26} 104 ${h - 56} C126 ${h - 80} 158 ${h - 94} 186 ${h - 86} C206 ${h - 80} 214 ${h - 62} 204 ${h - 50} C196 ${h - 42} 182 ${h - 44} 182 ${h - 54} C182 ${h - 60} 190 ${h - 62} 194 ${h - 57} C204 ${h - 40} 222 ${h - 12} ${W} ${h}`;
// Inner carving lines, following the body of the wave
const carve = (h: number) =>
  [
    `M18 ${h + 10} C52 ${h + 2} 86 ${h - 20} 112 ${h - 46} C130 ${h - 64} 150 ${h - 74} 168 ${h - 72}`,
    `M40 ${h + 24} C70 ${h + 16} 100 ${h - 2} 124 ${h - 26} C138 ${h - 40} 152 ${h - 48} 164 ${h - 50}`,
    `M70 ${h + 38} C96 ${h + 30} 118 ${h + 16} 136 ${h - 2}`,
  ];

function Rank({ h, fill, foam, tiles, dur, className, dir = 1 }: { h: number; fill: string; foam: string; tiles: number; dur: number; className?: string; dir?: 1 | -1 }) {
  return (
    <g className={className} style={{ animation: `tide ${dur}s linear infinite${dir < 0 ? " reverse" : ""}` }}>
      {Array.from({ length: tiles }, (_, i) => (
        <g key={i} transform={`translate(${i * W} 0)`}>
          <path d={`${crest(h)} L${W} 240 L0 240Z`} fill={fill} />
          {carve(h).map((d, k) => (
            <path key={k} d={d} fill="none" stroke={foam} strokeOpacity={0.55 - k * 0.12} strokeWidth={1.6} strokeLinecap="round" />
          ))}
          <path d={crest(h)} fill="none" stroke={foam} strokeWidth={5} strokeLinecap="round" strokeDasharray="0.1 9" />
          <path d={crest(h)} fill="none" stroke="var(--ink)" strokeOpacity={0.55} strokeWidth={1.4} />
        </g>
      ))}
    </g>
  );
}

/** Sized by its height: the wrapper sets the height, the band is as wide as it needs to be. */
export default function Wave({ className = "" }: { className?: string }) {
  // 20 crests cover a 2560px screen even at the tallest size, plus drift
  const tiles = 20;
  return (
    <div aria-hidden className={`pointer-events-none overflow-hidden ${className}`}>
    <svg viewBox={`0 26 ${tiles * W - 300} 194`} preserveAspectRatio="xMinYMax meet" className="block h-full w-auto max-w-none">
      <Rank h={120} fill="var(--wave-3)" foam="var(--foam)" tiles={tiles} dur={38} className="opacity-90" dir={-1} />
      <g transform="translate(-90 40)">
        <Rank h={120} fill="var(--wave-2)" foam="var(--foam)" tiles={tiles} dur={26} />
      </g>
      <g transform="translate(-40 82)">
        <Rank h={120} fill="var(--wave-1)" foam="var(--foam)" tiles={tiles} dur={18} />
      </g>
    </svg>
    </div>
  );
}
