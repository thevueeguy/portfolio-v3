"use client";

import { useEffect, useRef, useState } from "react";
import { layers } from "@/content/skills";
import { prefersReducedMotion } from "@/worlds/hanabi/lib/motion";
import Gem from "./fx/Gem";

/**
 * The five layers as five forms, numbered like the hero stack: 壱ノ型 (grid) at the bottom up to 伍ノ型 (interaction) on top.
 * The form nearest the pointer steps forward and its neighbours less
 * (a Gaussian falloff), like a line of fighters answering a call.
 */
const SIGMA = 0.85;
const NUM = ["壱", "弐", "参", "肆", "伍"];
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
        c.style.transform = `translate3d(${(v * LIFT).toFixed(2)}px, ${(-v * LIFT * 0.4).toFixed(2)}px, 0)`;
        // the hard panel shadow grows as it steps forward
        c.style.boxShadow = `${(4 + v * 6).toFixed(1)}px ${(4 + v * 6).toFixed(1)}px 0 0 var(--blood)`;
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
    <ol ref={wrap} className="relative flex flex-col gap-3 pb-4 md:gap-4" aria-label="Skills, as five forms">
      {layers.map((l, i) => {
        const on = active === i;
        return (
          <li
            key={l.id}
            ref={(c) => {
              cards.current[i] = c;
            }}
            style={{ zIndex: i + 1 }}
            className={`form ${on ? "is-on" : ""}`}
          >
            <span className="form-n" aria-hidden>
              <span className="jp text-[26px] leading-none md:text-[32px]">{NUM[4 - i]}</span>
              <span className="mt-1 text-[10px] font-bold tracking-[0.18em]">ノ型</span>
            </span>
            <div className="min-w-0 py-4 pr-4 pl-4 md:py-5 md:pl-6">
              <p className="text-tiny font-bold tracking-[0.16em] text-ink-soft uppercase">
                Form {5 - i} · {l.note}
              </p>
              <h3 className="display mt-1.5 text-[30px] !leading-none md:text-[38px]">{l.name}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {l.skills.map((s) => (
                  <li key={s}>
                    <span className="chip">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            {i === layers.length - 1 && <Gem id="forms" className="absolute right-4 bottom-3" size={14} />}
            <span aria-hidden className="form-slash" />
          </li>
        );
      })}
    </ol>
  );
}
