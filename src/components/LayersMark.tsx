/** The monogram: three stacked layers; the top one is live (signal). */
export default function LayersMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 20.5 4 14l12-6.5L28 14z" fill="none" stroke="var(--color-blueprint)" strokeWidth="1.4" transform="translate(0 6)" />
      <path d="M16 20.5 4 14l12-6.5L28 14z" fill="var(--color-card)" stroke="var(--color-ink)" strokeWidth="1.4" transform="translate(0 2)" />
      <path d="M16 20.5 4 14l12-6.5L28 14z" fill="var(--color-signal)" stroke="var(--color-ink)" strokeWidth="1.4" transform="translate(0 -2)" />
    </svg>
  );
}
