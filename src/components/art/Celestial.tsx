/**
 * The disc behind the opening scene: a red woodblock sun by day, a full
 * moon with a soft halo by night (the CSS swaps them).
 */
export default function Celestial({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`celestial pointer-events-none ${className}`}>
      <span className="sun-disc" />
      <span className="moon-disc">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="34" cy="38" r="9" fill="var(--moon-crater)" />
          <circle cx="62" cy="62" r="13" fill="var(--moon-crater)" />
          <circle cx="66" cy="30" r="5" fill="var(--moon-crater)" />
          <circle cx="30" cy="68" r="4" fill="var(--moon-crater)" />
        </svg>
      </span>
    </div>
  );
}
