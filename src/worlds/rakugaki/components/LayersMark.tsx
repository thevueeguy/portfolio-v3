/** The monogram: three stacked layers, coloured in with marker and inked. */
export default function LayersMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 20.5 4 14l12-6.5L28 14z" fill="var(--color-sky)" stroke="var(--color-ink)" strokeWidth="1.5" strokeLinejoin="round" transform="translate(0 6)" />
      <path d="M16 20.5 4 14l12-6.5L28 14z" fill="var(--color-card)" stroke="var(--color-ink)" strokeWidth="1.5" strokeLinejoin="round" transform="translate(0 2)" />
      <path d="M16 20.5 4 14l12-6.5L28 14z" fill="var(--color-sun)" stroke="var(--color-ink)" strokeWidth="1.5" strokeLinejoin="round" transform="translate(0 -2.5)" />
      <path d="M9 13.6l4-2.1M12.5 15l5.5-2.9" stroke="var(--color-ink)" strokeOpacity=".35" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
