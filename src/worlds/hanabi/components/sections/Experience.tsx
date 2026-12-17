import { experience, recognition } from "@/content/experience";
import SectionHead from "./SectionHead";
import Reveal from "../Reveal";
import Seal from "../art/Seal";
import SakuraBranch from "../art/SakuraBranch";
import Gem from "../fx/Gem";

const AWARDS = [
  { jp: "賞", en: "Award" },
  { jp: "一", en: "First" },
  { jp: "知", en: "Expert" },
  { jp: "学", en: "Study" },
];

/** Episode 04. The path so far: an ink line through the years, then the honours along the way. */
export default function Experience() {
  return (
    <section id="experience" className="relative overflow-x-clip px-(--gutter) py-(--section-y)">
      <div className="pointer-events-none absolute top-1 right-[-40px] w-[58vw] md:top-[calc(var(--section-y)*0.4)] md:right-[-20px] md:w-[min(70vw,520px)]">
        <Reveal plain>
          <SakuraBranch className="w-full" />
        </Reveal>
        <Gem id="path" className="pointer-events-auto absolute top-[46%] left-[57%]" size={14} />
      </div>
      <div className="mx-auto max-w-[1440px]">
        <SectionHead ep="04" epJp="第肆話" label="The path" jp="歩み" title={<>Where I&apos;ve</>} cut="grown." />

        <ol className="path relative grid gap-6 md:gap-8">
          {experience.map((job, i) => {
            const now = job.end === "Now";
            const year = job.start.slice(-4);
            return (
              <Reveal as="li" key={`${job.company}-${job.start}`} delay={i * 60} className="relative pl-14 md:pl-28">
                <span aria-hidden className={`path-node ${now ? "is-now" : ""}`}>
                  <span className="font-[family-name:var(--font-display)] text-[13px] tracking-[0.04em] md:text-[15px]">{year}</span>
                </span>
                <div className={`panel grid gap-3 p-5 md:grid-cols-12 md:items-start md:gap-8 md:p-7 ${now ? "" : "panel-quiet"}`}>
                  <div className="md:col-span-5">
                    <p className="text-tiny font-bold tracking-[0.14em] text-ink-soft uppercase tabular-nums">
                      {job.start} – {job.end}
                    </p>
                    <h3 className="display mt-2 text-[28px] !leading-[0.95] md:text-[34px]">{job.role}</h3>
                    <p className="mt-1.5 font-[family-name:var(--font-display)] text-[18px] tracking-[0.06em] text-blood uppercase">{job.company}</p>
                  </div>
                  <p className="text-body leading-relaxed text-ink-soft md:col-span-4">{job.summary}</p>
                  <ul className="hidden flex-wrap content-start gap-1.5 md:col-span-3 md:flex md:justify-end">
                    {job.tech.map((t) => (
                      <li key={t}>
                        <span className="chip">{t}</span>
                      </li>
                    ))}
                  </ul>
                  {now && <Seal text="現在" size={48} className="absolute -top-4 -right-3 md:-top-5 md:-right-4" />}
                </div>
              </Reveal>
            );
          })}
        </ol>

        <div className="mt-20 md:mt-28">
          <Reveal as="p" className="ep">
            <b>功績</b>
            <span>Honours &amp; training</span>
          </Reveal>
          <ul tabIndex={0} aria-label="Recognition and education" className="phone-rail mt-8 grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
            {recognition.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i * 70} className="panel award">
                <Reveal as="span" plain delay={i * 70 + 250} className="seal award-seal stamp-in">
                  <span className="font-[family-name:var(--font-brush)] text-[34px] leading-none">{AWARDS[i % 4].jp}</span>
                </Reveal>
                <p className="text-tiny font-bold tracking-[0.18em] text-blood uppercase">{AWARDS[i % 4].en}</p>
                <p className="display mt-2 text-[24px] !leading-[0.98]">{r.title}</p>
                <p className="mt-3 text-small leading-relaxed text-ink-soft">{r.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
