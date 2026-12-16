"use client";

import { useEffect, useRef } from "react";

/** A blade drawn along the bottom of the nav as you read, with a glint at its tip. */
export default function ScrollProgress() {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    let last = -1;
    const tick = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (bar.current && Math.abs(p - last) > 0.0005) {
        bar.current.style.transform = `scaleX(${p})`;
        last = p;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span aria-hidden className="absolute inset-x-0 -bottom-[3px] h-[3px] overflow-hidden">
      <span ref={bar} className="progress-blade block h-full origin-left scale-x-0" />
    </span>
  );
}
