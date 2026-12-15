"use client";

import { useEffect } from "react";
import { resolveTheme, theme, type ThemeName } from "@/lib/theme";
import { useSignal } from "@/lib/store";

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
  // No transitions while colours swap (DESIGN.md › Motion rules).
  root.classList.add("theme-switching");
  root.dataset.theme = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {}
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
}

/** Paper (light) ↔ Blueprint (dark): the theme names say what the page becomes. */
export default function ThemeToggle() {
  const current = useSignal(theme);
  const next: ThemeName = current === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => apply(next)}
      aria-label={`Switch to ${next === "dark" ? "blueprint (dark)" : "paper (light)"} theme`}
      title={next === "dark" ? "Blueprint (dark)" : "Paper (light)"}
      className="group flex h-9 items-center gap-2 rounded-full border border-ink/15 px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-soft transition-[border-color,color] duration-150 hover:border-ink/40 hover:text-ink"
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
        {current === "dark" ? (
          <>
            <rect x="1.5" y="1.5" width="13" height="13" rx="1.5" fill="var(--color-blueprint)" opacity=".25" stroke="var(--color-blueprint)" />
            <path d="M5.5 1.5v13M10.5 1.5v13M1.5 5.5h13M1.5 10.5h13" stroke="var(--color-blueprint)" strokeWidth=".8" />
          </>
        ) : (
          <>
            <rect x="1.5" y="1.5" width="13" height="13" rx="1.5" fill="var(--color-card)" stroke="currentColor" />
            <path d="M4 5h8M4 8h8M4 11h5" stroke="currentColor" strokeWidth=".9" />
          </>
        )}
      </svg>
      <span className="hidden sm:inline">{current === "dark" ? "Blueprint" : "Paper"}</span>
    </button>
  );
}
