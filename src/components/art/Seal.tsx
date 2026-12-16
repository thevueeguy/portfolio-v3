/**
 * Hanko: a carved seal stamped in vermilion. Square by default; `round` for
 * the circular kind. Text runs top to bottom, as on a real seal.
 */
export default function Seal({
  text,
  className = "",
  round = false,
  size = 56,
  stamp = false,
}: {
  text: string;
  className?: string;
  round?: boolean;
  size?: number;
  /** slam in when it scrolls into view (pair with <Reveal plain>) */
  stamp?: boolean;
}) {
  const chars = [...text];
  const cols = chars.length > 3 ? 2 : 1;
  const perCol = Math.ceil(chars.length / cols);
  const colsText = Array.from({ length: cols }, (_, i) => chars.slice(i * perCol, (i + 1) * perCol).join(""));
  const fs = size / (perCol + 0.7);
  return (
    <span
      aria-hidden
      className={`seal ${stamp ? "stamp-in" : ""} ${className}`}
      style={{ width: size, height: size, borderRadius: round ? "50%" : undefined, fontSize: fs, rotate: "-8deg" }}
    >
      <span className="flex flex-row-reverse gap-[0.08em] leading-[0.98]">
        {colsText.map((c, i) => (
          <span key={i} className="[writing-mode:vertical-rl]">
            {c}
          </span>
        ))}
      </span>
    </span>
  );
}
