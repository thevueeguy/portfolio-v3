import { profile } from "@/content/profile";
import ThemeToggle from "../ThemeToggle";
import SoundToggle from "../SoundToggle";
import MobileDock from "../MobileDock";
import ScrollProgress from "../ScrollProgress";

export const sections = [
  { id: "work", label: "Work", jp: "作", n: "弐" },
  { id: "skills", label: "Skills", jp: "技", n: "参" },
  { id: "experience", label: "Journey", jp: "歩", n: "肆" },
  { id: "contact", label: "Contact", jp: "連", n: "伍" },
] as const;

/**
 * Desktop: a seal and name, the episode list, and the two switches (音 sound,
 * 昼/夜 day and night). Phone: a slim top bar; the links move to a dock at
 * thumb height (MobileDock).
 */
export default function Nav() {
  return (
    <>
      <header className="navbar fixed inset-x-0 top-0 z-40 h-(--nav-h)">
        <nav aria-label="Primary" className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-(--gutter)">
          <a href="#top" className="group flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
            <span className="seal h-9 w-9 text-[22px] transition-transform duration-300 group-hover:rotate-[-14deg] md:h-10 md:w-10 md:text-[24px]" style={{ rotate: "-6deg" }} aria-hidden>
              匠
            </span>
            <span className="display text-[21px] leading-none tracking-[0.02em] md:text-[24px]">
              <span className="md:hidden">{profile.shortName}</span>
              <span className="hidden md:inline">{profile.name}</span>
            </span>
          </a>
          <ul className="hidden items-center md:flex">
            {sections.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="navlink">
                  <span className="jp text-[12px] text-blood" aria-hidden>
                    {l.n}
                  </span>
                  <span>{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <SoundToggle />
            <ThemeToggle />
            <a href="#contact" className="group btn hidden !px-5 !py-2 !text-[16px] lg:inline-flex">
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
