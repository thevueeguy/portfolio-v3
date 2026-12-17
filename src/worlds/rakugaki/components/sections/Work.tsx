import { projects, sideProjects, storySteps } from "@/content/projects";
import SectionHead from "./SectionHead";
import Stage3D from "../Stage3D";
import Reveal from "../Reveal";

const TINTS = ["tint-sun", "tint-mint", "tint-pink"] as const;
const SWATCH: Record<string, [string, string]> = {
  system: ["var(--sun)", "var(--signal)"],
  frames: ["var(--mint)", "var(--signal)"],
  sync: ["var(--signal)", "var(--sun)"],
};
const STATS = ["bg-t-sun", "bg-t-pink", "bg-t-sky"];

/** Selected work. Each project is told through a small scene that plays out its idea. */
export default function Work() {
  return (
    <section id="work" className="relative px-(--gutter) py-(--section-y)">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead
          index="01"
          label="Selected work"
          jp="作品"
          title={
            <>
              Things I&apos;ve <span className="accent">crafted.</span>
            </>
          }
          intro="Four pieces of work. Pahunch is open source, code and data. The other three are private company work, so a small interactive scene acts out each one instead: hover over it, or just watch on your phone."
        />

        <div className="flex flex-col gap-20 md:gap-32">
          {projects.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-6 md:grid-cols-12 md:gap-14">
              <div className={`md:col-span-7 ${i % 2 ? "md:order-1" : "md:order-2"}`}>
                <figure className={`card ${TINTS[i % 3]} relative`}>
                  <span aria-hidden className={`tape -top-3.5 ${i % 2 ? "right-10 rotate-[4deg]" : "left-10 -rotate-[5deg]"}`} style={{ "--tape": i % 2 ? "var(--sky)" : "var(--signal)" } as React.CSSProperties} />
                  {p.shot ? (
                    <div className="px-3 pt-8 md:px-4 md:pt-9">
                      <span aria-hidden className="hand absolute top-2 left-5 z-10 text-[22px] font-bold tabular-nums text-ink md:left-6 md:text-[26px]">
                        {p.index.replace("01.", "0")}
                      </span>
                      <div className="-rotate-[0.6deg] overflow-hidden rounded-(--r-sketch-sm) border-2 border-ink bg-card shadow-[3px_4px_0_0_var(--pop)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.shot.src} alt={p.shot.alt} width={p.shot.width} height={p.shot.height} loading="lazy" decoding="async" className="block h-auto w-full" />
                      </div>
                    </div>
                  ) : (
                    <>
                      <span aria-hidden className="hand absolute top-4 left-5 z-10 text-[22px] font-bold tabular-nums text-ink md:top-5 md:left-6 md:text-[26px]">
                        {p.index.replace("01.", "0")}
                      </span>
                      <div className="overflow-hidden rounded-t-[inherit]">
                        <Stage3D
                          kind={p.object!}
                          label={`${p.kicker} demo: ${p.hint}`}
                          className="h-(--stage-work) w-full"
                          swatch={{ colors: SWATCH[p.object!] ?? ["var(--sun)", "var(--signal)"], seed: 11 + i * 5, angle: i % 2 ? 18 : -20, size: [0.8, 0.78] }}
                        />
                      </div>
                    </>
                  )}
                  <figcaption className={`hand flex items-start gap-2.5 px-5 py-3.5 text-[15px] font-semibold text-ink-soft md:items-center md:px-6 md:text-[16px] ${p.shot ? "" : "border-t-2 border-dashed border-ink/25"}`}>
                    <span className="mt-[2px] grid h-6 w-6 flex-none place-items-center rounded-full border-[1.5px] border-ink bg-sun text-[11px] text-on-sun md:mt-0" aria-hidden>
                      ✦
                    </span>
                    {p.hint}
                  </figcaption>
                </figure>
              </div>

              <div className={`md:col-span-5 ${i % 2 ? "md:order-2" : "md:order-1"}`}>
                <Reveal>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" />
                    {p.kicker}
                    <span className="text-ink/25">/</span>
                    <span className="tabular-nums">{p.year}</span>
                  </p>
                  <h3 className="display mt-3 text-h3 !leading-[1.02] md:mt-4">{p.title}</h3>
                  <dl className="mt-5 grid gap-3 md:mt-6">
                    {storySteps.map(([k, label]) => (
                      <div key={k} className={`grid gap-0.5 lg:grid-cols-[112px_1fr] lg:gap-4 ${k === "did" ? "max-md:hidden" : ""}`}>
                        <dt className="hand text-[16px] leading-snug font-bold text-ink">
                          <span className="bg-[linear-gradient(transparent_58%,var(--color-t-pink)_58%)] px-0.5">{label}</span>
                        </dt>
                        <dd className="max-w-[56ch] text-body leading-relaxed text-ink-soft">{p.story[k]}</dd>
                      </div>
                    ))}
                  </dl>
                  {/* Phones: the how folds away, so the case reads problem → result first */}
                  <details className="group mt-3 md:hidden">
                    <summary className="hand flex cursor-pointer list-none items-center gap-2 text-[16px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                      <span aria-hidden className="grid h-6 w-6 place-items-center rounded-full border-[1.5px] border-ink bg-t-sun text-[14px] leading-none transition-transform group-open:rotate-45">+</span>
                      How I did it
                    </summary>
                    <p className="mt-2 text-body leading-relaxed text-ink-soft">{p.story.did}</p>
                  </details>
                </Reveal>
                <Reveal delay={80}>
                  {p.outcome.length > 0 && (
                    <dl className="mt-6 grid gap-2 md:mt-7 md:gap-3" style={{ gridTemplateColumns: `repeat(${p.outcome.length}, minmax(0, 1fr))` }}>
                      {p.outcome.map((o, k) => (
                        <div key={o.label} className={`note ${STATS[k % 3]} ${k % 2 ? "rotate-[1.2deg]" : "-rotate-[1deg]"} px-3 py-3 md:px-4 md:py-4`}>
                          <dt className="sr-only">{o.label}</dt>
                          <dd className="display text-stat !leading-none tabular-nums">{o.value}</dd>
                          <dd className="hand mt-1.5 text-[13px] leading-snug font-semibold text-ink/75">{o.label}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
                  {p.links && (
                    <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                      {p.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="hand text-[16px] font-bold text-ink underline decoration-signal decoration-wavy decoration-2 underline-offset-4">
                          {l.label} ↗
                        </a>
                      ))}
                    </p>
                  )}
                </Reveal>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-24 md:mt-40">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            Also built, for the joy of it
          </p>
          <ul className="phone-rail mt-3 grid gap-5 md:mt-6 md:grid-cols-3 md:gap-5">
            {sideProjects.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 70} className={`card ${TINTS[(i + 1) % 3]} group relative flex flex-col p-5 pt-7 md:p-7 md:pt-8`}>
                <span className={`made-note note hand ${STATS[i % 3]} ${i % 2 ? "rotate-[2.5deg]" : "-rotate-[3deg]"}`}>{s.made}</span>
                <a href={s.href} target="_blank" rel="noreferrer" className="mt-2 block after:absolute after:inset-0 after:content-['']">
                  <h3 className="display text-[26px] !leading-none md:text-[30px]">
                    {s.name}
                    <span aria-hidden className="ml-1.5 inline-block text-signal transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-12">
                      ↗
                    </span>
                  </h3>
                  <p className="mt-3 text-small leading-relaxed text-ink-soft">{s.note}</p>
                </a>
                {"demo" in s && (
                  <a href={s.demo} target="_blank" rel="noreferrer" className="hand relative z-10 mt-4 inline-block self-start text-[15px] font-bold text-signal-ink underline decoration-2 decoration-wavy underline-offset-4">
                    Live demo ↗
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
