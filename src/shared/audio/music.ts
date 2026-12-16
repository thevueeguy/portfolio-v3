import { getGraph } from "./core";
import type { Out } from "./instruments";

/**
 * A step sequencer. A track gets a call for every sixteenth note, a quarter
 * of a second before it sounds, and schedules what plays on it. Nothing is a
 * recording: the music is composed by the track's code, with small seeded
 * variations so it does not loop identically.
 */
export type Track = {
  bpm: number;
  /** Delay of every other sixteenth, as a fraction of one (lo-fi swing). */
  swing?: number;
  prepare(o: Out): Promise<void>;
  step(i: number, t: number, s16: number): void;
  onStart?(t: number): void;
  onStop?(): void;
};

export function makePlayer(load: () => Promise<Track>) {
  let track: Track | null = null;
  let running = false;
  let timer = 0;
  let next = 0;
  let i = 0;

  const tick = () => {
    const g = getGraph();
    if (!g || !track || !running) return;
    const s16 = 60 / track.bpm / 4;
    const now = g.ctx.currentTime;
    if (next < now) next = now + 0.05; // fell behind (a stalled tab): skip ahead
    while (next < now + 0.25) {
      const t = next + (i % 2 ? (track.swing ?? 0) * s16 : 0);
      track.step(i, t, s16);
      next += s16;
      i++;
    }
  };

  return {
    async start() {
      if (running) return;
      running = true;
      const g = getGraph();
      if (!g) return;
      if (!track) {
        track = await load();
        await track.prepare({ ctx: g.ctx, dry: g.music, wet: g.wet, noise: g.noise });
      }
      if (!running) return;
      next = g.ctx.currentTime + 0.1;
      track.onStart?.(next);
      tick();
      timer = window.setInterval(tick, 40);
    },
    stop() {
      running = false;
      clearInterval(timer);
      track?.onStop?.();
    },
  };
}

/** Rendered notes, made on first use. */
export function bank(render: (midi: number) => Promise<AudioBuffer> | AudioBuffer) {
  const ready = new Map<number, AudioBuffer>();
  const pending = new Map<number, Promise<void>>();
  const make = (m: number) => {
    if (!pending.has(m))
      pending.set(
        m,
        Promise.resolve(render(m)).then((b) => {
          ready.set(m, b);
        }),
      );
    return pending.get(m)!;
  };
  return {
    /** The note if rendered; otherwise start rendering it and skip it this time. */
    get(m: number) {
      const b = ready.get(m);
      if (!b) void make(m);
      return b ?? null;
    },
    warm(ms: number[]) {
      return Promise.all(ms.map(make));
    },
    /** Render the rest in the background, a few at a time. */
    async trickle(ms: number[]) {
      for (const m of ms) await make(m);
    },
  };
}

/** Small, seeded randomness: variations differ per loop but never sound broken. */
export function rng(seed = 7) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    chance: (p: number) => next() < p,
    pick: <T,>(xs: readonly T[]) => xs[Math.floor(next() * xs.length)],
    range: (lo: number, hi: number) => lo + (hi - lo) * next(),
  };
}

/** Humanise: a few milliseconds early or late. */
export const jitter = (r: ReturnType<typeof rng>, ms = 8) => (r.next() - 0.5) * (ms / 500);
