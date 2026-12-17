"use client";

import { useEffect } from "react";
import { resolveTheme, theme, type ThemeName } from "@/worlds/hanabi/lib/theme";
import { useSignal } from "@/worlds/hanabi/lib/store";
import { prefersReducedMotion } from "@/worlds/hanabi/lib/motion";
import { sfx } from "@/worlds/hanabi/lib/sound";
import { fx } from "@/worlds/hanabi/lib/fx";

const KEY = "theme";

/**
 * Keeps the `theme` signal in step with <html data-theme> and the OS setting.
 * The 3D scene and the sky listen to the same signal.
 */
export function ThemeSync() {
  useEffect(() => {
    const sync = () => theme.set(resolveTheme());
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", sync);
    return () => {
      mo.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);
  return null;
}

function apply(next: ThemeName) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.dataset.theme = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
}

// A slanted edge, like a scene wipe in an anime: P(x) is covered left of x.
const cover = (x: number) => `polygon(-40% 0, ${x}% 0, ${x - 30}% 100%, -40% 100%)`;
const uncover = (x: number) => `polygon(${x}% 0, 140% 0, 140% 100%, ${x - 30}% 100%)`;

let busy = false;

/**
 * Day ↔ night as a scene change: a blood-red blade wipes across, then the
 * new sky's paper, with its kanji stamped in the middle; the wipe carries on
 * off the far edge and the page is in the other world. Night opens with fireworks.
 */
function switchTheme(next: ThemeName) {
  if (busy) return;
  if (prefersReducedMotion() || typeof document.body.animate !== "function") {
    apply(next);
    return;
  }
  busy = true;
  const night = next === "dark";
  const make = (cls: string) => {
    const el = document.createElement("div");
    el.className = `curtain ${cls}`;
    el.dataset.to = next;
    el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);
    return el;
  };
  const blade = make("curtain-blade");
  const sheet = make("curtain-sheet");
  sheet.innerHTML = `<span class="curtain-kanji">${night ? "夜" : "昼"}</span><span class="curtain-sub">${night ? "Night" : "Day"}</span>`;
  const ease = "cubic-bezier(0.7, 0, 0.2, 1)";
  sfx.slash();
  blade.animate([{ clipPath: cover(0) }, { clipPath: cover(140) }], { duration: 420, easing: ease, fill: "forwards" });
  const inn = sheet.animate([{ clipPath: cover(0) }, { clipPath: cover(140) }], { duration: 420, delay: 70, easing: ease, fill: "forwards" });
  inn.onfinish = () => {
    apply(next);
    sheet.classList.add("curtain-hold");
    setTimeout(() => {
      blade.style.clipPath = uncover(0);
      const out = sheet.animate([{ clipPath: uncover(0) }, { clipPath: uncover(140) }], { duration: 440, easing: ease, fill: "forwards" });
      blade.animate([{ clipPath: uncover(0) }, { clipPath: uncover(140) }], { duration: 440, delay: 60, easing: ease, fill: "forwards" }).onfinish = () => {
        blade.remove();
        sheet.remove();
        busy = false;
      };
      out.onfinish = () => {
        if (night) fx.emit({ type: "hanabi", count: 3 });
        else sfx.chime();
      };
    }, 260);
  };
}

/** Hiru 昼 (day) ↔ Yoru 夜 (night). */
export default function ThemeToggle() {
  const current = useSignal(theme);
  const night = current === "dark";
  const next: ThemeName = night ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => switchTheme(next)}
      aria-label={`Switch to ${night ? "day (light)" : "night (dark)"} theme`}
      title={night ? "Festival night (夜). Switch to day" : "Day (昼). Switch to festival night"}
      className="tog tog-theme"
    >
      <span className={`tog-sun ${night ? "" : "is-on"}`}>
        昼<span className="tog-en">Day</span>
      </span>
      <span className={`tog-moon ${night ? "is-on" : ""}`}>
        夜<span className="tog-en">Night</span>
      </span>
    </button>
  );
}
