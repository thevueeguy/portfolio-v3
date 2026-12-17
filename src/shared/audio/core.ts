import { useSyncExternalStore } from "react";
import { impulse, noiseBuffer } from "./instruments";

/**
 * One audio graph for the whole page: music and sound effects share a
 * context, a gentle compressor and the visitor's one sound preference.
 *
 *   music ─┬───────────────┐
 *          └─ reverb ─ wet ─┤
 *   sfx ───────────────────┴─ master ─ compressor ─ speakers
 *
 * Sound is off until the visitor turns it on with the corner button, which
 * pulses as an invitation until they choose. Once they choose "on", later
 * visits remember it; browsers still only start audio after a click, tap or
 * key press, so the music waits for one (the button shows it is waiting).
 * It pauses while the tab is hidden.
 */

function signal<T>(initial: T) {
  let value = initial;
  const subs = new Set<() => void>();
  return {
    get: () => value,
    set(next: T) {
      if (Object.is(next, value)) return;
      value = next;
      subs.forEach((s) => s());
    },
    subscribe(fn: () => void) {
      subs.add(fn);
      return () => {
        subs.delete(fn);
      };
    },
  };
}
type Signal<T> = ReturnType<typeof signal<T>>;
export function useAudioSignal<T>(s: Signal<T>) {
  return useSyncExternalStore(s.subscribe, s.get, s.get);
}

const KEY = "sound";
/** The visitor's choice. Off until they turn it on. */
export const soundOn = signal(false);
/** Whether they have chosen at all (until then the button invites them). */
export const soundChosen = signal(false);
/** What the music is actually doing. */
export const phase = signal<"off" | "waiting" | "playing">("off");

export type Graph = {
  ctx: AudioContext;
  master: GainNode;
  music: GainNode;
  sfx: GainNode;
  wet: ConvolverNode;
  noise: AudioBuffer;
};
let graph: Graph | null = null;

export const MUSIC_LEVEL = 0.62;

export function getGraph(): Graph | null {
  if (graph) return graph;
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.knee.value = 12;
  comp.ratio.value = 3;
  comp.attack.value = 0.006;
  comp.release.value = 0.25;
  const master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(comp).connect(ctx.destination);
  const music = ctx.createGain();
  music.gain.value = 0;
  music.connect(master);
  const wet = ctx.createConvolver();
  wet.buffer = impulse(ctx, 3.4, 2.8);
  const wetGain = ctx.createGain();
  wetGain.gain.value = 0.55;
  wet.connect(wetGain).connect(music);
  const sfx = ctx.createGain();
  sfx.gain.value = 0.7;
  sfx.connect(master);
  graph = { ctx, master, music, sfx, wet, noise: noiseBuffer(ctx, 3) };
  return graph;
}

/** Fade the music bus. */
export function fadeMusic(to: number, seconds: number) {
  const g = graph;
  if (!g) return;
  const now = g.ctx.currentTime;
  g.music.gain.cancelScheduledValues(now);
  g.music.gain.setValueAtTime(g.music.gain.value, now);
  g.music.gain.linearRampToValueAtTime(to, now + seconds);
}

type Player = { start: () => Promise<void>; stop: () => void };
let player: Player | null = null;
let waitingForGesture = false;
let hiddenPause = false;
let starting = false;

const GESTURES = ["pointerdown", "keydown", "touchend"] as const;

function onGesture() {
  GESTURES.forEach((e) => removeEventListener(e, onGesture, true));
  waitingForGesture = false;
  if (soundOn.get()) void begin();
}

function waitForGesture() {
  if (waitingForGesture) return;
  waitingForGesture = true;
  phase.set("waiting");
  GESTURES.forEach((e) => addEventListener(e, onGesture, true));
}

async function begin() {
  const g = getGraph();
  if (!g || !player || starting || phase.get() === "playing") return;
  starting = true;
  try {
    if (g.ctx.state !== "running") {
      try {
        await Promise.race([g.ctx.resume(), new Promise((r) => setTimeout(r, 160))]);
      } catch {}
    }
    if (g.ctx.state !== "running") return waitForGesture();
    if (!soundOn.get()) return;
    phase.set("playing");
    await player.start();
    if (phase.get() === "playing") fadeMusic(MUSIC_LEVEL, 2.4);
  } finally {
    starting = false;
  }
}

function halt() {
  phase.set("off");
  fadeMusic(0, 0.5);
  const g = graph;
  setTimeout(() => {
    if (phase.get() !== "off") return;
    player?.stop();
    if (g && g.ctx.state === "running") void g.ctx.suspend();
  }, 600);
}

/** Called once per page by the corner dock with that world's music. */
export function bootAudio(p: Player) {
  player = p;
  try {
    const saved = localStorage.getItem(KEY);
    soundChosen.set(saved !== null);
    soundOn.set(saved === "on");
  } catch {}
  document.addEventListener("visibilitychange", () => {
    const g = graph;
    if (!g) return;
    if (document.hidden && phase.get() === "playing") {
      hiddenPause = true;
      fadeMusic(0, 0.25);
      setTimeout(() => document.hidden && void g.ctx.suspend(), 300);
    } else if (!document.hidden && hiddenPause) {
      hiddenPause = false;
      if (soundOn.get() && phase.get() === "playing") void g.ctx.resume().then(() => fadeMusic(MUSIC_LEVEL, 1.2));
    }
  });
  if (soundOn.get()) void begin();
}

export function setSoundOn(on: boolean) {
  soundOn.set(on);
  soundChosen.set(true);
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
  if (on) void begin();
  else halt();
}

/** For sound effects: the graph, if sound is on (waking the context if it can). */
export function sfxGraph(): Graph | null {
  if (!soundOn.get()) return null;
  const g = getGraph();
  if (!g) return null;
  if (g.ctx.state === "suspended" && !document.hidden) void g.ctx.resume().catch(() => {});
  return g;
}
