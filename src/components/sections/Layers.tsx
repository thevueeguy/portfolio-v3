import { profile } from "@/content/profile";
import SectionHead from "./SectionHead";
import LayerStack from "../LayerStack";
import Reveal from "../Reveal";

/** 02: Layers. Skills organised by the same five layers as the hero object. */
export default function Layers() {
  return (
    <section id="layers" className="relative px-[var(--gutter)] py-28 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <SectionHead
          index="02"
          stage="Layers"
          title={
            <>
              From the invisible grid
              <br className="hidden md:block" /> to the <em className="text-blueprint">last frame.</em>
            </>
          }
        />
        <div className="grid gap-12 md:grid-cols-12">
          <div className="space-y-5 md:col-span-4">
            {profile.about.map((para, i) => (
              <Reveal as="p" key={i} delay={i * 80} className="text-[17px] leading-relaxed text-ink-soft">
                {para}
              </Reveal>
            ))}
          </div>
          <div className="md:col-span-8">
            <LayerStack />
          </div>
        </div>
      </div>
    </section>
  );
}
