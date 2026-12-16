/** A fox mask (kitsune men), the festival-stall kind: white lacquer, red markings. Original drawing. */
export default function Kitsune({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={className}>
      <path d="M22 8 L44 38 L76 38 L98 8 L102 56 C102 86 78 112 60 116 C42 112 18 86 18 56 Z" fill="var(--mask-white)" stroke="var(--mask-line)" strokeWidth="3" strokeLinejoin="round" />
      <path d="M28 20 L40 38 L30 44 Z M92 20 L80 38 L90 44 Z" fill="var(--blood)" />
      <path d="M33 58 C40 50 50 52 54 60 C46 58 39 60 33 58 Z M87 58 C80 50 70 52 66 60 C74 58 81 60 87 58 Z" fill="var(--mask-line)" />
      <path d="M30 54 C38 44 50 46 56 56 M90 54 C82 44 70 46 64 56" fill="none" stroke="var(--blood)" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 44 C57 52 57 60 60 66 C63 60 63 52 60 44 Z" fill="var(--blood)" />
      <path d="M54 92 C56 97 64 97 66 92 L60 89 Z" fill="var(--mask-line)" />
      <path d="M44 82 C50 90 56 94 60 96 C64 94 70 90 76 82" fill="none" stroke="var(--blood)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M26 74 C30 82 34 86 38 88 M94 74 C90 82 86 86 82 88" fill="none" stroke="var(--blood)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
