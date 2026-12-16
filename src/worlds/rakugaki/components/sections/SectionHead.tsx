import Reveal from "../Reveal";

/**
 * Every section opens the same way: a numbered note in the margin, a big
 * display title with one hand-lettered word on a highlighter swipe, and a
 * large Japanese mark behind it, coloured in with marker and outlined in ink,
 * like the title card of an anime episode.
 */
export default function SectionHead({
  index,
  label,
  jp,
  title,
  intro,
  center = false,
}: {
  index: string;
  label: string;
  jp: string;
  title: React.ReactNode;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={`relative mb-12 md:mb-20 ${center ? "text-center" : ""}`}>
      <span
        aria-hidden
        className={`jp kanji pointer-events-none absolute -top-6 select-none text-[clamp(96px,22vw,260px)] leading-none md:-top-16 ${
          center ? "left-1/2 -translate-x-1/2" : "-right-2 md:right-0"
        }`}
      >
        {jp}
      </span>
      <Reveal as="p" className="eyebrow">
        <span className="num text-[13px] tabular-nums">{index}</span>
        <span>{label}</span>
      </Reveal>
      <Reveal as="h2" delay={60} className={`display mt-4 text-h2 md:mt-5 ${center ? "mx-auto" : ""} max-w-[16ch]`}>
        {title}
      </Reveal>
      {intro && (
        <Reveal as="p" delay={120} className={`mt-5 max-w-[54ch] text-lead leading-relaxed text-ink-soft md:mt-7 ${center ? "mx-auto" : ""}`}>
          {intro}
        </Reveal>
      )}
    </div>
  );
}
