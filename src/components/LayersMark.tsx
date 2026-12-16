/** The monogram: three stacked layers painted with the theme's light. */
export default function LayersMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="lm-g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--color-signal)" />
          <stop offset="1" stopColor="var(--color-sun)" />
        </linearGradient>
      </defs>
      <path d="M16 20.5 4 14l12-6.5L28 14z" fill="var(--color-sky)" opacity=".35" transform="translate(0 6)" />
      <path d="M16 20.5 4 14l12-6.5L28 14z" fill="var(--color-card)" stroke="var(--color-ink)" strokeWidth="1.5" strokeLinejoin="round" transform="translate(0 2)" />
      <path d="M16 20.5 4 14l12-6.5L28 14z" fill="url(#lm-g)" stroke="var(--color-ink)" strokeWidth="1.5" strokeLinejoin="round" transform="translate(0 -2.5)" />
    </svg>
  );
}
