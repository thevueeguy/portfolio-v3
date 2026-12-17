"use client";

import { useRef } from "react";
import { profile } from "@/content/profile";
import { layers } from "@/content/skills";
import { activeLayer, pinLayer, useSignal } from "@/worlds/rakugaki/lib/store";
import Stage3D from "../Stage3D";
import AssembleCaption from "../AssembleCaption";

/**
 * The opening scene. A tall section with a pinned stage: scrolling through it
 * assembles the exploded interface into one finished screen: pencil
 * underdrawing first, then marker colour, then ink.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  return (
    <section id="top" ref={section} className="relative h-(--hero-scroll)">
      <div className="sticky top-0 flex h-[100svh] flex-col px-(--gutter) pt-[calc(var(--nav-h)+12px)] pb-[calc(var(--dock-h)+28px)] md:pb-8">
        <span
          aria-hidden
          className="jp pointer-events-none absolute top-1/2 right-[calc(var(--gutter)*0.5)] hidden -translate-y-1/2 text-[15px] tracking-[0.5em] text-ink/25 [writing-mode:vertical-rl] xl:block"
        >
          {profile.kana}
        </span>
        {/* Phones: words on top, and the stage takes whatever height is left above the dock */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-3 md:grid md:grid-cols-12 md:content-center md:items-center md:gap-8">
          {/* Words */}
          <div className="relative z-10 md:col-span-6">
            <p className="eyebrow -rotate-1 max-[360px]:text-[13px] rounded-(--r-sketch-sm) border-[1.5px] border-ink bg-card py-1 pr-3.5 pl-2.5 text-ink-soft shadow-[2px_3px_0_0_var(--color-t-pink)]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-signal/50 motion-reduce:animate-none" />
                <span className="relative h-2.5 w-2.5 rounded-full border border-ink bg-signal" />
              </span>
              <span>
                Hi, I&apos;m <span className="text-ink">{profile.shortName}</span>
                <span className="hidden lg:inline"> · </span>
                <br className="lg:hidden" />
                {profile.role} at {profile.company}
              </span>
            </p>
            <h1 className="display mt-4 text-hero md:mt-6">
              Interfaces
              <br />
              that feel <span className="accent accent-draw" data-in="true">alive.</span>
            </h1>
            <p className="mt-4 max-w-[46ch] text-body leading-relaxed text-ink-soft md:mt-7 md:text-lead max-md:[@media(max-height:640px)]:hidden">
              {profile.taglineParts[0]}
              <span className="max-md:hidden"> {profile.taglineParts[1]}</span>
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-8 md:gap-3">
              <a href="#work" className="group btn btn-primary">
                <span className="roll">
                  <span>See my work</span>
                  <span aria-hidden>See my work</span>
                </span>
                <span aria-hidden>→</span>
              </a>
              <a href="#contact" className="btn btn-ghost max-md:hidden">
                Say hello
              </a>
              <a href={profile.resumeUrl} className="hand px-1.5 text-[17px] font-bold text-ink underline decoration-signal decoration-wavy decoration-2 underline-offset-4">
                Résumé <span className="text-ink-soft">(PDF)</span>
              </a>
            </div>
          </div>

          {/* Exploded interface + its legend */}
          <div className="relative min-h-[150px] flex-1 md:min-h-0 md:flex-none md:col-span-6">
            <Stage3D
              kind="hero"
              track={section}
              label="An interface shown as five exploded layers: grid, layout, components, type and interaction. It comes together as you scroll."
              className="h-full w-full md:h-(--stage-hero)"
              swatch={{ colors: ["var(--sun)", "var(--signal)"], seed: 3, angle: -22, size: [0.84, 0.74], offset: [-30, 10] }}
            />
            <LayerLegend />
            <p aria-hidden className="hand pointer-events-none absolute -top-2 right-[150px] hidden rotate-[-4deg] text-[17px] font-semibold text-ink-soft lg:flex lg:items-end lg:gap-1">
              psst, hover a layer
              <svg viewBox="0 0 60 40" className="h-8 w-12 translate-y-3 text-signal" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6c18-2 34 6 44 26" />
                <path d="M38 28l10 5 3-11" />
              </svg>
            </p>
          </div>
        </div>

        <AssembleCaption track={section} />
      </div>
    </section>
  );
}

/** The legend reads the same signal as the 3D stack, both ways. */
function LayerLegend() {
  const active = useSignal(activeLayer);
  return (
    <ol className="pointer-events-auto absolute top-1/2 right-0 z-30 hidden -translate-y-1/2 flex-col gap-1 lg:flex" aria-label="Layers of an interface">
      {layers.map((l, i) => {
        const idx = 4 - i; // legend is top-down, the stack is bottom-up
        const on = active === idx;
        return (
          <li key={l.id}>
            <button
              type="button"
              onMouseEnter={() => pinLayer(idx)}
              onMouseLeave={() => pinLayer(-1)}
              onFocus={() => pinLayer(idx)}
              onBlur={() => pinLayer(-1)}
              className={`flex w-full items-center gap-2.5 rounded-(--r-sketch-sm) border-[1.5px] py-1 pr-3.5 pl-1.5 text-left text-small font-semibold transition-[background-color,color,translate,box-shadow] duration-200 ${
                on ? "-translate-x-1.5 border-ink bg-card text-ink shadow-[3px_4px_0_0_var(--pop)]" : "border-transparent text-ink-soft"
              }`}
            >
              <span
                className={`hand grid h-6 w-6 place-items-center rounded-full border-[1.5px] text-[12px] font-bold tabular-nums transition-colors duration-200 ${
                  on ? "border-ink bg-signal text-on-signal" : "border-line bg-card text-ink-soft"
                }`}
              >
                {5 - i}
              </span>
              {l.name}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
