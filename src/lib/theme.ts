import { createSignal } from "./store";

/**
 * Two worlds with the same colour roles (see DESIGN.md › Colour).
 *   light = Hiru 昼: washi paper, sumi ink, blood red and festival orange.
 *   dark  = Yoru 夜: a summer-festival night: indigo dark, lantern orange, fireworks.
 * Keep in sync with the CSS variables in globals.css.
 */
export const PALETTES = {
  light: {
    paper: "#F1E6D0", // washi
    card: "#FBF6EA", // the white of a manga page: every built layer
    ink: "#15100E", // sumi
    inkSoft: "#5E5047",
    sky: "#2D4E8A", // ai-iro pencil: the underdrawing
    signal: "#C8102E", // blood red: what's live
    sun: "#FF6B00", // festival orange
    petal: "#F7A1B5",
    beam: "#15100E",
    shade: "#6B5B95", // anime shadows lean violet
    /** the disc behind the gate: an orange sun by day, a full moon at night */
    orb: "#FF6B00",
    rays: "#C8102E",
  },
  dark: {
    paper: "#0A0A14",
    card: "#1D2147",
    ink: "#F6EEDD",
    inkSoft: "#9C96B5",
    sky: "#58C4F0",
    signal: "#FF2E4D",
    sun: "#FF8A1F",
    petal: "#FFB3C6",
    beam: "#141018",
    shade: "#3A2D6B",
    orb: "#F6E3B4",
    rays: "#FFD9A0",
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
