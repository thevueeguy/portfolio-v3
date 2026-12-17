"use client";

import { useRef, useState } from "react";
import { profile } from "@/content/profile";
import { portfolios, CURRENT_PORTFOLIO } from "@/content/projects";
import Haiku from "@/shared/Haiku";
import { found, GEMS } from "@/worlds/hanabi/lib/fx";
import { useSignal } from "@/worlds/hanabi/lib/store";
import Stage3D from "../Stage3D";
import Reveal from "../Reveal";
import Cut from "../Cut";
import Kasumi from "../art/Kasumi";
import Kitsune from "../art/Kitsune";
import Seal from "../art/Seal";
import Gem from "../fx/Gem";

// Each portfolio is a volume of the same series
const VOL = { v1: "第一巻", v2: "第二巻", v3: "第三巻" } as const;

/** The last scene: "next episode" (次回予告). A gate to whatever we make next. */
export default function Contact() {
  const section = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const have = useSignal(found).length;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" ref={section} className="relative overflow-hidden px-(--gutter) pt-[calc(var(--section-y)*0.6)] md:pt-(--section-y)">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-center gap-4 md:grid-cols-12 md:gap-10">
          <div className="relative md:order-2 md:col-span-7">
            <Stage3D
              kind="portal"
              track={section}
              label="A torii gate assembling in front of a setting sun, with sakura petals that blow away from your pointer."
              className="h-(--stage-contact) w-full"
              backdrop={
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  <div className="speedlines absolute inset-0 opacity-70" />
                  <Kasumi className="absolute bottom-[14%] left-[-4%] w-[46%]" />
                  <Kasumi className="absolute top-[10%] right-[-2%] w-[34%]" flip />
                </div>
              }
            />
            <Gem id="gate" className="absolute top-[16%] left-[18%]" size={15} />
          </div>
          <div className="relative z-10 md:order-1 md:col-span-5">
            <Reveal as="p" className="ep">
              <b>次回予告</b>
              <span>Next episode</span>
            </Reveal>
            <Reveal as="h2" delay={60} className="display mt-4 text-h2 md:mt-6">
              Let&apos;s make something <Cut text="legendary." delay={220} />
            </Reveal>
            <Reveal as="p" delay={120} className="mt-6 max-w-[40ch] text-lead leading-relaxed text-ink-soft">
              Got a product that deserves a great interface, or a hard frontend problem? I&apos;d love to hear about it.
            </Reveal>
            <Reveal delay={180} className="mt-8 flex flex-wrap items-center gap-3 md:gap-4">
              <button type="button" onClick={copy} className="group btn max-w-full">
                <span className="roll min-w-0">
                  <span className="truncate">{copied ? "Copied ✓" : "Copy email"}</span>
                  <span aria-hidden className="truncate normal-case">
                    {copied ? "Copied ✓" : profile.email}
                  </span>
                </span>
              </button>
              <a href={profile.resumeUrl} className="btn btn-ink">
                Résumé
                <span aria-hidden>↓</span>
              </a>
            </Reveal>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? "Email copied to clipboard" : ""}
            </span>
            <p className="mt-5 text-small text-ink-soft">
              or write to <a href={`mailto:${profile.email}`} className="font-bold text-ink underline decoration-blood decoration-2 underline-offset-4">{profile.email}</a>
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="chip chip-link">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <footer className="relative mt-20 border-t-[3px] border-ink md:mt-28">
        {/* The series so far: every version of this site, each a volume */}
        <Reveal className="mx-auto grid max-w-[1440px] gap-6 pt-8 md:grid-cols-12 md:items-center md:gap-10 md:pt-10 md:pr-16">
          <div className="md:col-span-7">
            <p className="ep">
              <b>既刊</b>
              <span>The series so far · this site, three times over</span>
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {portfolios.map((v) =>
                v.id === CURRENT_PORTFOLIO ? (
                  <li key={v.id} className="panel vol-here relative px-4 py-3" style={{ ["--panel-shadow" as string]: "var(--blood)" }}>
                    <span className="mincho block text-[13px] text-blood">{VOL[v.id]} · 本作</span>
                    <span className="display mt-1 block text-[22px] !leading-none">{v.name}</span>
                    <span className="mt-1.5 block text-[10px] font-bold tracking-[0.2em] text-ink-soft">NOW READING</span>
                  </li>
                ) : (
                  <li key={v.id}>
                    <a href={v.href} target="_blank" rel="noreferrer" className="panel group block px-4 py-3 transition-transform duration-200 hover:-translate-y-0.5">
                      <span className="mincho block text-[13px] text-ink-soft">{VOL[v.id]}</span>
                      <span className="display mt-1 block text-[22px] !leading-none">
                        {v.name}{" "}
                        <span aria-hidden className="inline-block text-blood transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          ↗
                        </span>
                      </span>
                      <span className="mt-1.5 block text-[10px] font-bold tracking-[0.2em] text-ink-soft uppercase">{v.started}</span>
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
          <Haiku world="hanabi" className="md:col-span-5" lineClassName="mincho text-[19px] font-bold leading-[1.35] md:text-[21px]" lastLineClassName="text-blood" />
        </Reveal>
        <div className="mx-auto mt-10 flex max-w-[1440px] flex-col gap-6 border-t-2 border-ink/15 py-8 md:flex-row md:items-end md:justify-between md:pt-10 md:pb-28">
          <div className="flex items-end gap-4">
            <p className="font-[family-name:var(--font-brush)] text-[46px] leading-none whitespace-nowrap text-ink md:text-[72px]">つづく…</p>
            <p className="pb-2 font-[family-name:var(--font-display)] text-[14px] tracking-[0.2em] text-ink-soft uppercase">To be continued</p>
          </div>
          <div className="space-y-1.5 text-small text-ink-soft md:text-right">
            <p>
              <span className="jp text-blood">七宝</span> Seven treasures are hidden on this page.{" "}
              <span className="font-bold text-ink tabular-nums">
                {have}/{GEMS.length}
              </span>{" "}
              found.
            </p>
            <p>
              Designed &amp; built by <span className="font-bold text-ink">{profile.name}</span> · © {new Date().getFullYear()}
            </p>
          </div>
        </div>
        <div className="kitsune-peek">
          <Kitsune className="h-full w-full" />
          <Gem id="footer" className="absolute top-[52%] left-[43%]" size={13} />
        </div>
        <Seal text="感謝" size={44} className="absolute top-6 right-0 hidden md:inline-grid" />
      </footer>
    </section>
  );
}
