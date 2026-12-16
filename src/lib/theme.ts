import { createSignal } from "./store";

/**
 * Two anime-inspired palettes with the same roles (see DESIGN.md).
 *   light = Hiru 昼: a summer afternoon sky, cream paper, sakura and sun.
 *   dark  = Yoru 夜: a neon city night, violet ink, cyan and pink light.
 * Keep in sync with the CSS variables in globals.css.
 */
export const PALETTES = {
  light: {
    paper: "#FFF7EE",
    card: "#FFFFFF",
    ink: "#17123D",
    inkSoft: "#5E5880",
    sky: "#2F6BFF",
    signal: "#FF3B6B",
    sun: "#FFB627",
    petal: "#FF9DB8",
    beam: "#1E1748",
  },
  dark: {
    paper: "#0D0A22",
    card: "#1A1442",
    ink: "#F5F2FF",
    inkSoft: "#ABA4D8",
    sky: "#5CE1FF",
    signal: "#FF4D9D",
    sun: "#FFD447",
    petal: "#FF8FC8",
    beam: "#3B2D8F",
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
