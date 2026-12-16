/**
 * Kasumi (霞): the bands of golden mist that float across Japanese screen
 * paintings, cutting scenes into layers. Rounded bars with stepped ends.
 */
export default function Kasumi({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 600 120" className={`pointer-events-none ${className}`} style={flip ? { scale: "-1 1" } : undefined}>
      <g fill="var(--kasumi)" stroke="var(--ink)" strokeWidth="2">
        <path d="M60 30 H330 a14 14 0 0 1 0 28 H250 a12 12 0 0 0 0 24 H420 a14 14 0 0 1 0 28 H120 a14 14 0 0 1 0 -28 H190 a12 12 0 0 0 0 -24 H60 a14 14 0 0 1 0 -28 Z" />
        <path d="M380 8 H560 a12 12 0 0 1 0 24 H380 a12 12 0 0 1 0 -24 Z" />
      </g>
      <g stroke="var(--ink)" strokeOpacity=".25" strokeWidth="1.2" fill="none">
        <path d="M80 44 H300 M140 96 H400 M400 20 H540" strokeDasharray="2 7" strokeLinecap="round" />
      </g>
    </svg>
  );
}
