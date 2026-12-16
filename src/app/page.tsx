import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import Layers from "@/components/sections/Layers";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import SceneLoader from "@/components/SceneLoader";
import SmoothScroll from "@/components/SmoothScroll";
import { ThemeSync } from "@/components/ThemeToggle";
import SkyFX from "@/components/fx/SkyFX";
import Intro from "@/components/fx/Intro";
import EasterEggs from "@/components/fx/EasterEggs";
import TreasureHUD from "@/components/fx/TreasureHUD";

export default function Home() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-on-ink">
        Skip to work
      </a>
      <ThemeSync />
      <SmoothScroll />
      <SkyFX />
      <Nav />
      <main className="overflow-x-clip">
        <Hero />
        <Work />
        <Layers />
        <Experience />
        <Contact />
      </main>
      <SceneLoader />
      <TreasureHUD />
      <EasterEggs />
      <Intro />
    </>
  );
}
