import Nav from "@/worlds/rakugaki/components/sections/Nav";
import Hero from "@/worlds/rakugaki/components/sections/Hero";
import Work from "@/worlds/rakugaki/components/sections/Work";
import Layers from "@/worlds/rakugaki/components/sections/Layers";
import Experience from "@/worlds/rakugaki/components/sections/Experience";
import Contact from "@/worlds/rakugaki/components/sections/Contact";
import SceneLoader from "@/worlds/rakugaki/components/SceneLoader";
import SmoothScroll from "@/worlds/rakugaki/components/SmoothScroll";
import { ThemeSync } from "@/worlds/rakugaki/components/ThemeToggle";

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
