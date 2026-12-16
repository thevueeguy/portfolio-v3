import { flute, pad, play, renderPluck, renderRim, renderShime, renderTaiko, type Out, type PluckOpts } from "../instruments";
import { bank, jitter, rng, type Track } from "../music";

/**
 * Hanabi: "Ember Festival", an original piece in D minor at 96 bpm, written
 * for this site in the spirit of a festival-night anime score.
 *
 *   Intro  (4 bars)  koto arpeggios, a drone, the flute calling
 *   A      (8)       shamisen ostinato in 3-3-2, taiko and shime groove, strings
 *   B      (8)       the flute's theme over the full ensemble
 *   Break  (4)       drums drop to a shime roll; four great unison hits
 *   A'     (8)       the groove again, with the flute's counter-line
 *   … then back to A.
 */

type Chord = { root: number; pad: number[]; koto: number[] };
const C: Record<string, Chord> = {
  Dm: { root: 50, pad: [38, 57, 62, 65], koto: [62, 65, 69, 74] },
  Bb: { root: 46, pad: [34, 58, 62, 65], koto: [62, 65, 70, 74] },
  C: { root: 48, pad: [36, 55, 60, 64], koto: [60, 64, 67, 72] },
  Am: { root: 45, pad: [33, 57, 60, 64], koto: [60, 64, 69, 72] },
  A: { root: 45, pad: [33, 57, 61, 64], koto: [61, 64, 69, 73] },
  Gm: { root: 43, pad: [31, 58, 62, 67], koto: [62, 67, 70, 74] },
};

const INTRO = ["Dm", "Dm", "Bb", "C"];
const A = ["Dm", "Dm", "Bb", "C", "Dm", "Dm", "Bb", "A"];
const B = ["Bb", "C", "Am", "Dm", "Bb", "C", "A", "A"];
const BREAK = ["Gm", "Bb", "A", "A"];
const FORM = [...INTRO, ...A, ...B, ...BREAK, ...A]; // 32 bars; loops back to bar 4
const SECTION = (bar: number) => (bar < 4 ? "intro" : bar < 12 ? "A" : bar < 20 ? "B" : bar < 24 ? "break" : "A2");

// Melodies: [step, midi, length in sixteenths], one array per bar
type Line = [number, number, number][][];
const CALL: Line = [
  [[4, 81, 12]],
  [[0, 79, 2], [2, 81, 14]],
  [[0, 77, 4], [4, 74, 12]],
  [[0, 76, 8], [8, 79, 8]],
];
const THEME: Line = [
  [[0, 86, 6], [6, 84, 2], [8, 82, 4], [12, 81, 2], [14, 77, 2]],
  [[0, 79, 4], [4, 76, 4], [8, 84, 8]],
  [[0, 81, 6], [6, 79, 2], [8, 76, 4], [12, 79, 4]],
  [[0, 77, 4], [4, 76, 2], [6, 74, 10]],
  [[0, 86, 4], [4, 84, 2], [6, 86, 2], [8, 89, 6], [14, 88, 2]],
  [[0, 86, 4], [4, 84, 4], [8, 79, 4], [12, 84, 4]],
  [[0, 85, 8], [8, 88, 4], [12, 86, 2], [14, 85, 2]],
  [[0, 81, 14]],
];
const COUNTER: Line = [
  [[0, 81, 16]],
  [[0, 77, 8], [8, 79, 8]],
  [[0, 77, 16]],
  [[0, 76, 8], [8, 79, 8]],
  [[0, 81, 16]],
  [[0, 86, 8], [8, 84, 8]],
  [[0, 82, 16]],
  [[0, 81, 8], [8, 85, 8]],
];
const BREAK_LINE: Line = [[], [], [[0, 81, 16]], [[0, 85, 12]]];

// Shamisen ostinato: offsets from the chord root, null = rest, accents in 3-3-2
const OST: (number | null)[] = [0, null, 12, 7, null, 0, 12, null, 0, null, 12, 7, 5, null, 7, null];
const ACCENT = [1, 0, 0.6, 0.75, 0, 0.9, 0.6, 0, 0.95, 0, 0.6, 0.7, 0.75, 0, 0.7, 0];

