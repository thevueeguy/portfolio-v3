import { projects, sideProjects, portfolios, CURRENT_PORTFOLIO } from "@/content/projects";
import Haiku from "@/shared/Haiku";
import Seal from "../art/Seal";
import SectionHead from "./SectionHead";
import Stage3D from "../Stage3D";
import Reveal from "../Reveal";
import Enso from "../art/Enso";
import Gem from "../fx/Gem";

const NUM = ["壱", "弐", "参"];
// A katakana sound effect for each scene, lettered onto the panel
const SFX = [
  { text: "ガシャン", sub: "gashan · snapping into line" },
  { text: "シュン", sub: "shun · a whoosh of speed" },
  { text: "ザワザワ", sub: "zawa zawa · many voices at once" },
];
const SHADOW = ["var(--blood)", "var(--orange)", "var(--ink)"];
// Each portfolio is a volume of the same series
const VOL = { v1: "第一巻", v2: "第二巻", v3: "第三巻" } as const;

/** Episode 02. Each project is a manga panel with a small scene that acts out what the work did. */
export default function Work() {
  return (
    <section id="work" className="relative px-(--gutter) py-(--section-y)">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead
          ep="02"
          epJp="第弐話"
          label="Work"
          jp="作品"
          title={<>Things I&apos;ve</>}
          cut="crafted."
          intro="Three pieces of work, each told through a tiny interactive scene. Hover over one (or just watch it on your phone) to see what the work actually did."
        />

        <div className="flex flex-col gap-24 md:gap-40">
          {projects.map((p, i) => (
            <article key={p.slug} className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
              <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : "md:order-1"}`}>
                <Reveal as="figure" className="relative">
                  <div className="panel relative" style={{ ["--panel-shadow" as string]: SHADOW[i % 3] }}>
                    <div className="relative overflow-hidden">
                      <Stage3D
                        kind={p.object}
                        label={`${p.kicker} demo: ${p.hint}`}
                        className="h-(--stage-work) w-full"
                        backdrop={
                          <div aria-hidden className="pointer-events-none absolute inset-0">
                            <div className={`absolute inset-0 ${i === 1 ? "speedlines-h" : "speedlines"}`} />
                            <div className="halftone-fade absolute inset-0" />
                            {i !== 1 && <Enso id={`work-enso-${i}`} className="center-abs aspect-square w-[min(78%,420px)] opacity-25" seed={20 + i * 3} color="var(--ink)" />}
                          </div>
                        }
                      />
                    </div>
                    <span aria-hidden className="panel-tag">
                      <span className="jp text-[22px] leading-none md:text-[28px]">{NUM[i]}</span>
                      <span className="mt-1 text-[10px] font-bold tracking-[0.2em]">CASE</span>
                    </span>
                    <figcaption className="panel-caption">
                      <span aria-hidden className="text-blood">▶</span>
                      {p.hint}
                    </figcaption>
                  </div>
                  <span aria-hidden className={`sfx sfx-pop absolute -top-7 -right-2 text-[clamp(34px,6vw,64px)] md:-top-10 md:-right-6 ${i % 2 ? "rotate-[-7deg]" : "rotate-[8deg]"}`} title={SFX[i].sub}>
                    {SFX[i].text}
                  </span>
                  {i === 0 && <Gem id="work" className="absolute -bottom-3 left-[38%] z-10" size={15} />}
                </Reveal>
              </div>

              <div className={`md:col-span-5 ${i % 2 ? "md:order-1" : "md:order-2"}`}>
                <Reveal>
                  <p className="ep">
                    <b>{p.kicker}</b>
                    <span className="tabular-nums">{p.year}</span>
                  </p>
                  <h3 className="display mt-4 text-h3 !leading-[0.95]">{p.title}</h3>
                  <p className="mt-5 max-w-[52ch] text-body leading-relaxed text-ink-soft">{p.summary}</p>
                </Reveal>
                <Reveal delay={90}>
                  <dl className="mt-7 grid grid-cols-3 gap-2.5 md:mt-9 md:gap-3">
                    {p.outcome.map((o, k) => (
                      <div key={o.label} className="stat">
                        <dt className="sr-only">{o.label}</dt>
                        <dd className="display text-stat !leading-none text-blood tabular-nums">{o.value}</dd>
                        <dd className="mt-2 text-[12px] leading-snug font-bold text-ink-soft md:text-[13px]">{o.label}</dd>
                        <span aria-hidden className="stat-n jp">{NUM[k]}</span>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s}>
                        <span className="chip">{s}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </article>
          ))}
        </div>

        {/* Side stories */}
        <div className="mt-28 md:mt-44">
          <Reveal className="flex flex-wrap items-end gap-x-5 gap-y-2">
            <p className="ep">
              <b>外伝</b>
              <span>Side stories · built for the joy of it</span>
            </p>
            <Gem id="side" size={14} />
          </Reveal>
          <ul className="mt-8 grid gap-5 md:grid-cols-3 md:gap-6">
            {sideProjects.map((s, i) => (
              <Reveal as="li" key={s.name} delay={i * 80} className="panel side group flex flex-col" >
                <div className="side-head">
                  <span className="jp text-[13px]">外伝 {NUM[i]}</span>
                  <span className="ichimatsu side-pat" aria-hidden />
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <p className="narr self-start text-[12px] font-bold tracking-[0.04em] md:text-[13px]">
                    <span className="text-blood">⏱</span> {s.made}
                  </p>
                  <h3 className="display mt-4 text-[30px] !leading-[0.95] md:text-[34px]">
                    <a href={s.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">
                      {s.name}
                    </a>
                    <span aria-hidden className="ml-2 inline-block text-blood transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </h3>
                  <p className="mt-3 flex-1 text-small leading-relaxed text-ink-soft">{s.note}</p>
                  {"demo" in s && (
                    <a href={s.demo} target="_blank" rel="noreferrer" className="relative z-10 mt-4 self-start text-small font-bold text-blood underline decoration-2 underline-offset-4 hover:decoration-orange">
                      Live demo ↗
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* The series so far: every version of this site */}
        <div className="mt-24 md:mt-36">
          <Reveal>
            <p className="ep">
              <b>既刊</b>
              <span>The series so far · this site, three times over</span>
            </p>
            <p className="mt-4 max-w-[60ch] text-small leading-relaxed text-ink-soft">
              Every portfolio I&apos;ve built is still online. Each one links to the other two, and leaves a haiku where its own link would be.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-6 md:grid-cols-3 md:gap-6">
            {portfolios.map((v, i) =>
              v.id === CURRENT_PORTFOLIO ? (
                <Reveal as="li" key={v.id} delay={i * 80} className="panel vol-here relative flex flex-col">
                  <div className="side-head !bg-blood">
                    <span className="jp text-[13px]">{VOL[v.id]} · 本作</span>
                    <span className="text-[11px] font-bold tracking-[0.2em]">NOW READING</span>
                  </div>
                  <div className="relative flex flex-1 flex-col p-5 md:p-6">
                    <div className="halftone-fade pointer-events-none absolute inset-0 opacity-60" aria-hidden />
                    <p className="ep relative !text-[11px]">
                      <b>{v.started}</b>
                    </p>
                    <h3 className="display relative mt-3 text-[30px] !leading-[0.95] md:text-[34px]">{v.name}</h3>
                    <Haiku
                      world="hanabi"
                      className="relative mt-4 flex-1"
                      lineClassName="mincho text-[20px] font-bold leading-[1.35] md:text-[22px]"
                      lastLineClassName="text-blood"
                    />
                    <ul className="relative mt-5 flex flex-wrap gap-1.5">
                      {v.stack.map((t) => (
                        <li key={t}>
                          <span className="chip">{t}</span>
                        </li>
                      ))}
                    </ul>
                    <Seal text="現在地" size={64} stamp className="absolute top-4 right-4 md:top-5 md:right-5" />
                  </div>
                </Reveal>
              ) : (
                <Reveal as="li" key={v.id} delay={i * 80} className="panel side group flex flex-col">
                  <div className="side-head">
                    <span className="jp text-[13px]">{VOL[v.id]}</span>
                    <span className="ichimatsu side-pat" aria-hidden />
                  </div>
                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <p className="ep !text-[11px]">
                      <b>{v.started}</b>
                    </p>
                    <h3 className="display mt-3 text-[30px] !leading-[0.95] md:text-[34px]">
                      <a href={v.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">
                        {v.name}
                      </a>
                      <span aria-hidden className="ml-2 inline-block text-blood transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                        ↗
                      </span>
                    </h3>
                    <p className="mt-3 flex-1 text-small leading-relaxed text-ink-soft">{v.note}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {v.stack.map((t) => (
                        <li key={t}>
                          <span className="chip">{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
