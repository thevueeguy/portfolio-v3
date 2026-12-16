/**
 * Selected work. Source: portfolio-v2 experience data (résumé lines).
 * Every number here is quoted from the résumé; nothing is estimated.
 * `object` picks which 3D object represents the project; each one acts out
 * the project's idea when you move the pointer (see DESIGN.md).
 */
export type ProjectObject = "system" | "frames" | "sync";

export type Project = {
  slug: string;
  index: string;
  title: string;
  kicker: string;
  year: string;
  role: string;
  summary: string;
  outcome: { value: string; label: string }[];
  stack: string[];
  object: ProjectObject;
  hint: string;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "genesis-design-system",
    index: "01.1",
    title: "Genesis, a design system that keeps products in line",
    kicker: "Design system · Sense",
    year: "2024 — now",
    role: "Senior frontend engineer",
    summary:
      "Built accessible, reusable React components for Genesis, Sense's in-house design system, and now drive its upgrades: migration scripts, accessibility improvements, component API reviews and cross-product consistency audits.",
    outcome: [
      { value: "WCAG", label: "accessibility upgrades" },
      { value: "API", label: "component reviews" },
      { value: "Audits", label: "cross-product consistency" },
    ],
    stack: ["React", "TypeScript", "Design systems", "Accessibility"],
    object: "system",
    hint: "Push the tiles out of line. The system puts them back.",
  },
  {
    slug: "kloudspot-refactor",
    index: "01.2",
    title: "Cutting a codebase down to load faster",
    kicker: "Performance · Kloudspot",
    year: "2023 — 2024",
    role: "Frontend engineer",
    summary:
      "Refactored 170+ JavaScript files, removing over 2,000 lines and improving load times. Wrote Gulp build scripts for bundle optimisation, and merged two Java servers into a single Express service.",
    outcome: [
      { value: "170+", label: "files refactored" },
      { value: "2,000+", label: "lines removed" },
      { value: "2 → 1", label: "servers merged" },
    ],
    stack: ["AngularJS", "D3.js", "Gulp", "Node.js", "Express"],
    object: "frames",
    hint: "Slide across: everything ahead of you gets lighter.",
  },
  {
    slug: "agent-workflow-ui",
    index: "01.3",
    title: "Interfaces for AI agents, streamed in real time",
    kicker: "AI interfaces · Sense",
    year: "2024 — now",
    role: "Senior frontend engineer",
    summary:
      "Built the interface for prompt-driven, multi-channel conversational AI agent workflows, streaming live execution state to the browser over Server-Sent Events. Before that, I was the sole frontend engineer on two hackathon AI products, shipped in two weeks.",
    outcome: [
      { value: "SSE", label: "live execution state" },
      { value: "2", label: "AI products, solo" },
      { value: "2 wk", label: "to ship both" },
    ],
    stack: ["React", "TypeScript", "Server-Sent Events", "LLM UI"],
    object: "sync",
    hint: "Move around. Every live stream follows at its own pace.",
  },
];

/**
 * Side projects, from the GitHub profile README. `made` is read off each
 * repo's commit history (first commit to last), so the time is real.
 */
export const sideProjects = [
  {
    name: "Joyzai Tree Visualizer",
    made: "43 minutes, one Sunday",
    note: "Hand it any JSON and watch it grow into an interactive, animated tree. An Angular hobby build: four commits, 43 minutes from the first to the last.",
    href: "https://github.com/thevueeguy/joyzai-tree-visualizer",
    demo: "https://joyzai-tree-visualizer.vercel.app/",
  },
  {
    name: "Tekken Arena",
    made: "Saturday night to Sunday lunch",
    note: "A ranking ladder for three friends who play Tekken 8. Its Elo counts the character too, so a win with a weak pick pays more. Cricket was a second game by lunch, and some commits are just match results.",
    href: "https://tekken-arena.vercel.app/",
  },
  {
    name: "Poker Royale",
    made: "Two sittings, a Sunday and a Tuesday",
    note: "Texas Hold’em against bots that weigh their odds by Monte Carlo, with a dealer who talks and takes voice commands. Two phones can pair by QR code and play with no server. Not one audio file, and 48 tests.",
    href: "https://sharad-kushwah-poker.vercel.app/",
  },
] as const;

/**
 * This portfolio, three times over. Every version is still live, and each
 * one links to the other two. Where a site would link to itself, it leaves
 * a haiku instead (see `hereHaiku`).
 */
export type PortfolioVersion = {
  id: "v1" | "v2" | "v3";
  name: string;
  started: string;
  note: string;
  stack: string[];
  href: string;
};

export const portfolios: PortfolioVersion[] = [
  {
    id: "v1",
    name: "Portfolio v1",
    started: "Nov 2022",
    note: "The first one. A dark page that turns one section at a time: orbiting rings around the photo, a typewriter intro, and a 3D Earth beside the contact form. Fed by Sanity CMS.",
    stack: ["Next.js 14", "Sanity", "Framer Motion", "three.js"],
    href: "https://sharad-kushwah-01.vercel.app/",
  },
  {
    id: "v2",
    name: "Portfolio v2",
    started: "Sep 2026",
    note: "The data-first rewrite. Every number cites the résumé line it comes from, stats count up as you scroll, and a smoky shader drifts behind it all.",
    stack: ["Next.js 16", "Tailwind CSS 4", "Motion", "visx"],
    href: "https://sharad-kushwah-02.vercel.app/",
  },
  {
    id: "v3",
    name: "Portfolio v3",
    started: "Dec 2026",
    note: "Three worlds, sky, sketchbook and fireworks, with 3D scenes you can play with and music composed in code.",
    stack: ["Next.js 16", "three.js", "Web Audio"],
    href: "https://sharad-kushwah-03.vercel.app/",
  },
];

/** The version you are reading right now. Its card gets a haiku, not a link. */
export const CURRENT_PORTFOLIO: PortfolioVersion["id"] = "v3";

/** 5-7-5, one per world and time of day, for the card of the site you are on. */
export const hereHaiku = {
  sora: {
    day: ["Wide summer-blue sky", "a torii holds the sun", "you are under it"],
    night: ["Neon city hums", "one torii glows tonight", "you are under it"],
  },
  rakugaki: {
    day: ["Marker on paper", "a doodle in each margin", "you are in the sketch"],
    night: ["Black paper, white pen", "a doodle in each margin", "you are in the sketch"],
  },
  hanabi: {
    day: ["Red sun on washi", "ink still wet on each panel", "you are here, read on"],
    night: ["Lanterns, then a boom", "the night sky opens for you", "you are here, look up"],
  },
} as const;
