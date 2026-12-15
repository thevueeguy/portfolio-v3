import { profile } from "@/content/profile";
import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";
import Layers from "@/components/sections/Layers";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import SceneLoader from "@/components/SceneLoader";
import SmoothScroll from "@/components/SmoothScroll";
import BuildHud from "@/components/BuildHud";
import { ThemeSync } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-card">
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
      <BuildHud timezone={profile.timezone} />
      <SceneLoader />
    </>
  );
}
