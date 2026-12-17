/**
 * Selected work. Sources: the résumé (public/Sharad_Resume.pdf) and, for
 * Pahunch, its repo and latest scan data. Every number is quoted, nothing is
 * estimated. Each project tells its case in three steps (problem, what I did,
 * what changed) and shows one image: a real screenshot when the work is
 * public, or a small 3D scene that acts out the idea when the code is private.
 */
export type ProjectObject = "system" | "frames" | "sync";

export type Project = {
  slug: string;
  index: string;
  title: string;
  kicker: string;
  year: string;
  role: string;
  story: { problem: string; did: string; result: string };
  /** Results you could check, never topics. Leave empty rather than pad it. */
  outcome: { value: string; label: string }[];
  stack: string[];
  /** The 3D scene for private work (see DESIGN.md) … */
  object?: ProjectObject;
  /** … or a real screenshot for public work. */
  shot?: { src: string; alt: string; width: number; height: number };
  hint: string;
  links?: { label: string; href: string }[];
};

/** The three steps of each case, in order, with their labels. */
export const storySteps = [
  ["problem", "The problem"],
  ["did", "What I did"],
  ["result", "What changed"],
] as const;

export const projects: Project[] = [
  {
    slug: "pahunch",
    index: "01.1",
    title: "Pahunch, an open tracker of how accessible India’s investing apps are",
    kicker: "Accessibility · Independent",
    year: "2026 — now",
    role: "Design, code and data",
    story: {
      problem:
        "SEBI now requires every regulated investing platform in India to be accessible to people with disabilities, with audits and fixes due by 31 January 2027.",
      did: "To make progress visible, I built a scanner on Playwright and axe-core that tests 29 platforms’ home pages every week on a phone-sized browser, and a site that publishes every failing element with its WCAG criterion and a fix guide. Open data, no composite score.",
      result:
        "The December 2026 scan reached 21 of the 29 sites: 20 of them failed at least one automated WCAG A or AA check, 17 on colour contrast alone.",
    },
    outcome: [
      { value: "29", label: "platforms tracked" },
      { value: "20/21", label: "scanned sites failing WCAG checks" },
      { value: "608", label: "failing elements, each with a fix guide" },
    ],
    stack: ["Next.js", "Playwright", "axe-core", "GitHub Actions"],
    shot: {
      src: "/work/pahunch-tracker.webp",
      alt: "Pahunch's tracker: the headline “How accessible are India’s investing platforms?”, days left to SEBI's deadline, and four figures from the latest scan.",
      width: 1280,
      height: 800,
    },
    hint: "The tracker: every platform, every failing check, re-run every week.",
    links: [{ label: "Code and open data", href: "https://github.com/thevueeguy/pahunch" }],
  },
  {
    slug: "genesis-design-system",
    index: "01.2",
    title: "Genesis, a design system that keeps products in line",
    kicker: "Design system · Sense",
    year: "2024 — now",
    role: "Senior frontend engineer",
    story: {
      problem:
        "Sense’s products share one in-house design system, Genesis, so every component has to stay accessible and behave the same wherever it is used.",
      did: "Built accessible, reusable React components for Genesis, and now contribute to its upgrades: migration scripts, accessibility improvements, component reviews and consistency checks.",
      result: "Teams reuse components that are accessible from the start, and upgrades come with scripts that move existing code across.",
    },
    outcome: [],
    stack: ["React", "TypeScript", "Design systems", "Accessibility"],
    object: "system",
    hint: "Push the tiles out of line. The system puts them back.",
  },
  {
    slug: "agent-workflow-ui",
    index: "01.3",
    title: "Interfaces for AI agents, streamed in real time",
    kicker: "AI interfaces · Sense",
    year: "2024 — now",
    role: "Senior frontend engineer",
    story: {
      problem: "Sense’s conversational agents are set up from a prompt and run across several channels, so people need to see each run as it happens.",
      did: "Built the interface for creating these agent workflows, with live execution state streamed to the browser over Server-Sent Events. Before that, at the CodeFiesta hackathon, I was the sole frontend developer on two AI products: AI on the Fly and AI Listers.",
      result: "Both hackathon UIs were production-ready within two weeks and presented to key stakeholders.",
    },
    outcome: [
      { value: "2", label: "AI products, sole frontend dev" },
      { value: "2 wk", label: "to production-ready" },
    ],
    stack: ["React", "TypeScript", "Server-Sent Events", "LLM UI"],
    object: "sync",
    hint: "Move around. Every live stream follows at its own pace.",
  },
  {
    slug: "kloudspot-refactor",
    index: "01.4",
    title: "Cutting a codebase down to load faster",
    kicker: "Performance · Kloudspot",
    year: "2023 — 2024",
    role: "Frontend engineer",
    story: {
      problem: "A large AngularJS codebase was slow to load, and its backend was split across two Java servers.",
      did: "Refactored 170+ JavaScript files, added Gulp scripts for build optimisation and code-quality checks, set up unit tests, and merged the two Java servers into one Express server.",
      result: "Over 2,000 lines lighter, faster to load, and one server to run instead of two.",
    },
    outcome: [
      { value: "170+", label: "files refactored" },
      { value: "2,000+", label: "lines removed" },
      { value: "2 → 1", label: "servers merged" },
    ],
    stack: ["AngularJS", "D3.js", "Gulp", "Node.js", "Express"],
    object: "frames",
    hint: "Slide across: everything ahead of you gets lighter.",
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
    made: "A Sunday, then a Tuesday",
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
