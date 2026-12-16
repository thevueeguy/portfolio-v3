"use client";

import { setSound, soundOn } from "@/lib/sound";
import { useSignal } from "@/lib/store";

/** 音 (oto, sound). Off until you ask: the page never makes noise uninvited. */
export default function SoundToggle() {
  const on = useSignal(soundOn);
  return (
    <button
      type="button"
      onClick={() => setSound(!on)}
      aria-pressed={on}
      aria-label={on ? "Sound on. Turn sound off" : "Sound off. Turn sound on"}
      title={on ? "音 Sound: on" : "音 Sound: off. Turn it on for the full experience"}
      className={`tog ${on ? "tog-on" : ""}`}
    >
      <span className="jp text-[15px] leading-none">音</span>
      <svg viewBox="0 0 20 16" className="h-3.5 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
        <path d="M2 6h3l4-3v10L5 10H2z" fill="currentColor" stroke="none" />
        {on ? (
          <>
            <path d="M12 5.5c1 1.4 1 3.6 0 5" className="tog-wave" />
            <path d="M14.8 3.5c2 2.6 2 6.4 0 9" className="tog-wave" style={{ animationDelay: "0.15s" }} />
          </>
        ) : (
          <path d="M12.5 5.5l5 5M17.5 5.5l-5 5" />
        )}
      </svg>
      {!on && <span className="tog-dot" aria-hidden />}
    </button>
  );
}
