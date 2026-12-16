"use client";

import { useEffect, useRef, type RefObject } from "react";
import { stickyProgress } from "@/worlds/hanabi/lib/scroll";

/** Under the opening scene: a sheathed blade that draws as the interface comes together. */
export default function AssembleCaption({ track }: { track: RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    let last = "";
    let lastP = -1;
    const tick = () => {
      const p = stickyProgress(track.current);
      const t = p < 0.06 ? "Scroll to assemble" : p < 0.85 ? "Assembling…" : "Complete";
      if (t !== last && ref.current) ref.current.textContent = last = t;
      const q = Math.min(1, p / 0.85);
      if (Math.abs(q - lastP) > 0.002) {
        lastP = q;
        if (bar.current) bar.current.style.transform = `scaleX(${q})`;
        if (pct.current) pct.current.textContent = `${Math.round(q * 100)}%`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [track]);
  return (
    <div className="caption-pill relative z-10 flex items-center gap-3">
      <span className="jp text-[13px] text-blood" aria-hidden>
        組
      </span>
      <span className="sheath" aria-hidden>
        <span ref={bar} className="sheath-blade" />
      </span>
      <span ref={ref} className="font-[family-name:var(--font-display)] text-[15px] tracking-[0.12em] text-ink uppercase">
        Scroll to assemble
      </span>
      <span ref={pct} className="w-9 font-[family-name:var(--font-display)] text-[15px] tracking-[0.06em] text-ink-soft tabular-nums" aria-hidden>
        0%
      </span>
    </div>
  );
}
