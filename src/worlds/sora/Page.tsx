import Nav from "@/worlds/sora/components/sections/Nav";
import Hero from "@/worlds/sora/components/sections/Hero";
import Work from "@/worlds/sora/components/sections/Work";
import Layers from "@/worlds/sora/components/sections/Layers";
import Experience from "@/worlds/sora/components/sections/Experience";
import Contact from "@/worlds/sora/components/sections/Contact";
import SceneLoader from "@/worlds/sora/components/SceneLoader";
import SmoothScroll from "@/worlds/sora/components/SmoothScroll";
import { ThemeSync } from "@/worlds/sora/components/ThemeToggle";

export default function Home() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to work
      </a>
      <ThemeSync />
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Work />
        <Layers />
        <Experience />
        <Contact />
      </main>
      <SceneLoader />
    </>
  );
}
