"use client";

import { useEffect, useRef, type RefObject } from "react";
import { stickyProgress } from "@/lib/scroll";

/** The hero's dimension line reports the state of the object above it. */
export default function AssembleCaption({ track }: { track: RefObject<HTMLElement | null> }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    let last = "";
    const tick = () => {
      const p = stickyProgress(track.current);
      const t =
        p < 0.08 ? "Exploded view · scroll to assemble" : p < 0.85 ? `Assembling · ${Math.round(p * 100)}%` : "Assembled · one interface";
      if (t !== last && ref.current) ref.current.textContent = last = t;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [track]);
  return <span ref={ref} className="tabular-nums">Exploded view · scroll to assemble</span>;
}
