"use client";

import type { ElementType, ReactNode } from "react";
import { useInView } from "@/worlds/hanabi/lib/useInView";

/** Brings content in when it scrolls into view (CSS does the motion; see .reveal). */
export default function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
  plain = false,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  /** only set data-in (for elements with their own entrance, like .cut or .stamp-in) */
  plain?: boolean;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} data-in={inView} className={`${plain ? "" : "reveal "}${className}`} style={{ ["--d" as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
