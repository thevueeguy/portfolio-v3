/**
 * The three worlds the portfolio can be read in. Same story and content in
 * each; each is its own page, with its own type, colour, 3D and music.
 *   Sora 空      the sky: soft gradients and serif italics (the default)
 *   Rakugaki 落書き  the sketchbook: marker strokes and hand lettering
 *   Hanabi 花火    the festival: anime episodes, ink, blood red and fireworks
 */

export type WorldId = "sora" | "rakugaki" | "hanabi";

export type World = {
  id: WorldId;
  name: string;
  jp: string;
  /** One kanji, used as the world's seal. */
  glyph: string;
  tagline: string;
  /** Path under the site root; "" is the root itself. */
  path: string;
  track: { title: string; mood: string };
  /** Colours for the switcher's preview chip and the wipe between worlds. */
  swatch: { from: string; to: string; ink: string };
};

export const WORLDS: World[] = [
  {
    id: "sora",
    name: "Sora",
    jp: "空",
    glyph: "空",
    tagline: "Soft sky, glass and serif italics",
    path: "",
    track: { title: "Wide Sky Étude", mood: "solo piano" },
    swatch: { from: "#bfe0ff", to: "#ffc2d4", ink: "#17123d" },
  },
  {
    id: "rakugaki",
    name: "Rakugaki",
    jp: "落書き",
    glyph: "描",
    tagline: "A sketchbook in marker and hand lettering",
    path: "rakugaki/",
    track: { title: "Margin Doodles", mood: "lo-fi keys and vinyl" },
    swatch: { from: "#ffc53d", to: "#ee3f66", ink: "#1e1a16" },
  },
  {
    id: "hanabi",
    name: "Hanabi",
    jp: "花火",
    glyph: "火",
    tagline: "Anime episodes, ink, blood red and fireworks",
    path: "hanabi/",
    track: { title: "Ember Festival", mood: "taiko, shamisen and flute" },
    swatch: { from: "#c8102e", to: "#ff6b00", ink: "#15100e" },
  },
];

export const DEFAULT_WORLD: WorldId = "sora";
export const WORLD_KEY = "world";

export const worldById = (id: WorldId) => WORLDS.find((w) => w.id === id)!;

/**
 * The site root, worked out from where this page is, so links between worlds
 * work at the domain root and in a sub-folder alike.
 */
export function siteRoot(current: WorldId) {
  const p = location.pathname.replace(/index\.html$/, "");
  const own = worldById(current).path;
  return own && p.endsWith(own) ? p.slice(0, p.length - own.length) : p;
}

/** Some static previews only serve a folder's page when asked for index.html by name. */
const wantsIndex = () => location.pathname.endsWith("index.html") || "__explicitIndex" in window;

export function worldHref(target: WorldId, current: WorldId) {
  const explicitIndex = wantsIndex();
  const path = worldById(target).path;
  return siteRoot(current) + path + (explicitIndex ? "index.html" : "");
}

/**
 * Runs before paint on the root page only: a visitor who picked another world
 * comes back to it. First-time visitors (and shared links) get Sora.
 */
export const returnToWorldScript = `try{var w=localStorage.getItem("${WORLD_KEY}");if(w==="rakugaki"||w==="hanabi"){var p=location.pathname,i=/index\\.html$/.test(p)||"__explicitIndex" in window;window.__leaving=1;location.replace(p.replace(/index\\.html$/,"")+w+"/"+(i?"index.html":"")+location.hash)}}catch(e){}`;

/** Runs before paint on every world: play the arrival wipe after a switch. */
export const arrivalScript = `try{if(!window.__leaving&&sessionStorage.getItem("arrive")){document.documentElement.dataset.arrive="";sessionStorage.removeItem("arrive")}}catch(e){}`;
