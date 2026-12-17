import { experience, recognition } from "@/content/experience";
import SectionHead from "./SectionHead";
import Reveal from "../Reveal";

const TINTS = ["tint-sun", "tint-sky", "tint-pink", "tint-mint"] as const;
const NOTES = [
  { bg: "bg-t-sun", jp: "賞", tilt: "-rotate-[1.5deg]" },
  { bg: "bg-t-pink", jp: "一", tilt: "rotate-[1deg]" },
  { bg: "bg-t-sky", jp: "知", tilt: "-rotate-[0.8deg]" },
  { bg: "bg-t-mint", jp: "学", tilt: "rotate-[1.6deg]" },
];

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
              <div className={`card ${TINTS[i % 4]} group grid gap-3 p-5 md:grid-cols-12 md:items-center md:gap-8 md:p-7`}>
                <p className="hand text-[15px] font-bold tabular-nums text-ink-soft md:col-span-2">
                  {job.start} – {job.end}
                  {job.end === "Now" && <span className="ml-2 inline-block h-2.5 w-2.5 rounded-full border border-ink bg-signal align-middle" />}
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
              <Reveal as="li" key={r.title} delay={i * 60} className={`note relative ${NOTES[i % 4].bg} ${NOTES[i % 4].tilt} p-5 pt-6`}>
                <span aria-hidden className="tape -top-3 left-1/2 !w-20 -translate-x-1/2 rotate-[-3deg]" style={{ "--tape": "var(--card)" } as React.CSSProperties} />
                <p aria-hidden className="jp text-[30px] leading-none text-ink">{NOTES[i % 4].jp}</p>
                <p className="mt-3 text-body font-bold text-ink">{r.title}</p>
                <p className="mt-1.5 text-small leading-relaxed text-ink/75">{r.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
