"use client";

import { useEffect, useState } from "react";
import { sections } from "./sections/Nav";

/** Phones only: the episode list at thumb height, kanji for icons, the current one cut in red. */
export default function MobileDock() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = sections.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => scrollY < innerHeight * 0.5 && setActive("");
    addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      removeEventListener("scroll", top);
    };
  }, []);

  return (
    <nav aria-label="Sections" className="dock md:hidden">
      <ul className="grid grid-cols-4">
        {sections.map((it) => {
          const on = active === it.id;
          return (
            <li key={it.id}>
              <a href={`#${it.id}`} aria-current={on ? "true" : undefined} className={`dock-item ${on ? "is-on" : ""}`}>
                <span className="jp text-[19px] leading-none" aria-hidden>
                  {it.jp}
                </span>
                <span className="text-[10.5px] font-bold tracking-[0.03em] uppercase">{it.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
