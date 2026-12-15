import Scramble from "../Scramble";
import Reveal from "../Reveal";

/** Every section opens the same way: index + stage (mono), then a serif title. */
export default function SectionHead({
  index,
  stage,
  title,
  intro,
}: {
  index: string;
  stage: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
      <div className="md:col-span-3">
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em]">
          <span className="text-blueprint">{index}</span>
          <span className="h-px w-8 bg-blueprint/50" />
          <Scramble text={stage} className="text-ink-soft" />
        </p>
      </div>
      <div className="md:col-span-9">
        <Reveal as="h2" className="font-display text-[clamp(40px,6vw,84px)] leading-[0.95] tracking-[-0.01em]">
          {title}
        </Reveal>
        {intro && (
          <Reveal as="p" delay={80} className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-ink-soft">
            {intro}
          </Reveal>
        )}
      </div>
    </div>
  );
}
