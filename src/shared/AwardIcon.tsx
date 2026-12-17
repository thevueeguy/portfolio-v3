/**
 * Line icons for the recognition list, drawn for this site (no emoji, which
 * render differently on every platform). Stroke follows currentColor.
 */
const PATHS = [
  // Award: a trophy
  <>
    <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
    <path d="M8 6H5.5a2.5 2.5 0 0 0 2.6 3.6M16 6h2.5a2.5 2.5 0 0 1-2.6 3.6" />
    <path d="M12 13v3.5M9 20h6M10 16.5h4V20h-4z" />
  </>,
  // Rank 1: a medal with a 1
  <>
    <path d="M8.6 9.6 6 3.5h4l2 4.2 2-4.2h4l-2.6 6.1" />
    <circle cx="12" cy="14.5" r="5" />
    <path d="M11 13.3 12.4 12.5v4.6" />
  </>,
  // Answers: a speech bubble with a tick
  <>
    <path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5H4.5z" />
    <path d="m8.8 10.6 2.1 2.1 4.3-4.3" />
  </>,
  // Degree: a mortarboard
  <>
    <path d="M2.5 9.5 12 5l9.5 4.5L12 14z" />
    <path d="M6.5 11.6v4c0 1.3 2.5 2.9 5.5 2.9s5.5-1.6 5.5-2.9v-4" />
    <path d="M21.5 9.5v5" />
  </>,
];

export default function AwardIcon({ i, className = "" }: { i: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {PATHS[i % PATHS.length]}
    </svg>
  );
}
