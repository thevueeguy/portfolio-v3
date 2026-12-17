import { createSignal } from "./store";

/**
 * Two sketchbooks with the same roles (see DESIGN.md › Colour).
 *   light = Hiru 昼: cream marker paper, alcohol markers, fineliner ink.
 *   dark  = Yoru 夜: black paper, opaque paint markers, white gel pen.
 * Keep in sync with the CSS variables in globals.css.
 */
export const PALETTES = {
  light: {
    paper: "#F4ECDD",
    card: "#8CC8F5", // sky blue marker: the first pass on every built layer
    ink: "#1E1A16",
    inkSoft: "#6A6157",
    sky: "#3D8BDA", // col-erase blue pencil: the underdrawing
    signal: "#EE3F66",
    sun: "#FFC53D",
    petal: "#FF9EB8",
    beam: "#2A2733",
  },
  dark: {
    paper: "#16141A",
    card: "#2F6FB0",
    ink: "#F3EEE4",
    inkSoft: "#ABA397",
    sky: "#7CC4FF",
    signal: "#FF5E86",
    sun: "#FFD44D",
    petal: "#FF9EC4",
    beam: "#3D3C8C", // indigo marker, not grey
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
