import { projects, sideProjects } from "@/content/projects";
import SectionHead from "./SectionHead";
import Stage3D from "../Stage3D";
import Reveal from "../Reveal";

/** 01: Build. Each project is represented by an object that acts out its idea. */
export default function Work() {
  return (
    <section id="work" className="relative px-[var(--gutter)] py-28 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          index="01"
          stage="Build"
          title={
            <>
              Selected work, <em className="text-blueprint">as objects</em>
              <br className="hidden md:block" /> you can poke.
            </>
          }
          intro="Each project below is represented by a small machine that demonstrates its core idea. Move your pointer over it to see what the work actually did."
        />
        <div className="flex flex-col gap-24 md:gap-36">
          {projects.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
              <div className={`md:col-span-5 ${i % 2 ? "md:order-2" : ""}`}>
                <Reveal>
                  <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
                    <span className="text-blueprint">{p.index}</span>
                    {p.kicker}
                    <span className="text-ink/30">·</span>
                    {p.year}
                  </p>
                  <h3 className="mt-4 font-display text-[clamp(32px,3.6vw,52px)] leading-[1] tracking-[-0.01em]">{p.title}</h3>
                  <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft">{p.summary}</p>
                </Reveal>
                <Reveal delay={80}>
                  <dl className="mt-8 grid grid-cols-3 border-y border-ink/10">
                    {p.outcome.map((o) => (
                      <div key={o.label} className="border-r border-ink/10 py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-4">
                        <dt className="sr-only">{o.label}</dt>
                        <dd className="font-display text-[34px] leading-none tabular-nums">{o.value}</dd>
                        <dd className="mt-1.5 text-[13px] text-ink-soft">{o.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 text-[13px] text-ink-soft">
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink">{p.role}</span>
                    <span className="mx-2 text-ink/30">/</span>
                    {p.stack.join(" · ")}
                  </p>
                </Reveal>
              </div>
              <div className={`md:col-span-7 ${i % 2 ? "md:order-1" : ""}`}>
                <figure className="reg relative overflow-hidden rounded-[18px] border border-ink/10 bg-card">
                  <Stage3D kind={p.object} label={`${p.kicker} demo: ${p.hint}`} className="h-[340px] w-full md:h-[460px]" />
                  <figcaption className="flex items-center gap-2.5 border-t border-ink/10 px-5 py-3.5 text-[13px] text-ink-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink">Try it</span>
                    {p.hint}
                  </figcaption>
                </figure>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-24 md:mt-36">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-soft">
            <span className="text-blueprint">01.4</span>
            Also built
          </p>
          <ul className="mt-6 grid border-t border-ink/15 md:grid-cols-3">
            {sideProjects.map((s, i) => (
              <Reveal
                as="li"
                key={s.name}
                delay={i * 60}
                className="border-b border-ink/15 py-6 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0"
              >
                <a href={s.href} target="_blank" rel="noreferrer" className="group block">
                  <h3 className="font-display text-[28px] leading-[1.05] transition-colors duration-150 group-hover:text-signal">
                    {s.name} <span aria-hidden className="text-[18px]">↗</span>
                  </h3>
                  <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-ink-soft">{s.note}</p>
                </a>
                {"demo" in s && (
                  <a href={s.demo} target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-[11px] uppercase tracking-[0.06em] text-blueprint hover:text-signal">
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
