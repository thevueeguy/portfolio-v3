import { play, renderBass, renderEP, renderHat, renderKick, renderSnare, renderVinyl, type Out } from "../instruments";
import { bank, jitter, rng, type Track } from "../music";

/**
 * Rakugaki: "Margin Doodles", a lo-fi beat at 80 bpm with swing.
 * Tine electric piano through a warm filter with tremolo and a slow tape wobble,
 * a soft kit, a round bass and record dust underneath. The chords are a
 * D-minor turnaround (Dm9, G13, Cmaj9, Fmaj9, B♭maj9, A7♭13); short melodic
 * doodles answer them every other bar.
 */

type Chord = { bass: number; ep: number[] };

const PROG: Chord[] = [
  { bass: 38, ep: [53, 57, 60, 64] }, // Dm9
  { bass: 43, ep: [53, 59, 64, 69] }, // G13
  { bass: 36, ep: [52, 55, 59, 62] }, // Cmaj9
  { bass: 41, ep: [57, 60, 64, 67] }, // Fmaj9
  { bass: 46, ep: [50, 53, 57, 60] }, // B♭maj9
  { bass: 45, ep: [55, 61, 65, 70] }, // A7♭9♭13
  { bass: 38, ep: [53, 57, 60, 64] }, // Dm9
  { bass: 45, ep: [55, 61, 65, 70] }, // A7♭9♭13
];

const LEAD = [69, 72, 74, 76, 77, 79, 81, 84]; // D dorian-ish pentatonic, A4–C6

export default function rakugaki(): Track {
  let o: Out;
  const r = rng(23);
  const ep = bank((m) => renderEP(32000, m));
  const bass = bank((m) => renderBass(32000, m));
  const kit: Record<string, AudioBuffer> = {};
  let keysBus: GainNode;
  let drumBus: GainNode;
  let wobble: GainNode;
  let lfos: OscillatorNode[] = [];
  let dust: AudioBufferSourceNode | null = null;
  let dustBuf: AudioBuffer;
  let doodle: { s: number; m: number; v: number }[] = [];
  let lead = 3;

  const keyOut = (): Out => ({ ...o, dry: keysBus });
  const epNote = (m: number, t: number, gain: number) => {
    const b = ep.get(m);
    if (b) play(keyOut(), b, t, { gain, pan: (m - 62) / 40, wet: 0.2, detune: wobble });
  };
  const hit = (name: string, t: number, gain: number, pan = 0) => play({ ...o, dry: drumBus }, kit[name], t + jitter(r, 6), { gain, pan, wet: 0.05 });

  const makeDoodle = () => {
    // 3–6 notes in a bar, mostly on eighths, mostly stepwise
    const steps = [0, 2, 3, 4, 6, 8, 10, 11, 12, 14].filter(() => r.chance(0.42)).slice(0, 6);
    if (steps.length < 3) steps.push(4, 8, 12);
    steps.sort((a, b) => a - b);
    doodle = [...new Set(steps)].map((s) => {
      lead = Math.max(0, Math.min(LEAD.length - 1, lead + r.pick([-2, -1, -1, 1, 1, 2])));
      return { s, m: LEAD[lead], v: 0.34 + r.range(-0.06, 0.08) };
    });
  };

  return {
    bpm: 80,
    swing: 0.2,
    async prepare(out) {
      o = out;
      const { ctx } = o;
      // keys: warm filter, then tremolo
      keysBus = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 3400;
      lp.Q.value = 0.5;
      const trem = ctx.createGain();
      trem.gain.value = 1.5;
      keysBus.connect(lp).connect(trem).connect(o.dry);
      drumBus = ctx.createGain();
      const dlp = ctx.createBiquadFilter();
      dlp.type = "lowpass";
      dlp.frequency.value = 6500;
      drumBus.gain.value = 0.9;
      drumBus.connect(dlp).connect(o.dry);
      const tremLfo = ctx.createOscillator();
      tremLfo.frequency.value = 4.2;
      const tremDepth = ctx.createGain();
      tremDepth.gain.value = 0.22;
      tremLfo.connect(tremDepth).connect(trem.gain);
      // tape wobble, in cents, shared by every key note
      const wowLfo = ctx.createOscillator();
      wowLfo.frequency.value = 0.55;
      wobble = ctx.createGain();
      wobble.gain.value = 7;
      wowLfo.connect(wobble);
      lfos = [tremLfo, wowLfo];
      lfos.forEach((l) => l.start());

      const sr = 32000;
      [kit.kick, kit.snare, kit.hat, kit.open] = await Promise.all([renderKick(sr), renderSnare(sr), renderHat(sr), renderHat(sr, true)]);
      dustBuf = renderVinyl(ctx);
      await Promise.all([ep.warm([...PROG[0].ep, ...PROG[1].ep]), bass.warm([PROG[0].bass, PROG[1].bass])]);
      void ep.trickle([...new Set([...PROG.flatMap((c) => c.ep), ...LEAD])]);
      void bass.trickle([...new Set(PROG.flatMap((c) => [c.bass, c.bass + 7, c.bass + 12, c.bass - 1]))]);
    },
    onStart(t) {
      const { ctx } = o;
      dust = ctx.createBufferSource();
      dust.buffer = dustBuf;
      dust.loop = true;
      const g = ctx.createGain();
      g.gain.value = 0.22;
      dust.connect(g).connect(o.dry);
      dust.start(t);
    },
    onStop() {
      try {
        dust?.stop();
      } catch {}
      dust = null;
    },
    step(i, t) {
      const s = i % 16;
      const bar = Math.floor(i / 16);
      const chord = PROG[bar % PROG.length];
      const nextChord = PROG[(bar + 1) % PROG.length];
      const intro = bar < 1;

      // Keys: the chord on the one (rolled), sometimes again, sometimes early
      if (s === 0) chord.ep.forEach((m, k) => epNote(m, t + k * 0.014 + jitter(r, 6), 0.5 - k * 0.03));
      if (s === 10 && r.chance(0.45)) chord.ep.slice(1).forEach((m, k) => epNote(m, t + k * 0.01, 0.28));
      if (s === 14 && r.chance(0.25)) nextChord.ep.slice(0, 3).forEach((m, k) => epNote(m, t + k * 0.012, 0.3));

      // Doodles answer the chords every other bar
      if (s === 0 && bar % 2 === 1) makeDoodle();
      if (bar % 2 === 1) doodle.filter((d) => d.s === s).forEach((d) => epNote(d.m, t, d.v));

      // Bass
      if (!intro) {
        const bn = (m: number, g: number) => {
          const b = bass.get(m);
          if (b) play(o, b, t, { gain: g });
        };
        if (s === 0) bn(chord.bass, 0.9);
        if (s === 10) bn(r.chance(0.6) ? chord.bass + 7 : chord.bass + 12, 0.6);
        if (s === 14 && r.chance(0.3)) bn(nextChord.bass - 1, 0.45);
      }

      // Drums
      if (intro) {
        if (s % 4 === 0) hit("hat", t, 0.16);
        return;
      }
      if (s === 0 || s === 10) hit("kick", t, 0.95);
      if (s === 7 && r.chance(0.35)) hit("kick", t, 0.5);
      if (s === 4 || s === 12) hit("snare", t, 0.62);
      if (s === 15 && r.chance(0.3)) hit("snare", t, 0.16);
      if (s % 2 === 0) hit(s === 14 && bar % 4 === 3 ? "open" : "hat", t, s % 4 === 0 ? 0.26 : 0.17, 0.25);
      else if (r.chance(0.2)) hit("hat", t, 0.08, 0.25);
    },
  };
}
