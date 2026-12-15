"use client";

import { useRef } from "react";
import { profile } from "@/content/profile";
import { layers } from "@/content/skills";
import { activeLayer, useSignal } from "@/lib/store";
import Stage3D from "../Stage3D";
import Scramble from "../Scramble";
import AssembleCaption from "../AssembleCaption";

/**
 * 00: Blueprint. A tall section with a pinned stage: scrolling through it
 * assembles the exploded interface into one finished screen.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  return (
    <section id="top" ref={section} className="relative h-[200vh]">
      <div className="drafting pointer-events-none absolute inset-x-0 top-0 h-[120vh]" aria-hidden />
      <div className="sticky top-0 flex h-[100svh] flex-col px-[var(--gutter)] pt-20 pb-6 md:pt-24 md:pb-10">
        <div className="mx-auto grid w-full max-w-[1400px] flex-1 content-center items-center gap-4 md:grid-cols-12 md:gap-8">
          {/* Words */}
          <div className="relative z-10 md:col-span-5">
            <p className="mb-5 flex items-center md:mb-7 gap-3 font-mono text-[11px] uppercase tracking-[0.08em]">
              <span className="text-blueprint">00</span>
              <span className="h-px w-8 bg-blueprint/50" />
              <Scramble text="Blueprint" className="text-ink-soft" delay={200} />
            </p>
            <h1 className="font-display text-[clamp(44px,7.4vw,112px)] leading-[0.9] tracking-[-0.015em]">
              Interfaces,
              <br />
              built <em className="text-blueprint">layer</em>
              <br />
              by <em className="text-blueprint">layer.</em>
            </h1>
            <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-ink-soft md:mt-7 md:text-[17px]">
              I&apos;m {profile.shortName}, a {profile.role.toLowerCase()}. {profile.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
              <a
                href="#work"
                className="group rounded-full bg-signal px-5 py-2.5 text-[15px] text-white transition-[scale] duration-150 active:scale-[0.97]"
              >
                <span className="roll">
                  <span>See the work</span>
                  <span aria-hidden>See the work</span>
                </span>
              </a>
              <a
                href="#contact"
                className="rounded-full border border-ink/15 bg-card px-5 py-2.5 text-[15px] transition-[border-color,scale] duration-150 hover:border-ink/40 active:scale-[0.97]"
              >
                Get in touch
              </a>
            </div>
            <p className="mt-8 hidden items-center gap-2 font-mono md:flex text-[11px] uppercase tracking-[0.06em] text-ink-soft">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-signal/60 motion-reduce:animate-none" />
                <span className="relative h-2 w-2 rounded-full bg-signal" />
              </span>
              {profile.availability}
            </p>
          </div>

          {/* Exploded interface + its legend */}
          <div className="relative md:col-span-7">
            <Stage3D
              kind="hero"
              track={section}
              label="An interface shown as five exploded layers: grid, layout, components, type and interaction. It assembles into one screen as you scroll."
              className="h-[34svh] w-full md:h-[68svh]"
            />
            <LayerLegend />
          </div>
        </div>

        <p className="dim mx-auto w-full max-w-[1400px]">
          <AssembleCaption track={section} />
        </p>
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
              onMouseEnter={() => activeLayer.set(idx)}
              onMouseLeave={() => activeLayer.set(-1)}
              onFocus={() => activeLayer.set(idx)}
              onBlur={() => activeLayer.set(-1)}
              className={`flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-left font-mono text-[11px] uppercase tracking-[0.06em] transition-colors duration-150 ${
                on ? "text-signal" : "text-ink-soft"
              }`}
            >
              <span className={`h-px transition-[width,background-color] duration-200 ${on ? "w-10 bg-signal" : "w-5 bg-ink/25"}`} />
              <span className={on ? "text-signal" : "text-blueprint"}>{l.id}</span>
              {l.name}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
