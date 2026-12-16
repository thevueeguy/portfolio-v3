import { projects, sideProjects, portfolios, CURRENT_PORTFOLIO } from "@/content/projects";
import Haiku from "@/shared/Haiku";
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
          intro="Three pieces of work, each told through a tiny interactive scene. Hover over one (or just watch it on your phone) to see what the work actually did."
        />

        <div className="flex flex-col gap-20 md:gap-36">
          {projects.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-6 md:grid-cols-12 md:gap-14">
              <div className={`md:col-span-7 ${i % 2 ? "md:order-1" : "md:order-2"}`}>
                <figure className={`card ${TINTS[i % 3]} relative`}>
                  <span aria-hidden className={`tape -top-3.5 ${i % 2 ? "right-10 rotate-[4deg]" : "left-10 -rotate-[5deg]"}`} style={{ "--tape": i % 2 ? "var(--sky)" : "var(--signal)" } as React.CSSProperties} />
                  <span aria-hidden className="hand absolute top-4 left-5 z-10 text-[22px] font-bold tabular-nums text-ink md:top-5 md:left-6 md:text-[26px]">
                    {p.index.replace("01.", "0")}
                  </span>
                  <div className="overflow-hidden rounded-t-[inherit]">
                    <Stage3D
                      kind={p.object}
                      label={`${p.kicker} demo: ${p.hint}`}
                      className="h-(--stage-work) w-full"
                      swatch={{ colors: SWATCH[p.object] ?? ["var(--sun)", "var(--signal)"], seed: 11 + i * 5, angle: i % 2 ? 18 : -20, size: [0.8, 0.78] }}
                    />
                  </div>
                  <figcaption className="hand flex items-start gap-2.5 border-t-2 border-dashed border-ink/25 px-5 py-3.5 text-[15px] font-semibold text-ink-soft md:items-center md:px-6 md:text-[16px]">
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
                  <p className="mt-4 max-w-[52ch] text-body leading-relaxed text-ink-soft">{p.summary}</p>
                </Reveal>
                <Reveal delay={80}>
                  <dl className="mt-6 grid grid-cols-3 gap-2 md:mt-8 md:gap-3">
                    {p.outcome.map((o, k) => (
                      <div key={o.label} className={`note ${STATS[k % 3]} ${k % 2 ? "rotate-[1.2deg]" : "-rotate-[1deg]"} px-3 py-3 md:px-4 md:py-4`}>
                        <dt className="sr-only">{o.label}</dt>
                        <dd className="display text-stat !leading-none tabular-nums">{o.value}</dd>
                        <dd className="hand mt-1.5 text-[13px] leading-snug font-semibold text-ink/75">{o.label}</dd>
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
          <ul className="mt-6 grid gap-5 md:grid-cols-3 md:gap-5">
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
                  <a href={s.demo} target="_blank" rel="noreferrer" className="hand relative z-10 mt-4 inline-block self-start text-[15px] font-bold text-signal underline decoration-2 decoration-wavy underline-offset-4">
                    Live demo ↗
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-20 md:mt-32">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            And this site, three times over
          </p>
          <p className="mt-3 max-w-[60ch] text-small leading-relaxed text-ink-soft">
            Every portfolio I&apos;ve built is still online. Each one links to the other two, and leaves a haiku where its own link would be.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-5">
            {portfolios.map((v, i) =>
              v.id === CURRENT_PORTFOLIO ? (
                <Reveal as="li" key={v.id} delay={i * 70} className="relative">
                  <div className="note here-note relative flex h-full flex-col bg-t-sun p-5 pt-7 md:p-7 md:pt-8">
                    <span aria-hidden className="tape -top-4 left-1/2 -ml-14 -rotate-[4deg]" style={{ "--tape": "var(--sky)" } as React.CSSProperties} />
                    <p className="hand text-[15px] font-semibold text-ink/70">{v.started}</p>
                    <h3 className="display mt-1.5 text-[26px] !leading-none md:text-[30px]">{v.name}</h3>
                    <Haiku
                      world="rakugaki"
                      className="mt-4 flex-1"
                      lineClassName="hand text-[22px] font-semibold leading-[1.3] text-ink md:text-[24px]"
                      lastLineClassName="here-last"
                    />
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {v.stack.map((t) => (
                        <li key={t} className="chip !bg-card">{t}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="here-doodle hand" aria-hidden>
                    <svg viewBox="0 0 80 60" className="here-arrow">
                      <path d="M70 6 C 54 10, 30 14, 22 40" />
                      <path d="M12 30 L 21 43 L 32 33" />
                    </svg>
                    you are here!
                  </p>
                </Reveal>
              ) : (
                <Reveal as="li" key={v.id} delay={i * 70} className={`card ${TINTS[(i + 2) % 3]} group relative flex flex-col p-5 md:p-7`}>
                  <p className="hand text-[15px] font-semibold text-ink-soft">{v.started}</p>
                  <a href={v.href} target="_blank" rel="noreferrer" className="mt-1.5 block flex-1 after:absolute after:inset-0 after:content-['']">
                    <h3 className="display text-[26px] !leading-none md:text-[30px]">
                      {v.name}
                      <span aria-hidden className="ml-1.5 inline-block text-signal transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-12">
                        ↗
                      </span>
                    </h3>
                    <p className="mt-3 text-small leading-relaxed text-ink-soft">{v.note}</p>
                  </a>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {v.stack.map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                </Reveal>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
