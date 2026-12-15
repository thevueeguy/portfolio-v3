/**
 * Skills are organised by the same five layers as the hero object,
 * from the bottom (structure) to the top (interaction).
 * Source: portfolio-v2/src/content/skills.ts and role stacks.
 */
export const layers = [
  { id: "L5", name: "Interaction", note: "How it responds", skills: ["AI agent interfaces", "Real-time UI (SSE)", "Framer Motion", "Accessibility"] },
  { id: "L4", name: "Type", note: "How it reads", skills: ["Data visualisation", "D3.js", "Sankey & Pie charts", "Dashboards"] },
  { id: "L3", name: "Components", note: "What it's made of", skills: ["React", "Next.js", "Angular", "Design systems", "Redux · Jotai"] },
  { id: "L2", name: "Layout", note: "Where things go", skills: ["Tailwind CSS", "HTML5 & CSS3", "Responsive UI", "Figma"] },
  { id: "L1", name: "Grid", note: "The invisible structure", skills: ["TypeScript", "Node.js · Express", "SQL · Sequelize", "Jasmine · Karma", "Gulp"] },
] as const;
