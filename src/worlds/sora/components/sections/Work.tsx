import { projects, sideProjects, storySteps } from "@/content/projects";
import SectionHead from "./SectionHead";
import Stage3D from "../Stage3D";
import Reveal from "../Reveal";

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
                <figure className="card relative overflow-hidden">
                  {p.shot ? (
                    <>
                      <div aria-hidden className="flex items-center gap-1.5 border-b border-line px-4 py-2.5 md:px-5">
                        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                        <span className="ml-3 text-tiny font-bold tabular-nums text-ink-soft">{p.index.replace("01.", "0")}</span>
                      </div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.shot.src} alt={p.shot.alt} width={p.shot.width} height={p.shot.height} loading="lazy" decoding="async" className="block h-auto w-full" />
                    </>
                  ) : (
                    <>
                      <span aria-hidden className="absolute top-4 left-5 z-10 text-tiny font-bold tabular-nums text-ink-soft md:top-5 md:left-6">
                        {p.index.replace("01.", "0")}
                      </span>
                      <Stage3D kind={p.object!} label={`${p.kicker} demo: ${p.hint}`} className="h-(--stage-work) w-full" />
                    </>
                  )}
                  <figcaption className="flex items-start gap-2.5 border-t border-line px-5 py-3.5 text-small text-ink-soft md:items-center md:px-6">
                    <span className="mt-[3px] grid h-5 w-5 flex-none place-items-center rounded-full text-[10px] text-white md:mt-0" style={{ background: "var(--grad)" }} aria-hidden>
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
                      <div key={k} className={`grid gap-0.5 lg:grid-cols-[104px_1fr] lg:gap-4 ${k === "did" ? "max-md:hidden" : ""}`}>
                        <dt className="pt-[3px] text-tiny font-bold tracking-[0.1em] text-ink uppercase">{label}</dt>
                        <dd className="max-w-[56ch] text-body leading-relaxed text-ink-soft">{p.story[k]}</dd>
                      </div>
                    ))}
                  </dl>
                  {/* Phones: the how folds away, so the case reads problem → result first */}
                  <details className="group mt-3 md:hidden">
                    <summary className="flex cursor-pointer list-none items-center gap-2 text-tiny font-bold tracking-[0.1em] text-ink uppercase [&::-webkit-details-marker]:hidden">
                      <span aria-hidden className="grid h-5 w-5 place-items-center rounded-full border border-line text-[13px] leading-none transition-transform group-open:rotate-45">+</span>
                      How I did it
                    </summary>
                    <p className="mt-2 text-body leading-relaxed text-ink-soft">{p.story.did}</p>
                  </details>
                </Reveal>
                <Reveal delay={80}>
                  {p.outcome.length > 0 && (
                    <dl className="mt-6 grid gap-2 md:mt-7 md:gap-3" style={{ gridTemplateColumns: `repeat(${p.outcome.length}, minmax(0, 1fr))` }}>
                      {p.outcome.map((o) => (
                        <div key={o.label} className="rounded-(--radius-sm) border border-line bg-card/60 px-3 py-3 md:px-4 md:py-4">
                          <dt className="sr-only">{o.label}</dt>
                          <dd className="display text-stat !leading-none tabular-nums">{o.value}</dd>
                          <dd className="mt-1.5 text-tiny leading-snug text-ink-soft">{o.label}</dd>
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
                        <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-small font-semibold text-signal-ink underline decoration-2 underline-offset-4 hover:decoration-signal">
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
          <ul className="phone-rail mt-3 grid gap-3 md:mt-6 md:grid-cols-3 md:gap-4">
            {sideProjects.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 70} className="card group relative flex flex-col p-5 transition-[translate] duration-300 hover:-translate-y-1 md:p-7">
                <p className="made">{s.made}</p>
                <a href={s.href} target="_blank" rel="noreferrer" className="mt-3 block after:absolute after:inset-0 after:content-['']">
                  <h3 className="display text-[26px] !leading-none md:text-[30px]">
                    {s.name}
                    <span aria-hidden className="ml-1.5 inline-block text-signal transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </h3>
                  <p className="mt-3 text-small leading-relaxed text-ink-soft">{s.note}</p>
                </a>
                {"demo" in s && (
                  <a href={s.demo} target="_blank" rel="noreferrer" className="relative z-10 mt-4 inline-block self-start text-small font-semibold text-signal-ink underline-offset-4 hover:underline">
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
