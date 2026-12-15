import { createSignal } from "./store";

/**
 * Two palettes, one idea. Light is drafting paper; dark is a cyanotype
 * blueprint. Every colour keeps its job in both (see DESIGN.md).
 * Keep in sync with the CSS variables in globals.css.
 */
export const PALETTES = {
  light: {
    paper: "#F2F0EA",
    card: "#FBFAF7",
    ink: "#1A1916",
    inkSoft: "#5C5A54",
    blueprint: "#2F5BEA",
    signal: "#FF4A1C",
  },
  dark: {
    paper: "#0C1830",
    card: "#13234A",
    ink: "#E8EEF9",
    inkSoft: "#9DAECB",
    blueprint: "#7FA2FF",
    signal: "#FF5A2E",
  },
} as const;

export type ThemeName = keyof typeof PALETTES;
export type ColorRole = keyof (typeof PALETTES)["light"];

/** The theme actually in effect (after resolving "system"). */
export const theme = createSignal<ThemeName>("light");

/** Light/dark from <html data-theme>, else the OS preference. */
export function resolveTheme(): ThemeName {
  if (typeof document === "undefined") return "light";
  const t = document.documentElement.dataset.theme;
  if (t === "light" || t === "dark") return t;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Light-mode values, for places that only need a static default. */
export const C = PALETTES.light;
