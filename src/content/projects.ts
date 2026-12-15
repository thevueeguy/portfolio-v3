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
      { value: "A11y", label: "accessibility upgrades" },
      { value: "API", label: "component reviews" },
      { value: "Audits", label: "cross-product consistency" },
    ],
    stack: ["React", "TypeScript", "Design systems", "Accessibility"],
    object: "system",
    hint: "Push the tiles off the grid. The system puts them back.",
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
    hint: "Your pointer is the refactor. Left of it: before. Right: after.",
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
    hint: "Move around. Every stream follows at its own latency.",
  },
];

/** Side projects, from the GitHub profile README. */
export const sideProjects = [
  {
    name: "Joyzai Tree Visualizer",
    note: "Angular app that turns any JSON into an interactive, animated hierarchy.",
    href: "https://github.com/thevueeguy/joyzai-tree-visualizer",
    demo: "https://joyzai-tree-visualizer.vercel.app/",
  },
  {
    name: "Swipe Shop",
    note: "Swipe-to-shop storefront: one React codebase shipped to web, iOS and Android via Capacitor.",
    href: "https://github.com/thevueeguy/swipe-shop",
  },
  {
    name: "Ridersspot",
    note: "Bike reservation system with Spring Boot, MongoDB and JWT auth, plus a React client.",
    href: "https://github.com/thevueeguy/Ridersspot-spring",
  },
] as const;
