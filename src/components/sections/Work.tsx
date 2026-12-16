import { projects, sideProjects } from "@/content/projects";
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
          intro="Three pieces of work, each told through a tiny interactive scene. Hover over one (or just watch it on your phone) to see what the work actually did."
        />

        <div className="flex flex-col gap-20 md:gap-36">
          {projects.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-6 md:grid-cols-12 md:gap-14">
              <div className={`md:col-span-7 ${i % 2 ? "md:order-1" : "md:order-2"}`}>
                <figure className="card relative overflow-hidden">
                  <span aria-hidden className="absolute top-4 left-5 z-10 text-tiny font-bold tabular-nums text-ink-soft md:top-5 md:left-6">
                    {p.index.replace("01.", "0")}
                  </span>
                  <Stage3D kind={p.object} label={`${p.kicker} demo: ${p.hint}`} className="h-(--stage-work) w-full" />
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
                  <p className="mt-4 max-w-[52ch] text-body leading-relaxed text-ink-soft">{p.summary}</p>
                </Reveal>
                <Reveal delay={80}>
                  <dl className="mt-6 grid grid-cols-3 gap-2 md:mt-8 md:gap-3">
                    {p.outcome.map((o) => (
                      <div key={o.label} className="rounded-(--radius-sm) border border-line bg-card/60 px-3 py-3 md:px-4 md:py-4">
                        <dt className="sr-only">{o.label}</dt>
                        <dd className="display text-stat !leading-none tabular-nums">{o.value}</dd>
                        <dd className="mt-1.5 text-tiny leading-snug text-ink-soft">{o.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s} className="chip">
                        {s}
                      </li>
                    ))}
                  </ul>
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
          <ul className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
            {sideProjects.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 70} className="card group relative p-5 transition-[translate] duration-300 hover:-translate-y-1 md:p-7">
                <a href={s.href} target="_blank" rel="noreferrer" className="block after:absolute after:inset-0 after:content-['']">
                  <h3 className="display text-[26px] !leading-none md:text-[30px]">
                    {s.name}
                    <span aria-hidden className="ml-1.5 inline-block text-signal transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </h3>
                  <p className="mt-3 text-small leading-relaxed text-ink-soft">{s.note}</p>
                </a>
                {"demo" in s && (
                  <a href={s.demo} target="_blank" rel="noreferrer" className="relative z-10 mt-4 inline-block text-small font-semibold text-signal underline-offset-4 hover:underline">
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
