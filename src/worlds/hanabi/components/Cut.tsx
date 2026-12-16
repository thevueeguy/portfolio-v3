"use client";

import { useInView } from "@/worlds/hanabi/lib/useInView";

/**
 * One word, cut by a katana: a line flashes across it, then the top half
 * slides along the cut. The real text stays in the DOM for screen readers.
 */
export default function Cut({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>("0px 0px -8% 0px");
  return (
    <span ref={ref} data-in={inView} data-text={text} className={`cut ${className}`} style={{ ["--d" as string]: `${delay}ms` }}>
      {text}
      <i aria-hidden>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="-5" y1="63.4" x2="105" y2="32.6" vectorEffect="non-scaling-stroke" />
        </svg>
      </i>
    </span>
  );
}
