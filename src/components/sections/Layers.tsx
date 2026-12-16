import { profile } from "@/content/profile";
import SectionHead from "./SectionHead";
import LayerStack from "../LayerStack";
import Reveal from "../Reveal";
import Seal from "../art/Seal";

const SHEET = [
  { k: "Name", jp: "名", v: profile.name },
  { k: "Class", jp: "職", v: profile.role },
  { k: "Guild", jp: "組", v: profile.company },
  { k: "Base", jp: "地", v: profile.location },
  { k: "Active since", jp: "始", v: "2022" },
  { k: "Special", jp: "技", v: "Hunting the bugs no one suspects" },
];

/** Episode 03. A character sheet, the story so far, and the five forms of the craft. */
export default function Layers() {
  return (
    <section id="skills" className="relative px-(--gutter) py-(--section-y)">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead ep="03" epJp="第参話" label="Techniques" jp="技" title={<>Five forms of the</>} cut="craft." />
        <div className="grid gap-12 md:grid-cols-12 md:gap-12">
          <div className="space-y-6 md:col-span-5 lg:col-span-4">
            <Reveal className="panel sheet">
              <div className="sheet-head">
                <span className="jp text-[15px]">人物</span>
                <span className="font-[family-name:var(--font-display)] text-[15px] tracking-[0.14em] uppercase">Character profile</span>
              </div>
              <dl className="divide-y divide-line px-4 pb-2 md:px-5">
                {SHEET.map((r) => (
                  <div key={r.k} className="grid grid-cols-[28px_96px_1fr] items-baseline gap-2 py-2.5">
                    <span aria-hidden className="jp text-[14px] text-blood">
                      {r.jp}
                    </span>
                    <dt className="text-tiny font-bold tracking-[0.08em] text-ink-soft uppercase">{r.k}</dt>
                    <dd className="text-small font-bold text-ink">{r.v}</dd>
                  </div>
                ))}
              </dl>
              <Seal text="認定" size={50} className="absolute -top-5 -right-4" />
            </Reveal>
            {profile.about.map((para, i) => (
              <Reveal key={i} delay={i * 90} className="narr-box">
                <span className="narr-label">{i === 0 ? "語り · The story so far" : "語り · Between the lines"}</span>
                <p className="text-body leading-relaxed text-ink">{para}</p>
              </Reveal>
            ))}
          </div>
          <div className="md:col-span-7 lg:col-span-8">
            <LayerStack />
          </div>
        </div>
      </div>
    </section>
  );
}
