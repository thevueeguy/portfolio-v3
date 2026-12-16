import Nav from "@/worlds/hanabi/components/sections/Nav";
import Hero from "@/worlds/hanabi/components/sections/Hero";
import Work from "@/worlds/hanabi/components/sections/Work";
import Layers from "@/worlds/hanabi/components/sections/Layers";
import Experience from "@/worlds/hanabi/components/sections/Experience";
import Contact from "@/worlds/hanabi/components/sections/Contact";
import SceneLoader from "@/worlds/hanabi/components/SceneLoader";
import SmoothScroll from "@/worlds/hanabi/components/SmoothScroll";
import { ThemeSync } from "@/worlds/hanabi/components/ThemeToggle";
import SkyFX from "@/worlds/hanabi/components/fx/SkyFX";
import Intro from "@/worlds/hanabi/components/fx/Intro";
import EasterEggs from "@/worlds/hanabi/components/fx/EasterEggs";
import TreasureHUD from "@/worlds/hanabi/components/fx/TreasureHUD";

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
