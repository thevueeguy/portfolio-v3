"use client";

import { useEffect, useRef, useState } from "react";
import { layers } from "@/content/skills";
import { prefersReducedMotion } from "@/worlds/rakugaki/lib/motion";

/**
 * The five layers again, as cards in a stack. The card nearest the pointer
 * lifts out, and its neighbours lift less (a Gaussian falloff), the same way
 * you'd pull a sheet out of a pile.
 */
const SIGMA = 0.85;
// Each layer has its own marker, top to bottom
const TINTS = ["tint-pink", "tint-sun", "tint-mint", "tint-sky", "tint-sun"] as const;
const LIFT = 14;

export default function LayerStack() {
  const wrap = useRef<HTMLOListElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const n = layers.length;
    const cur = new Array(n).fill(0);
    let target = -10; // far away = no lift
    let raf = 0;
    let last = 0;

    const frame = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 1 / 30) : 1 / 60;
      last = t;
      const k = 1 - Math.exp(-dt / 0.12);
      let moving = false;
      cards.current.forEach((c, i) => {
        if (!c) return;
        const goal = Math.exp(-(((i - target) / SIGMA) ** 2));
        cur[i] += (goal - cur[i]) * k;
        if (Math.abs(goal - cur[i]) > 0.002) moving = true;
        else cur[i] = goal;
        const v = cur[i];
        c.style.transform = `translate3d(${(v * LIFT).toFixed(2)}px, ${(-v * LIFT * 0.6).toFixed(2)}px, 0)`;
        // a cut-paper sheet: the flat shadow grows as it lifts off the pile
        c.style.boxShadow = `${(3 + v * 5).toFixed(1)}px ${(4 + v * 6).toFixed(1)}px 0 -1px var(--tint)`;
      });
      raf = moving ? requestAnimationFrame(frame) : 0;
    };
    const kick = () => {
      if (!raf && !reduced) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rects = cards.current.map((c) => c?.getBoundingClientRect());
      // continuous index under the pointer (interpolated between card centres)
      let idx = 0;
      for (let i = 0; i < rects.length; i++) {
        const r = rects[i];
        if (!r) continue;
        const mid = r.top + r.height / 2;
        if (e.clientY >= mid) idx = i + Math.min(1, (e.clientY - mid) / r.height);
      }
      target = idx;
      setActive(Math.round(idx));
      kick();
    };
    const leave = () => {
      target = -10;
      setActive(-1);
      kick();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol ref={wrap} className="relative flex flex-col pb-4" aria-label="Skills, by layer">
      {layers.map((l, i) => {
        const on = active === i;
        return (
          <li
            key={l.id}
            ref={(c) => {
              cards.current[i] = c;
            }}
            style={{ zIndex: i + 1 }}
            className={`card ${TINTS[i % TINTS.length]} relative -mt-3 grid gap-3 px-5 py-5 first:mt-0 sm:grid-cols-[64px_1fr_auto] sm:items-center sm:gap-6 sm:px-6`}
          >
            <span
              className={`hand grid h-11 w-11 place-items-center rounded-[54%_46%_50%_50%/48%_54%_46%_52%] border-[1.5px] border-ink text-[17px] font-bold tabular-nums transition-colors duration-200 ${
                on ? "bg-signal text-on-signal" : "bg-(--tint) text-ink"
              }`}
            >
              {layers.length - i}
            </span>
            <div>
              <h3 className="display text-[28px] !leading-none md:text-[32px]">{l.name}</h3>
              <p className="mt-1.5 text-small text-ink-soft">{l.note}</p>
            </div>
            <ul className="flex flex-wrap gap-1.5 sm:max-w-[420px] sm:justify-end">
              {l.skills.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