export default function hanabi(): Track {
  let o: Out;
  const r = rng(31);
  const rates = new Map<string, number>();
  // plucked strings render with the playback rate that puts them in tune
  const tuned = (kind: string, opts: PluckOpts) =>
    bank((m) => {
      const { buffer, rate } = renderPluck(o.ctx, m, opts);
      rates.set(kind + m, rate);
      return buffer;
    });
  const shamisen = tuned("s", { seconds: 1.3, damp: 0.993, bright: 0.85, snap: 0.35 });
  const koto = tuned("k", { seconds: 2.6, damp: 0.9975, bright: 0.55, snap: 0.15 });
  const drums: Record<string, AudioBuffer> = {};

  const pluck = (b: typeof shamisen, kind: string, m: number, t: number, gain: number, pan: number, wet: number) => {
    const buf = b.get(m);
    if (buf) play(o, buf, t + jitter(r, 5), { gain, pan, wet, rate: rates.get(kind + m) });
  };
  const drum = (name: string, t: number, gain: number, pan = 0) => play(o, drums[name], t + jitter(r, 4), { gain, pan, wet: name === "taiko" ? 0.25 : 0.12 });
  const melody = (line: Line, barInSection: number, s: number, t: number, s16: number, vel: number) => {
    const notes = line[barInSection] ?? [];
    for (const [at, m, len] of notes) if (at === s) flute(o, t, m, len * s16 * 0.96, vel);
  };

  return {
    bpm: 96,
    async prepare(out) {
      o = out;
      const sr = 32000;
      [drums.taiko, drums.rim, drums.shime] = await Promise.all([renderTaiko(sr), renderRim(sr), renderShime(sr)]);
      const kotoNotes = [...new Set(Object.values(C).flatMap((c) => c.koto))];
      const shamNotes = [...new Set(Object.values(C).flatMap((c) => [0, 5, 7, 12].map((k) => c.root + k)))];
      await koto.warm(C.Dm.koto);
      void koto.trickle(kotoNotes);
      void shamisen.trickle(shamNotes);
    },
    step(i, t, s16) {
      const s = i % 16;
      const raw = Math.floor(i / 16);
      const bar = raw < FORM.length ? raw : 4 + ((raw - 4) % (FORM.length - 4));
      const sec = SECTION(bar);
      const chord = C[FORM[bar]];
      const inSec = sec === "intro" ? bar : sec === "A" ? bar - 4 : sec === "B" ? bar - 12 : sec === "break" ? bar - 20 : bar - 24;
      const lastOfPhrase = inSec === 7 || (sec === "break" && inSec === 3);

      // Strings, one chord a bar; a low drone under the intro and the break
      if (s === 0) {
        const vol = sec === "intro" ? 0.035 : sec === "B" ? 0.05 : sec === "break" ? 0.055 : 0.04;
        pad(o, t, sec === "intro" || sec === "break" ? chord.pad : chord.pad.slice(1), 16 * s16, vol, sec === "B" ? 1600 : 1100);
      }

      // Koto: arpeggios in the intro, a tremolo building through the break
      if (sec === "intro" && s % 2 === 0) {
        const k = [0, 1, 2, 3, 2, 1, 3, 2][s / 2];
        pluck(koto, "k", chord.koto[k], t, 0.5 - (s % 4 ? 0.12 : 0), 0.35, 0.4);
      }
      if (sec === "break") {
        const building = (inSec * 16 + s) / 64;
        if (inSec < 3) pluck(koto, "k", chord.koto[s % 4 === 0 ? 3 : 2], t, 0.12 + building * 0.4, 0.3, 0.35);
      }
      if ((sec === "A" || sec === "A2") && inSec === 7 && s >= 8 && s % 2 === 0) pluck(koto, "k", chord.koto[(s / 2) % 4], t, 0.4, 0.4, 0.4);

      // Shamisen ostinato
      if (sec === "A" || sec === "B" || sec === "A2") {
        const off = OST[s];
        if (off !== null && !(sec === "B" && s % 4 === 2 && r.chance(0.3))) pluck(shamisen, "s", chord.root + off, t, 0.25 + ACCENT[s] * 0.45, -0.3, 0.12);
      }

      // Taiko and shime
      if (sec === "intro") {
        if (s === 0) drum("taiko", t, inSec === 0 ? 0.9 : 0.6);
        if (inSec === 3 && s >= 8) drum("shime", t, 0.15 + (s - 8) * 0.05);
      } else if (sec === "A" || sec === "A2" || sec === "B") {
        const big = sec === "B" ? [0, 3, 6, 8, 10, 12, 14] : [0, 3, 6, 10, 12];
        if (big.includes(s)) drum("taiko", t, s === 0 ? 1 : s === 6 || s === 10 ? 0.8 : 0.55);
        if (s === 8 || s === 14) drum("rim", t, 0.4, 0.2);
        if (s % 2 === 0) drum("shime", t, s % 8 === 4 ? 0.42 : 0.26, -0.15);
        else if (sec === "B" && r.chance(0.5)) drum("shime", t, 0.13, -0.15);
        if (lastOfPhrase && s >= 8) drum("shime", t, 0.2 + (s - 8) * 0.05, -0.15); // the fill
      } else if (sec === "break") {
        if (inSec < 2 && s === 0) drum("taiko", t, 0.85);
        if (inSec === 2) drum("shime", t, 0.08 + (s / 16) * 0.35, -0.1);
        if (inSec === 3) {
          if ([0, 4, 8, 12].includes(s)) drum("taiko", t, 1);
          if ([0, 4, 8, 12].includes(s)) drum("rim", t, 0.5, 0.2);
          if (s >= 13) drum("taiko", t, 0.75);
        }
      }

      // Flute
      if (sec === "intro") melody(CALL, inSec, s, t, s16, 0.75);
      if (sec === "B") melody(THEME, inSec, s, t, s16, 0.95);
      if (sec === "A2") melody(COUNTER, inSec, s, t, s16, 0.6);
      if (sec === "break") melody(BREAK_LINE, inSec, s, t, s16, 0.85);
    },
  };
}
