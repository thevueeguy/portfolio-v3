import { projects, sideProjects, storySteps } from "@/content/projects";
import SectionHead from "./SectionHead";
import Stage3D from "../Stage3D";
import Reveal from "../Reveal";
import Enso from "../art/Enso";
import Gem from "../fx/Gem";

const NUM = ["壱", "弐", "参", "肆"];
// A katakana sound effect for each panel, lettered onto it
const SFX: Record<string, { text: string; sub: string }> = {
  shot: { text: "ジーッ", sub: "jii · staring closely" },
  system: { text: "ガシャン", sub: "gashan · snapping into line" },
  frames: { text: "シュン", sub: "shun · a whoosh of speed" },
  sync: { text: "ザワザワ", sub: "zawa zawa · many voices at once" },
};
const SHADOW = ["var(--blood)", "var(--orange)", "var(--ink)"];
// Each step of a case, with its kanji
const STEP_JP = { problem: "問", did: "行", result: "果" } as const;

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
          intro="Four pieces of work. Pahunch is open source, code and data. The other three are private company work, so a small interactive scene acts out each one instead: hover over it, or just watch on your phone."
        />

        <div className="flex flex-col gap-24 md:gap-36">
          {projects.map((p, i) => {
            const sfx = SFX[p.object ?? "shot"];
            return (
              <article key={p.slug} className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
                <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : "md:order-1"}`}>
                  <Reveal as="figure" className="relative">
                    <div className="panel relative" style={{ ["--panel-shadow" as string]: SHADOW[i % 3] }}>
                      {p.shot ? (
                        <div className="relative overflow-hidden border-b-[3px] border-ink bg-card">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.shot.src} alt={p.shot.alt} width={p.shot.width} height={p.shot.height} loading="lazy" decoding="async" className="block h-auto w-full" />
                        </div>
                      ) : (
                        <div className="relative overflow-hidden">
                          <Stage3D
                            kind={p.object!}
                            label={`${p.kicker} demo: ${p.hint}`}
                            className="h-(--stage-work) w-full"
                            backdrop={
                              <div aria-hidden className="pointer-events-none absolute inset-0">
                                <div className={`absolute inset-0 ${p.object === "frames" ? "speedlines-h" : "speedlines"}`} />
                                <div className="halftone-fade absolute inset-0" />
                                {p.object !== "frames" && <Enso id={`work-enso-${i}`} className="center-abs aspect-square w-[min(78%,420px)] opacity-25" seed={20 + i * 3} color="var(--ink)" />}
                              </div>
                            }
                          />
                        </div>
                      )}
                      <span aria-hidden className="panel-tag">
                        <span className="jp text-[22px] leading-none md:text-[28px]">{NUM[i]}</span>
                        <span className="mt-1 text-[10px] font-bold tracking-[0.2em]">CASE</span>
                      </span>
                      <figcaption className="panel-caption">
                        <span aria-hidden className="text-blood">▶</span>
                        {p.hint}
                      </figcaption>
                    </div>
                    <span aria-hidden className={`sfx sfx-pop absolute -top-7 -right-2 text-[clamp(34px,6vw,64px)] md:-top-10 md:-right-6 ${i % 2 ? "rotate-[-7deg]" : "rotate-[8deg]"}`} title={sfx.sub}>
                      {sfx.text}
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
                    <dl className="mt-5 grid gap-3.5 md:mt-6">
                      {storySteps.map(([k, label]) => (
                        <div key={k} className={`grid grid-cols-[30px_1fr] gap-3 ${k === "did" ? "max-md:hidden" : ""}`}>
                          <dt className="mincho grid h-[30px] w-[30px] place-items-center border-2 border-ink bg-card text-[17px] leading-none text-blood" title={label}>
                            {STEP_JP[k]}
                          </dt>
                          <dd className="max-w-[56ch] text-body leading-relaxed text-ink-soft">
                            <span className="mr-1.5 text-[12px] font-bold tracking-[0.12em] text-ink uppercase">{label}.</span>
                            {p.story[k]}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    {/* Phones: the how folds away, so the case reads problem → result first */}
                    <details className="group mt-3.5 md:hidden">
                      <summary className="flex cursor-pointer list-none items-center gap-3 text-[12px] font-bold tracking-[0.12em] text-ink uppercase [&::-webkit-details-marker]:hidden">
                        <span aria-hidden className="mincho grid h-[30px] w-[30px] place-items-center border-2 border-ink bg-blood text-[17px] leading-none text-on-blood">
                          {STEP_JP.did}
                        </span>
                        How I did it
                        <span aria-hidden className="text-blood transition-transform group-open:rotate-90">▶</span>
                      </summary>
                      <p className="mt-2 pl-[42px] text-body leading-relaxed text-ink-soft">{p.story.did}</p>
                    </details>
                  </Reveal>
                  <Reveal delay={90}>
                    {p.outcome.length > 0 && (
                      <dl className="mt-7 grid gap-2.5 md:mt-8 md:gap-3" style={{ gridTemplateColumns: `repeat(${p.outcome.length}, minmax(0, 1fr))` }}>
                        {p.outcome.map((o, k) => (
                          <div key={o.label} className="stat">
                            <dt className="sr-only">{o.label}</dt>
                            <dd className="display text-stat !leading-none text-blood tabular-nums">{o.value}</dd>
                            <dd className="mt-2 text-[12px] leading-snug font-bold text-ink-soft md:text-[13px]">{o.label}</dd>
                            <span aria-hidden className="stat-n jp">{NUM[k]}</span>
                          </div>
                        ))}
                      </dl>
                    )}
                    <ul className="mt-6 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => (
                        <li key={s}>
                          <span className="chip">{s}</span>
                        </li>
                      ))}
                    </ul>
                    {p.links && (
                      <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                        {p.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="text-small font-bold text-ink underline decoration-blood decoration-2 underline-offset-4 hover:decoration-orange">
                            {l.label} ↗
                          </a>
                        ))}
                      </p>
                    )}
                  </Reveal>
                </div>
              </article>
            );
          })}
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
          <ul className="phone-rail mt-5 grid gap-5 md:mt-8 md:grid-cols-3 md:gap-6">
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

      </div>
    </section>
  );
}
