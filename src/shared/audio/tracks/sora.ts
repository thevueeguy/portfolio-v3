import { play, renderPiano, type Out } from "../instruments";
import { bank, jitter, rng, type Track } from "../music";

/**
 * Sora: "Wide Sky Étude", solo piano in D major at 66 bpm.
 * The left hand walks an eight-bar progression (Gmaj9, D/F#, Em9, A7sus4…)
 * in one of three patterns; the right hand improvises in the major
 * pentatonic, landing on a chord tone at every bar line and breathing at the
 * end of each phrase.
 */

type Chord = { arp: number[]; tones: number[] };

const PROG: Chord[] = [
  { arp: [43, 50, 57, 59, 62, 59, 57, 50], tones: [71, 74, 78, 81, 83] }, // Gmaj9
  { arp: [42, 50, 57, 64, 66, 64, 57, 50], tones: [69, 74, 76, 78, 81] }, // D/F#
  { arp: [40, 47, 55, 62, 66, 62, 55, 47], tones: [71, 74, 78, 79, 83] }, // Em9
  { arp: [45, 52, 55, 62, 64, 61, 57, 52], tones: [69, 74, 76, 79, 81] }, // A7sus4 → A7
  { arp: [47, 54, 57, 62, 64, 62, 57, 54], tones: [71, 74, 76, 78, 81] }, // Bm11
  { arp: [43, 50, 54, 59, 61, 59, 54, 50], tones: [71, 73, 74, 78, 83] }, // Gmaj7#11
  { arp: [40, 47, 50, 55, 59, 55, 50, 47], tones: [71, 74, 76, 79, 83] }, // Em7
  { arp: [45, 52, 57, 59, 61, 59, 57, 52], tones: [69, 73, 76, 81, 85] }, // A add9
];

const POOL = [69, 71, 73, 74, 76, 78, 79, 81, 83, 85, 86, 88]; // D major, A4–E6

export default function sora(): Track {
  let o: Out;
  const r = rng(11);
  const keys = bank((m) => renderPiano(32000, m));
  let melody = POOL.indexOf(81);
  let pattern = 0;

  const note = (m: number, t: number, gain: number) => {
    const b = keys.get(m);
    if (b) play(o, b, t + jitter(r, 10), { gain: gain * 1.9, pan: Math.max(-0.6, Math.min(0.6, (m - 64) / 36)), wet: 0.42 });
  };

  return {
    bpm: 66,
    async prepare(out) {
      o = out;
      const first = [...new Set([...PROG[0].arp, ...PROG[1].arp, ...PROG[0].tones, 81])];
      await keys.warm(first);
      const rest = [...new Set([...PROG.flatMap((c) => [...c.arp, ...c.tones]), ...POOL])].filter((m) => !first.includes(m));
      void keys.trickle(rest);
    },
    step(i, t) {
      const s = i % 16;
      const bar = Math.floor(i / 16);
      const chord = PROG[bar % PROG.length];
      if (s === 0 && bar % 4 === 0) pattern = bar === 0 ? 0 : r.pick([0, 0, 1, 2]);

      // Left hand
      if (pattern === 0 && s % 2 === 0) {
        const k = s / 2;
        note(chord.arp[k], t, k === 0 ? 0.85 : 0.36 + r.range(-0.06, 0.06));
      } else if (pattern === 1) {
        // bass, then soft block dyads on the beats
        if (s === 0) note(chord.arp[0], t, 0.85);
        if (s === 4 || s === 8 || s === 12) {
          note(chord.arp[2], t, 0.3);
          note(chord.arp[s === 8 ? 4 : 3], t + 0.012, 0.28);
        }
      } else if (pattern === 2) {
        // a slower, rolling figure
        const map: Record<number, number> = { 0: 0, 3: 1, 6: 2, 8: 3, 10: 4, 13: 2 };
        if (s in map) note(chord.arp[map[s]], t, s === 0 ? 0.85 : 0.34);
      }

      // Right hand
      if (s % 2) return;
      const phraseEnd = bar % 4 === 3;
      let p = s === 0 ? 0.72 : s % 4 === 0 ? 0.42 : 0.16;
      if (phraseEnd) p *= s < 8 ? 0.8 : 0.08;
      if (bar < 1) p *= 0.4; // let the first bar be just the left hand
      if (!r.chance(p)) return;
      if (s === 0) {
        // land on the chord tone nearest to where the line is
        const cur = POOL[melody];
        const target = chord.tones.reduce((a, b) => (Math.abs(b - cur) < Math.abs(a - cur) ? b : a));
        melody = Math.max(0, POOL.indexOf(target));
      } else {
        const toCentre = POOL[melody] > 82 ? -1 : POOL[melody] < 73 ? 1 : 0;
        melody = Math.max(0, Math.min(POOL.length - 1, melody + r.pick([-2, -1, -1, 1, 1, 2]) + toCentre));
      }
      const vel = (s === 0 ? 0.5 : 0.38) + r.range(-0.06, 0.06);
      note(POOL[melody], t, vel);
      if (s === 0 && r.chance(0.3) && melody >= 2) note(POOL[melody - 2], t + 0.01, vel * 0.7);
    },
  };
}
