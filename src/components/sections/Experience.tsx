import { experience, recognition } from "@/content/experience";
import SectionHead from "./SectionHead";
import Reveal from "../Reveal";

/** 03: Shipped. Roles as strata, newest on top, with dimension lines for time. */
export default function Experience() {
  return (
    <section id="experience" className="relative px-[var(--gutter)] py-28 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          index="03"
          stage="Shipped"
          title={
            <>
              Where I&apos;ve <em className="text-blueprint">built.</em>
            </>
          }
        />
        <ol className="border-t border-ink/15">
          {experience.map((job, i) => (
            <Reveal as="li" key={`${job.company}-${job.start}`} delay={i * 60}>
              <div className="group relative grid gap-3 border-b border-ink/15 py-8 md:grid-cols-12 md:gap-8">
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-px w-0 bg-signal transition-[width] duration-500 ease-[var(--ease-out-strong)] group-hover:w-full"
                />
                <p className="font-mono text-[12px] tracking-[0.04em] text-blueprint tabular-nums md:col-span-2">
                  {job.start} — {job.end}
                </p>
                <div className="md:col-span-4">
                  <h3 className="font-display text-[30px] leading-[1.05]">{job.role}</h3>
                  <p className="mt-1 text-[15px] text-ink-soft">{job.company}</p>
                </div>
                <p className="text-[16px] leading-relaxed text-ink-soft md:col-span-4">{job.summary}</p>
                <ul className="flex flex-wrap content-start gap-1.5 md:col-span-2 md:justify-end">
                  {job.tech.map((t) => (
                    <li key={t} className="rounded-full border border-ink/10 bg-card px-2.5 py-1 text-[12px] text-ink-soft">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="mt-16 grid gap-6 md:grid-cols-12 md:gap-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft md:col-span-2">Recognition &amp; education</p>
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 md:col-span-10">
            {recognition.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 60}>
                <p className="text-[16px] text-ink">{r.title}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{r.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
