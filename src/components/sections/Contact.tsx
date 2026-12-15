"use client";

import { useRef, useState } from "react";
import { profile } from "@/content/profile";
import Stage3D from "../Stage3D";
import Scramble from "../Scramble";

/** 04: Next. The slabs assemble into a door; the call to action sits inside it. */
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
    <section id="contact" ref={section} className="relative overflow-hidden px-[var(--gutter)] pt-28 pb-16 md:pt-40 md:pb-20">
      <div className="mx-auto max-w-[1400px]">
        <p className="flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em]">
          <span className="text-blueprint">04</span>
          <span className="h-px w-8 bg-blueprint/50" />
          <Scramble text="Next" className="text-ink-soft" />
        </p>
        <div className="relative mx-auto mt-6 grid place-items-center">
          <Stage3D
            kind="portal"
            track={section}
            label="Layer slabs assembling into a ring-shaped door. It turns toward your pointer and opens as you move to its centre."
            className="h-[min(78vw,640px)] w-full max-w-[900px]"
          />
          <div className="pointer-events-none absolute inset-0 z-30 grid place-items-center text-center">
            <div className="pointer-events-auto">
              <h2 className="font-display text-[clamp(44px,7vw,104px)] leading-[0.92] tracking-[-0.015em]">
                Let&apos;s build
                <br />
                <em className="text-blueprint">the next layer.</em>
              </h2>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={copy}
                  className="group rounded-full bg-signal px-5 py-2.5 text-[15px] text-white transition-[scale] duration-150 active:scale-[0.97]"
                >
                  <span className="roll">
                    <span>{copied ? "Copied ✓" : profile.email}</span>
                    <span aria-hidden>{copied ? "Copied ✓" : "Copy email"}</span>
                  </span>
                </button>
                <a
                  href={profile.resumeUrl}
                  className="rounded-full border border-ink/15 bg-card px-5 py-2.5 text-[15px] transition-[border-color,scale] duration-150 hover:border-ink/40 active:scale-[0.97]"
                >
                  Résumé (PDF)
                </a>
              </div>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? "Email copied to clipboard" : ""}
              </span>
            </div>
          </div>
        </div>

        <footer className="mt-20 grid gap-6 border-t border-ink/15 pt-8 text-[13px] text-ink-soft md:grid-cols-3">
          <ul className="flex gap-5">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="transition-colors duration-150 hover:text-signal">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
          <p className="md:text-center">
            Designed &amp; built by {profile.name}. No CMS: every word lives in <code className="font-mono text-[12px]">/content</code>.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] md:text-right">
            © {new Date().getFullYear()} · {profile.location}
          </p>
        </footer>
      </div>
    </section>
  );
}
