import { profile } from "@/content/profile";
import SectionHead from "./SectionHead";
import LayerStack from "../LayerStack";
import Reveal from "../Reveal";

/** Skills, organised by the same five layers as the hero object. */
export default function Layers() {
  return (
    <section id="skills" className="relative px-(--gutter) py-(--section-y)">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead
          index="02"
          label="Skills & story"
          jp="技"
          title={
            <>
              Every layer, <span className="accent">with care.</span>
            </>
          }
        />
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="space-y-5 md:col-span-4">
            {profile.about.map((para, i) => (
              <Reveal as="p" key={i} delay={i * 80} className="text-lead leading-relaxed text-ink-soft first:text-ink">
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
