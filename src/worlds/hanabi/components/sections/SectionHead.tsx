import Reveal from "../Reveal";
import Cut from "../Cut";

/**
 * Every section opens like an episode's title card: the episode number in
 * mincho, a poster headline with one word cut by a blade, a brush stroke
 * under it, a vertical kanji tag, and a huge dry-brush kanji behind.
 */
export default function SectionHead({
  ep,
  epJp,
  label,
  jp,
  title,
  cut,
  intro,
  children,
}: {
  ep: string;
  epJp: string;
  label: string;
  jp: string;
  title: React.ReactNode;
  cut: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative mb-14 md:mb-24">
      <span aria-hidden className="kanji-mark pointer-events-none absolute -top-10 -right-4 text-[clamp(140px,34vw,420px)] md:-top-24 md:right-0">
        {jp}
      </span>
      <div className="relative flex items-start gap-4 md:gap-8">
        <Reveal as="span" plain className="tate hidden sm:flex" delay={120}>
          <span>{jp}</span>
        </Reveal>
        <div className="min-w-0 flex-1">
          <Reveal as="p" className="ep">
            <b>{epJp}</b>
            <span>Episode {ep}</span>
            <span className="text-ink/35">·</span>
            <span>{label}</span>
          </Reveal>
          <Reveal as="h2" delay={60} className="display mt-4 max-w-[14ch] text-h2 md:mt-6">
            {title} <Cut text={cut} delay={200} />
          </Reveal>
          <Reveal delay={140} className="mt-4 w-[min(320px,60%)] md:mt-6">
            <span className="brushline" />
          </Reveal>
          {intro && (
            <Reveal as="p" delay={180} className="mt-5 max-w-[54ch] text-lead leading-relaxed text-ink-soft md:mt-7">
              {intro}
            </Reveal>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
