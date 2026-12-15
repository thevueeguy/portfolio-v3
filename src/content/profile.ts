/**
 * Everything about you lives here: no CMS, no database.
 * Source: portfolio-v2/src/content/profile.ts and the GitHub profile README.
 */
export const profile = {
  name: "Sharad Kushwah",
  shortName: "Sharad",
  role: "Senior Frontend Engineer",
  tagline:
    "I build interfaces layer by layer: design-system components, AI agent UIs that stream real-time state, and data visualisation that survives real data.",
  location: "India",
  timezone: "Asia/Kolkata",
  availability: "Open to interesting frontend problems",
  email: "sharadrkushwah@gmail.com",
  siteUrl: "https://sharad.pro",
  resumeUrl: "./Sharad_Resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/thevueeguy" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sharad-kushwah/" },
    { label: "X", href: "https://x.com/sharadrkushwah" },
  ],
  about: [
    "I've been building production web apps in React, TypeScript and Next.js since 2022. Today I'm a Senior Frontend Engineer at Sense, where I lead platform-wide UI initiatives and drive Genesis, the in-house design system.",
    "I care about the boring parts: render cost, state that doesn't lie, and UI that survives real data. My bio says \"I like bugs :p\" and it wasn't a joke. The interesting ones are never in the code you suspect.",
  ],
} as const;
