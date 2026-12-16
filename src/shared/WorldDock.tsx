"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./WorldDock.module.css";
import { WORLDS, WORLD_KEY, worldById, worldHref, type WorldId } from "./worlds";
import { bootAudio, fadeMusic, phase, setSoundOn, soundOn, useAudioSignal } from "./audio/core";
import { makePlayer } from "./audio/music";

const tracks: Record<WorldId, () => Promise<import("./audio/music").Track>> = {
  sora: () => import("./audio/tracks/sora").then((m) => m.default()),
  rakugaki: () => import("./audio/tracks/rakugaki").then((m) => m.default()),
  hanabi: () => import("./audio/tracks/hanabi").then((m) => m.default()),
};

const swatch = (id: WorldId) => {
  const s = worldById(id).swatch;
  return { background: `linear-gradient(135deg, ${s.from}, ${s.to})`, color: s.ink };
};

/**
 * The corner dock, the same in every world (dressed in that world's style):
 * the music/sound switch, and the switch between worlds.
 */
export default function WorldDock({ world }: { world: WorldId }) {
  const on = useAudioSignal(soundOn);
  const ph = useAudioSignal(phase);
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState<WorldId | null>(null);
  const [hint, setHint] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const here = worldById(world);

  useEffect(() => {
    bootAudio(makePlayer(tracks[world]));
    const t = setTimeout(() => document.documentElement.removeAttribute("data-arrive"), 900);
    return () => clearTimeout(t);
  }, [world]);

  // A one-time nudge while the music waits for a first tap.
  useEffect(() => {
    if (ph !== "waiting") return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("music-hint") === "1";
      sessionStorage.setItem("music-hint", "1");
    } catch {}
    if (seen) return;
    const a = setTimeout(() => setHint(true), 1400);
    const b = setTimeout(() => setHint(false), 7400);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [ph]);

  useEffect(() => {
    if (!open) return;
    const first = menuRef.current?.querySelector<HTMLButtonElement>("[aria-checked='true']");
    first?.focus();
    const away = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node) && !triggerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("pointerdown", away);
    // warm the other worlds' pages
    WORLDS.filter((w) => w.id !== world).forEach((w) => {
      const l = document.createElement("link");
      l.rel = "prefetch";
      l.href = worldHref(w.id, world);
      document.head.appendChild(l);
    });
    return () => removeEventListener("pointerdown", away);
  }, [open, world]);

  const go = (id: WorldId) => {
    if (id === world) return setOpen(false);
    try {
      localStorage.setItem(WORLD_KEY, id);
      sessionStorage.setItem("arrive", id);
    } catch {}
    setOpen(false);
    setLeaving(id);
    fadeMusic(0, 0.5);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => location.assign(worldHref(id, world)), reduce ? 0 : 640);
  };

  const onMenuKey = (e: KeyboardEvent) => {
    const items = [...(menuRef.current?.querySelectorAll<HTMLButtonElement>("[role='menuitemradio']") ?? [])];
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "Escape") {
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      items[(i + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length]?.focus();
    } else if (e.key === "Tab") setOpen(false);
  };

  const soundLabel = !on ? "Sound is off. Turn music and sound on" : ph === "waiting" ? "Music starts on your first tap or key press. Turn sound off" : "Music and sound are on. Turn them off";

  return (
    <>
      <div className={styles.dock} data-world={world}>
        {hint && ph === "waiting" && (
          <p className={styles.hint} role="status">
            ♪ The music starts on your first tap
          </p>
        )}

        <button
          type="button"
          className={`${styles.btn} ${styles.sound}`}
          data-state={on ? ph : "off"}
          aria-pressed={on}
          aria-label={soundLabel}
          title={soundLabel}
          onClick={() => setSoundOn(!on)}
        >
          <span className={styles.eq} aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
          {!on && <span className={styles.slash} aria-hidden />}
        </button>

        <div className={styles.switch}>
          <button
            ref={triggerRef}
            type="button"
            className={`${styles.btn} ${styles.trigger}`}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={`World: ${here.name}. Change the look of the site`}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={styles.seal} style={swatch(world)} aria-hidden>
              {here.glyph}
            </span>
            <span className={styles.triggerText}>
              <span className={styles.kicker}>World</span>
              <span className={styles.name}>{here.name}</span>
            </span>
            <svg className={styles.chev} viewBox="0 0 12 12" aria-hidden>
              <path d="M3 7.5 6 4.5l3 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {open && (
            <div ref={menuRef} className={styles.menu} role="menu" aria-label="Choose a world" onKeyDown={onMenuKey}>
              <p className={styles.menuHead}>
                <span>Choose a world</span>
                <span className={styles.menuJp} lang="ja">
                  世界
                </span>
              </p>
              {WORLDS.map((w) => {
                const cur = w.id === world;
                return (
                  <button key={w.id} type="button" role="menuitemradio" aria-checked={cur} className={styles.option} onClick={() => go(w.id)}>
                    <span className={styles.preview} style={swatch(w.id)} aria-hidden>
                      <span className={styles.previewGlyph}>{w.glyph}</span>
                    </span>
                    <span className={styles.optText}>
                      <span className={styles.optName}>
                        {w.name}{" "}
                        <span className={styles.optJp} lang="ja">
                          {w.jp}
                        </span>
                        {cur && <span className={styles.here}>Here</span>}
                      </span>
                      <span className={styles.optTag}>{w.tagline}</span>
                      <span className={styles.optTrack}>
                        ♪ {w.track.title} · {w.track.mood}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* The wipe out to another world, and the one this world arrives with */}
      {leaving && (
        <div className={styles.wipe} data-world={world} style={swatch(leaving)} aria-live="assertive">
          <span className={styles.wipeGlyph}>{worldById(leaving).glyph}</span>
          <span className={styles.wipeName}>{worldById(leaving).name}</span>
        </div>
      )}
      <div className={`${styles.wipe} ${styles.arrive}`} data-world={world} style={swatch(world)} aria-hidden>
        <span className={styles.wipeGlyph}>{here.glyph}</span>
        <span className={styles.wipeName}>{here.name}</span>
      </div>
    </>
  );
}
