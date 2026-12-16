"use client";

import { useEffect, useState } from "react";
import { fx } from "@/worlds/hanabi/lib/fx";
import { sfx } from "@/worlds/hanabi/lib/sound";
import { prefersReducedMotion } from "@/worlds/hanabi/lib/motion";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const WORD = "hanabi";

/**
 * Small secrets, and the sound of the page:
 *   ↑↑↓↓←→←→ B A   awakening (覚醒): taiko, a screen shake, a fireworks finale
 *   type "hanabi"   a volley of fireworks
 *   double-click    a katana slash where you clicked
 * Plus the global sound wiring: a wood-block tick on hover over anything
 * you can click, and a drawn blade on every button press.
 */
export default function EasterEggs() {
  const [awake, setAwake] = useState(0);

  useEffect(() => {
    const reduced = prefersReducedMotion();

    console.log(
      "%c 匠 %c Sharad Kushwah · frontend %c\n\nLooking under the hood? Respect.\nThere are seven treasures (七宝) hidden on this page.\nAlso try: ↑ ↑ ↓ ↓ ← → ← → B A, or just type “hanabi”.",
      "background:#c8102e;color:#fff7ea;font-size:20px;padding:6px 10px;font-weight:700",
      "background:#15100e;color:#f1e6d0;font-size:14px;padding:9px 12px;font-family:sans-serif",
      "color:inherit;font-size:12px",
    );

    let k = 0;
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("input,textarea,[contenteditable]")) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      k = key === KONAMI[k] ? k + 1 : key === KONAMI[0] ? 1 : 0;
      if (k === KONAMI.length) {
        k = 0;
        setAwake((n) => n + 1);
        sfx.taiko();
        setTimeout(() => sfx.taiko(), 180);
        if (!reduced) document.documentElement.animate([{ translate: "0 0" }, { translate: "-6px 3px" }, { translate: "5px -4px" }, { translate: "-4px -2px" }, { translate: "3px 4px" }, { translate: "0 0" }], { duration: 420, easing: "linear" });
        fx.emit({ type: "hanabi", finale: true });
      }
      if (key.length === 1) {
        typed = (typed + key).slice(-WORD.length);
        if (typed === WORD) {
          typed = "";
          fx.emit({ type: "hanabi", count: 5 });
        }
      }
    };

    const onDbl = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("a,button,input,textarea,select,label")) return;
      window.getSelection()?.removeAllRanges();
      fx.emit({ type: "slash", x: e.clientX, y: e.clientY });
      sfx.slash();
    };

    let lastOver: Element | null = null;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as HTMLElement | null)?.closest("a,button");
      if (el && el !== lastOver) sfx.tick();
      lastOver = el ?? null;
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest("a,button");
      if (!el) return;
      if (el.classList.contains("btn")) sfx.slash();
      else if (!el.classList.contains("gem")) sfx.tick();
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("dblclick", onDbl);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("dblclick", onDbl);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (!awake) return;
    const h = setTimeout(() => setAwake(0), 2600);
    return () => clearTimeout(h);
  }, [awake]);

  return awake ? (
    <div key={awake} className="awaken" role="status" aria-live="polite">
      <span className="awaken-kanji">覚醒</span>
      <span className="awaken-en">Awakened</span>
    </div>
  ) : null;
}
