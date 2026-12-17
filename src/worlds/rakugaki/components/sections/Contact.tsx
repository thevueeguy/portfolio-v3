"use client";

import { useRef, useState } from "react";
import { profile } from "@/content/profile";
import { portfolios, CURRENT_PORTFOLIO } from "@/content/projects";
import Haiku from "@/shared/Haiku";
import Stage3D from "../Stage3D";
import Reveal from "../Reveal";

/** The last scene: a gate to whatever we make next, in sakura weather. */
export default function Contact() {
  const section = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" ref={section} className="relative overflow-hidden px-(--gutter) pt-[calc(var(--section-y)*0.6)] pb-10 md:pt-(--section-y) md:pb-28">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-center gap-4 md:grid-cols-12 md:gap-10">
          <div className="relative md:order-2 md:col-span-7">
            <Stage3D
              kind="portal"
              track={section}
              label="A torii gate assembling in front of a setting sun, with sakura petals that blow away from your pointer."
              className="h-(--stage-contact) w-full"
              swatch={{ colors: ["var(--sky)", "var(--mint)"], seed: 21, angle: -16, size: [0.82, 0.86], offset: [0, 10] }}
            />
          </div>
          <div className="relative z-10 md:order-1 md:col-span-5">
            <Reveal as="p" className="eyebrow">
              <span className="num text-[13px] tabular-nums">04</span>
              <span>What&apos;s next</span>
              <span className="jp text-signal">次へ</span>
            </Reveal>
            <Reveal as="h2" delay={60} className="display mt-4 text-h2 md:mt-5">
              Let&apos;s make something <span className="accent">beautiful.</span>
            </Reveal>
            <Reveal as="p" delay={120} className="mt-5 max-w-[40ch] text-lead leading-relaxed text-ink-soft">
              Got a product that deserves a great interface, or a hard frontend problem? I&apos;d love to hear about it.
            </Reveal>
            <Reveal delay={180} className="mt-7 flex flex-wrap items-center gap-2.5 md:gap-3">
              <button type="button" onClick={copy} className="group btn btn-primary max-w-full">
                <span className="roll min-w-0">
                  <span className="truncate">{copied ? "Copied ✓" : "Copy email"}</span>
                  <span aria-hidden className="truncate">
                    {copied ? "Copied ✓" : profile.email}
                  </span>
                </span>
              </button>
              <a href={profile.resumeUrl} className="btn btn-ghost">
                Résumé
                <span aria-hidden className="text-signal">↓</span>
              </a>
            </Reveal>
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? "Email copied to clipboard" : ""}
            </span>
            <p className="hand mt-4 text-[16px] text-ink-soft">
              or write to{" "}
              <a href={`mailto:${profile.email}`} className="font-bold text-ink underline decoration-signal decoration-2 underline-offset-4">
                {profile.email}
              </a>
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="chip !px-3.5 !py-1.5 !text-[15px] transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[2px_3px_0_0_var(--pop)]">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="mt-16 border-t-2 border-dashed border-ink/25 pt-8 md:mt-24 md:pt-10">
          <Reveal className="grid gap-7 md:grid-cols-12 md:items-center md:gap-10">
            <div className="md:col-span-7">
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                This site, three times over
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {portfolios.map((v, k) =>
                  v.id === CURRENT_PORTFOLIO ? (
                    <li key={v.id} className="note bg-t-sun -rotate-[1deg] px-4 py-3">
                      <span className="hand block text-[17px] font-bold text-ink">{v.name}</span>
                      <span className="hand block text-[15px] font-semibold text-ink/75">you are here ✦</span>
                    </li>
                  ) : (
                    <li key={v.id}>
                      <a href={v.href} target="_blank" rel="noreferrer" className={`note ${k % 2 ? "bg-t-sky rotate-[1.2deg]" : "bg-t-pink -rotate-[1.4deg]"} group block px-4 py-3 transition-transform duration-200 hover:-translate-y-0.5`}>
                        <span className="hand block text-[17px] font-bold text-ink">
                          {v.name}{" "}
                          <span aria-hidden className="inline-block transition-transform duration-300 group-hover:rotate-12">
                            ↗
                          </span>
                        </span>
                        <span className="hand block text-[15px] font-semibold text-ink/75">{v.started}</span>
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <Haiku world="rakugaki" className="md:col-span-5" lineClassName="hand text-[20px] font-semibold leading-[1.3] text-ink md:text-[22px]" lastLineClassName="here-last" />
          </Reveal>
          <div className="mt-10 flex flex-col gap-2 border-t-2 border-dashed border-ink/25 pt-6 text-small text-ink-soft md:flex-row md:items-center md:justify-between">
            <p>
              Designed &amp; built with care by <span className="font-semibold text-ink">{profile.name}</span>.
            </p>
            <p className="flex items-center gap-2">
              <span className="jp text-[13px]">ありがとう</span>
              <span>Thanks for scrolling · © {new Date().getFullYear()}</span>
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
