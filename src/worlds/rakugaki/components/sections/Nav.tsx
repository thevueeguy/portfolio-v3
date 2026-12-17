import { profile } from "@/content/profile";
import LayersMark from "../LayersMark";
import ThemeToggle from "../ThemeToggle";
import MobileDock from "../MobileDock";
import ScrollProgress from "../ScrollProgress";

export const sections = [
  { id: "work", label: "Work", jp: "作品" },
  { id: "skills", label: "Skills", jp: "技" },
  { id: "experience", label: "Journey", jp: "歩み" },
  { id: "contact", label: "Contact", jp: "連絡" },
] as const;

/**
 * Desktop: a paper bar ruled off in ink, with the links in an outlined tab.
 * Phone: a slim top bar (name + theme), and the links move to a thumb-reach
 * dock at the bottom of the screen (MobileDock).
 */
export default function Nav() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 h-(--nav-h) border-b-2 border-ink bg-paper/90 backdrop-blur-md">
        <nav aria-label="Primary" className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-(--gutter) md:grid md:grid-cols-[1fr_auto_1fr]">
          <a href="#top" className="flex items-center gap-2.5 justify-self-start">
            <LayersMark className="h-7 w-7" />
            <span className="display text-[20px] leading-none tracking-[-0.02em] md:text-[21px]">
              <span className="md:hidden">{profile.shortName}</span>
              <span className="hidden md:inline">{profile.name}</span>
            </span>
          </a>
          <ul className="hidden items-center gap-1 rounded-(--r-btn) border-[1.5px] border-ink bg-card p-1 md:flex">
            {sections.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className="block rounded-(--r-sketch-sm) px-4 py-1.5 text-small font-semibold text-ink-soft transition-colors duration-150 hover:bg-t-sun hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 justify-self-end">
            <ThemeToggle />
            <a href="#contact" className="group btn btn-primary hidden !px-5 !py-2 text-small lg:inline-flex">
              <span className="roll">
                <span>Say hello</span>
                <span aria-hidden>Say hello</span>
              </span>
            </a>
          </div>
        </nav>
        <ScrollProgress />
      </header>
      <MobileDock />
    </>
  );
}
