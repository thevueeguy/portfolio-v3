import { profile } from "@/content/profile";
import LayersMark from "../LayersMark";
import ThemeToggle from "../ThemeToggle";

const links = [
  { n: "01", label: "Work", href: "#work" },
  { n: "02", label: "Layers", href: "#layers" },
  { n: "03", label: "Experience", href: "#experience" },
  { n: "04", label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/[0.06] bg-paper/80 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-[var(--gutter)] md:grid md:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="flex items-center gap-2.5 justify-self-start">
          <LayersMark className="h-6 w-6" />
          <span className="whitespace-nowrap text-[15px] font-medium tracking-tight">
            <span className="sm:hidden">{profile.shortName}</span>
            <span className="hidden sm:inline">{profile.name}</span>
          </span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group flex items-baseline gap-1.5 rounded-full px-3 py-1.5 text-[14px] text-ink-soft transition-colors duration-150 hover:text-ink"
              >
                <span className="font-mono text-[10px] text-blueprint">{l.n}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggle />
          <a
            href="#contact"
            className="group rounded-full bg-ink px-4 py-2 text-[14px] text-card transition-[background-color,scale] duration-150 hover:bg-signal active:scale-[0.97]"
          >
            <span className="roll">
              <span>Let&apos;s build</span>
              <span aria-hidden>Let&apos;s build</span>
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}
