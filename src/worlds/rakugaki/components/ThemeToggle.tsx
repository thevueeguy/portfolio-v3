"use client";

import { useEffect } from "react";
import { resolveTheme, theme, type ThemeName } from "@/worlds/rakugaki/lib/theme";
import { useSignal } from "@/worlds/rakugaki/lib/store";

const KEY = "theme";

/**
 * Keeps the `theme` signal in step with <html data-theme> and the OS setting.
 * The 3D scene listens to the same signal and repaints its materials.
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
  // No transitions while colours swap (DESIGN.md › Motion).
  root.classList.add("theme-switching");
  root.dataset.theme = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
}

/** Hiru 昼 (day) ↔ Yoru 夜 (night). The kanji is the label; the icon says what it is. */
export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const current = useSignal(theme);
  const night = current === "dark";
  const next: ThemeName = night ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => apply(next)}
      aria-label={`Switch to ${night ? "day (light)" : "night (dark)"} theme`}
      title={night ? "Yoru 夜: night. Switch to day" : "Hiru 昼: day. Switch to night"}
      className={`group relative flex h-10 items-center gap-2 overflow-hidden rounded-(--r-btn) border-[1.5px] border-ink bg-card pr-3.5 pl-1.5 transition-[background-color,scale] duration-150 hover:bg-t-sun active:scale-[0.96] ${
        compact ? "pr-1.5" : ""
      }`}
    >
      <span className={`grid h-7 w-7 place-items-center rounded-full border-[1.5px] border-ink ${night ? "bg-sky" : "bg-sun"}`}>
        <svg viewBox="0 0 16 16" className="h-4 w-4 text-on-sun" aria-hidden>
          {night ? (
            <path d="M10.8 11.8A5.2 5.2 0 0 1 6.2 3a5.2 5.2 0 1 0 6.9 6.9 5.2 5.2 0 0 1-2.3 1.9Z" fill="currentColor" />
          ) : (
            <>
              <circle cx="8" cy="8" r="3.1" fill="currentColor" />
              <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1" />
              </g>
            </>
          )}
        </svg>
      </span>
      {!compact && (
        <span className="flex items-baseline gap-1.5 text-small font-semibold">
          <span className="text-[15px] leading-none font-bold">{night ? "夜" : "昼"}</span>
          <span className="hidden text-ink-soft sm:inline">{night ? "Yoru" : "Hiru"}</span>
        </span>
      )}
    </button>
  );
}
