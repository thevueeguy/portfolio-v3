"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "work", label: "Work", d: "M4 7h16v11H4zM9 7V5h6v2" },
  { id: "skills", label: "Skills", d: "M12 4 3 8.5l9 4.5 9-4.5zM3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" },
  { id: "experience", label: "Journey", d: "M5 19V9M12 19V5M19 19v-7" },
  { id: "contact", label: "Contact", d: "M4 6h16v12H4zM4 7l8 6 8-6" },
];

/** Phones only: the section links sit at thumb height and show where you are. */
export default function MobileDock() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed right-[calc(var(--world-dock-w)+20px)] bottom-[max(10px,env(safe-area-inset-bottom))] left-3 z-40 rounded-[22px] border border-line bg-card/80 p-1.5 shadow-[0_18px_40px_-18px_rgb(var(--shadow)/0.45)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-4">
        {items.map((it) => {
          const on = active === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? "true" : undefined}
                className={`flex flex-col items-center gap-0.5 rounded-[16px] py-1.5 text-[11px] font-semibold transition-colors duration-200 ${
                  on ? "bg-paper text-ink" : "text-ink-soft"
                }`}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke={on ? "var(--color-signal)" : "currentColor"} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
                  <path d={it.d} />
                </svg>
                {it.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
