"use client";

import { useEffect } from "react";
import Enso from "../art/Enso";

/**
 * The opening title card, once per visit: an ensō is painted in red, the
 * episode title arrives, then a blade cuts the card in two and the halves
 * slide apart onto the page. CSS runs the whole thing (so it can't get stuck
 * if scripts fail); this only marks it seen and lets a click or key skip it.
 * It never plays with reduced motion (see the head script in layout.tsx).
 */
function Card({ id }: { id: string }) {
  return (
    <div className="intro-card">
      <p className="intro-ep">第壱話 · Episode 01</p>
      <div className="relative grid place-items-center">
        <Enso id={id} className="intro-enso" seed={11} />
        <span className="intro-kanji">活</span>
      </div>
      <p className="intro-title">Interfaces that feel alive</p>
    </div>
  );
}

export default function Intro() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("intro" in root.dataset)) return;
    try {
      sessionStorage.setItem("intro", "1");
    } catch {}
    const end = () => {
      delete root.dataset.intro;
      window.removeEventListener("keydown", end);
      window.removeEventListener("pointerdown", end);
      window.removeEventListener("wheel", end);
    };
    const h = setTimeout(end, 2700);
    window.addEventListener("keydown", end);
    window.addEventListener("pointerdown", end);
    window.addEventListener("wheel", end, { passive: true });
    return () => {
      clearTimeout(h);
      end();
    };
  }, []);

  return (
    <div className="intro" aria-hidden>
      <div className="intro-half intro-a">
        <Card id="intro-a" />
      </div>
      <div className="intro-half intro-b">
        <Card id="intro-b" />
      </div>
      <span className="intro-blade" />
    </div>
  );
}
