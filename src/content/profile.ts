/**
 * Everything about you lives here: no CMS, no database.
 * Source: portfolio-v2/src/content/profile.ts and the GitHub profile README.
 */
const taglineParts = [
  "At Sense I build design-system components and real-time AI agent interfaces, and won its Star Senior Engineer Award.",
  "I also made Pahunch, an open accessibility tracker for 29 Indian investing platforms.",
] as const;

export const profile = {
  name: "Sharad Kushwah",
  shortName: "Sharad",
  role: "Senior Frontend Engineer",
  /** Kana for the decorative vertical name in the hero. */
  kana: "シャラド・クシュワハ",
  company: "Sense",
  /** The hero line, in two sentences: phones show only the first. */
  taglineParts,
  tagline: taglineParts.join(" "),
  location: "India",
  timezone: "Asia/Kolkata",
  availability: "Open to interesting problems",
  email: "sharadrkushwah@gmail.com",
  siteUrl: "https://sharad.space",
  resumeUrl: "/Sharad_Resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/thevueeguy" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sharad-kushwah/" },
    { label: "X", href: "https://x.com/sharadrkushwah" },
  ],
  about: [
    "I've been building production web apps in React, TypeScript and Next.js since 2022. Today I'm a Senior Frontend Engineer at Sense, where I lead platform-wide UI initiatives and contribute to Genesis, the in-house design system.",
    "I care about the boring parts: render cost, state that doesn't lie, and UI that survives real data. My bio says \"I like bugs :p\" and it wasn't a joke. The interesting ones are never in the code you suspect.",
  ],
} as const;
