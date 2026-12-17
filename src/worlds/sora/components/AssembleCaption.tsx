"use client";

import { useEffect, useRef, type RefObject } from "react";
import { stickyProgress } from "@/worlds/sora/lib/scroll";

/** A gentle prompt under the hero that follows the object as it assembles. */
export default function AssembleCaption({ track }: { track: RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    let last = "";
    const tick = () => {
      const p = stickyProgress(track.current);
      const t = p < 0.06 ? "Scroll to watch it come together" : p < 0.85 ? "Coming together…" : "All together ✦";
      if (t !== last && ref.current) ref.current.textContent = last = t;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, p / 0.85)})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [track]);
  return (
    <div className="max-md:[@media(max-height:640px)]:hidden mx-auto flex w-full max-w-[1440px] items-center justify-center gap-3 md:max-lg:justify-start text-small font-semibold text-ink-soft">
      <span className="relative h-[3px] w-14 overflow-hidden rounded-full bg-ink/10">
        <span ref={bar} className="absolute inset-0 origin-left scale-x-0 rounded-full" style={{ background: "var(--grad)" }} />
      </span>
      <span ref={ref}>Scroll to watch it come together</span>
    </div>
  );
}
