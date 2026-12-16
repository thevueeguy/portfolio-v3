"use client";

import { useEffect, useRef } from "react";

/** A hairline under the nav that fills with the theme gradient as you read. */
export default function ScrollProgress() {
  const bar = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <span aria-hidden className="absolute inset-x-0 -bottom-px h-[2px] overflow-hidden">
      <span ref={bar} className="block h-full origin-left scale-x-0" style={{ background: "var(--grad)" }} />
    </span>
  );
}
