import { experience, recognition } from "@/content/experience";
import AwardIcon from "@/shared/AwardIcon";
import SectionHead from "./SectionHead";
import Reveal from "../Reveal";

/** The journey so far: roles newest first, then recognition and education. */
export default function Experience() {
  return (
    <section id="experience" className="relative px-(--gutter) py-(--section-y)">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead
          index="03"
          label="Journey"
          jp="歩み"
          title={
            <>
              Where I&apos;ve <span className="accent">grown.</span>
            </>
          }
        />
        <ol className="relative grid gap-3 md:gap-4">
          {experience.map((job, i) => (
            <Reveal as="li" key={`${job.company}-${job.start}`} delay={i * 60}>
              <div className="card group grid gap-3 p-5 transition-[border-color] duration-200 hover:border-signal/50 md:grid-cols-12 md:items-center md:gap-8 md:p-7">
                <p className="text-small font-semibold tabular-nums text-ink-soft md:col-span-2">
                  {job.start} – {job.end}
                  {job.end === "Now" && <span className="ml-2 inline-block h-2 w-2 rounded-full align-middle" style={{ background: "var(--grad)" }} />}
                </p>
                <div className="md:col-span-4">
                  <h3 className="display text-[26px] !leading-[1.02] md:text-[30px]">{job.role}</h3>
                  <p className="mt-1 text-body font-semibold text-signal-ink">{job.company}</p>
                </div>
                <p className="text-body leading-relaxed text-ink-soft md:col-span-4">{job.summary}</p>
                <ul className="hidden flex-wrap content-start gap-1.5 md:col-span-2 md:flex md:justify-end">
                  {job.tech.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="mt-14 md:mt-20">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Recognition & education
          </p>
          <ul tabIndex={0} aria-label="Recognition and education" className="phone-rail mt-5 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
            {recognition.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 60} className="rounded-(--radius-sm) border border-line bg-card/50 p-5">
                <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full text-(--on-grad)" style={{ background: "var(--grad)" }}>
                  <AwardIcon i={i} className="h-[22px] w-[22px]" />
                </span>
                <p className="mt-3 text-body font-bold text-ink">{r.title}</p>
                <p className="mt-1.5 text-small leading-relaxed text-ink-soft">{r.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
