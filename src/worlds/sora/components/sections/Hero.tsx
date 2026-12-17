"use client";

import { useRef } from "react";
import { profile } from "@/content/profile";
import { layers } from "@/content/skills";
import { activeLayer, pinLayer, useSignal } from "@/worlds/sora/lib/store";
import Stage3D from "../Stage3D";
import AssembleCaption from "../AssembleCaption";

/**
 * The opening scene. A tall section with a pinned stage: scrolling through it
 * assembles the exploded interface into one finished screen, under an anime
 * sky (day) or a starry neon night.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  return (
    <section id="top" ref={section} className="relative h-(--hero-scroll)">
      <div className="hero-sky pointer-events-none absolute inset-x-0 top-0 h-[130vh]" aria-hidden />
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
            <p className="eyebrow rounded-2xl border border-line lg:rounded-full bg-card/60 py-1.5 pr-3.5 pl-2 backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-signal/50 motion-reduce:animate-none" />
                <span className="eyebrow-dot relative !h-2.5 !w-2.5" />
              </span>
              <span>
                Hi, I&apos;m <span className="text-ink">{profile.shortName}</span>
                <span className="hidden lg:inline"> · </span>
                <br className="lg:hidden" />
                {profile.role} at {profile.company}
              </span>
            </p>
            <h1 className="display mt-4 text-hero tracking-[-0.03em] md:mt-6">
              Interfaces
              <br />
              that feel <span className="accent">alive.</span>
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
              <a href={profile.resumeUrl} className="px-1.5 text-small font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4">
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
            />
            <LayerLegend />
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
              className={`flex w-full items-center gap-2.5 rounded-full py-1.5 pr-3.5 pl-2 text-left text-small font-semibold transition-[background-color,color,translate] duration-200 ${
                on ? "-translate-x-1.5 bg-card text-ink shadow-[0_8px_24px_-12px_rgb(var(--shadow)/0.4)]" : "text-ink-soft"
              }`}
            >
              <span
                className={`grid h-6 w-6 place-items-center rounded-full text-[11px] tabular-nums transition-colors duration-200 ${
                  on ? "text-white" : "bg-card/70 text-ink-soft"
                }`}
                style={on ? { background: "var(--grad)" } : undefined}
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
