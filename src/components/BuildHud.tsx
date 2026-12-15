"use client";

import { useEffect, useRef } from "react";

const STAGES = [
  [0.0, "drafting"],
  [0.18, "assembling"],
  [0.62, "shipping"],
  [0.97, "shipped"],
] as const;

/**
 * Scroll progress reported as build status: the page "builds" as you read it.
 * Writes straight to the DOM; no React re-render per scroll frame.
 */
export default function BuildHud({ timezone }: { timezone: string }) {
  const pct = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    let last = -1;
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: timezone });
    const tick = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      const v = Math.round(p * 100);
      if (v !== last) {
        last = v;
        if (pct.current) pct.current.textContent = String(v).padStart(3, "0");
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
        const s = [...STAGES].reverse().find(([at]) => p >= at)?.[1] ?? "drafting";
        if (stage.current && stage.current.textContent !== s) stage.current.textContent = s;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const setClock = () => clock.current && (clock.current.textContent = fmt.format(new Date()));
    setClock();
    const id = setInterval(setClock, 15_000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(id);
    };
  }, [timezone]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-4 left-[var(--gutter)] z-40 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-soft md:flex"
    >
      <span className="text-blueprint">build</span>
      <span ref={pct} className="tabular-nums text-ink">000</span>
      <span className="relative h-px w-20 overflow-hidden bg-ink/15">
        <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-signal" />
      </span>
      <span ref={stage}>drafting</span>
      <span className="text-ink/30">/</span>
      <span>
        local <span ref={clock} className="tabular-nums text-ink" />
      </span>
    </div>
  );
}
