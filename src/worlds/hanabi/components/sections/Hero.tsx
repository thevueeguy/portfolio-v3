"use client";

import { useRef } from "react";
import { profile } from "@/content/profile";
import { layers } from "@/content/skills";
import { activeLayer, pinLayer, useSignal } from "@/worlds/hanabi/lib/store";
import Stage3D from "../Stage3D";
import AssembleCaption from "../AssembleCaption";
import Cut from "../Cut";
import Enso from "../art/Enso";
import Lanterns from "../art/Lanterns";
import Wave from "../art/Wave";
import Kasumi from "../art/Kasumi";
import Celestial from "../art/Celestial";
import Seal from "../art/Seal";
import Gem from "../fx/Gem";

const NUM = ["壱", "弐", "参", "肆", "伍"];

/**
 * Episode 01, the opening scene. Lanterns overhead, a sun (or moon) behind,
 * waves along the bottom. A tall section with a pinned stage: scrolling
 * through it assembles the exploded interface into one finished screen.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  return (
    <section id="top" ref={section} className="relative h-(--hero-scroll)">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-(--gutter) pt-[calc(var(--nav-h)+14px)] pb-[calc(var(--dock-h)+var(--wave-h)*0.6)] md:pt-[calc(var(--nav-h)+12px)] md:pb-[calc(var(--wave-h)+6px)]">
        {/* ─── Scenery, back to front ─── */}
        <div aria-hidden className="speedlines pointer-events-none absolute inset-0 opacity-45" />
        <Lanterns className="absolute top-[calc(var(--nav-h)-3px)] right-0 left-[48%] h-(--lantern-h) md:left-[46%]" count={5} />
        <Wave className="absolute inset-x-0 bottom-(--dock-h) h-(--wave-h)" />
        <Gem id="hero" className="absolute right-[9%] bottom-[calc(var(--dock-h)+var(--wave-h)*0.35)]" size={16} />
        <span aria-hidden className="pointer-events-none absolute top-[18%] left-[-1%] hidden font-[family-name:var(--font-brush)] text-[clamp(220px,24vw,380px)] leading-none text-ink/[0.06] select-none md:block">
          活
        </span>
        <span aria-hidden className="nobori hidden xl:flex">
          <span>{profile.kana}</span>
        </span>

        <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-3 md:grid md:grid-cols-12 md:content-center md:items-center md:gap-8">
          {/* Words */}
          <div className="relative z-10 md:col-span-6 xl:pl-14">
            <div className="flex items-center gap-3 max-md:[@media(max-height:640px)]:hidden">
              <p className="ep">
                <b>第壱話</b>
                <span>Episode 01</span>
              </p>
            </div>
            <h1 className="display mt-3 text-hero md:mt-5">
              <span className="block">Interfaces</span>
              <span className="block">that feel</span>
              <Cut text="alive." className="block w-fit" delay={300} />
            </h1>
            <div className="mt-4 flex items-center gap-3 md:mt-6">
              <Seal text="シャラド" size={44} className="hidden flex-none sm:inline-grid" />
              <p className="narr max-w-[44ch] text-small leading-snug md:text-body">
                <span className="font-bold text-ink">{profile.name}</span>
                <span className="text-ink-soft">
                  {" "}
                  · {profile.role} at {profile.company}.<span className="hidden sm:inline"> I build design systems, real-time AI interfaces and data stories.</span>
                </span>{" "}
                <a href={profile.resumeUrl} className="font-bold whitespace-nowrap text-ink underline decoration-blood decoration-2 underline-offset-4">
                  Résumé (PDF)
                </a>
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-8 md:gap-4">
              <a href="#work" className="group btn">
                <span className="roll">
                  <span>See my work</span>
                  <span aria-hidden>See my work</span>
                </span>
                <span aria-hidden>→</span>
              </a>
              <a href="#contact" className="btn btn-ink max-md:hidden">
                Say hello
              </a>
            </div>
          </div>

          {/* The exploded interface, its sky, and its legend */}
          <div className="relative min-h-[150px] flex-1 md:min-h-0 md:flex-none md:col-span-6">
            <Stage3D
              kind="hero"
              track={section}
              label="An interface shown as five exploded layers: grid, layout, components, type and interaction. It comes together as you scroll."
              className="h-full w-full md:h-(--stage-hero)"
              backdrop={
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  <Celestial className="center-abs aspect-square h-[80%] md:h-auto md:w-[min(64%,54svh)]" />
                  <Kasumi className="absolute top-[60%] left-[-4%] w-[58%] md:w-[46%]" />
                  <Kasumi className="absolute top-[12%] right-[-2%] w-[40%] md:w-[34%]" flip />
                  <Enso id="hero-enso" className="enso-anim center-abs aspect-square h-[100%] md:h-auto md:w-[min(90%,70svh)]" seed={5} />
                </div>
              }
            />
            <LayerLegend />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-[calc(var(--wave-h)*0.5)] hidden translate-y-1/2 justify-center px-(--gutter) md:flex">
          <AssembleCaption track={section} />
        </div>
      </div>
    </section>
  );
}

/** The legend reads the same signal as the 3D stack, both ways. */
function LayerLegend() {
  const active = useSignal(activeLayer);
  return (
    <ol className="pointer-events-auto absolute top-1/2 right-0 z-30 hidden -translate-y-1/2 flex-col gap-1.5 lg:flex" aria-label="Layers of an interface">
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
              className={`legend ${on ? "is-on" : ""}`}
            >
              <span className="legend-n jp">{NUM[4 - i]}</span>
              <span>{l.name}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
