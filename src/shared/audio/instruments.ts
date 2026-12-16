/**
 * Instruments, synthesised with Web Audio. Most are rendered once into short
 * buffers (an OfflineAudioContext for the additive and FM voices, plain maths
 * for the plucked strings), so playing a note is a single buffer source.
 * The flute and the string pad are played live: they need to bend and swell.
 */

export const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/** Where a voice's notes go: a dry output and a reverb send. */
export type Out = { ctx: AudioContext; dry: AudioNode; wet: AudioNode; noise: AudioBuffer };

export function offline(sr: number, seconds: number, build: (oc: OfflineAudioContext) => void) {
  const oc = new OfflineAudioContext(1, Math.ceil(sr * seconds), sr);
  build(oc);
  return oc.startRendering();
}

export function noiseBuffer(ctx: BaseAudioContext, seconds = 2) {
  const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

function burst(oc: BaseAudioContext, dest: AudioNode, t: number, type: BiquadFilterType, freq: number, q: number, peak: number, tau: number, dur = tau * 8) {
  const s = oc.createBufferSource();
  s.buffer = noiseBuffer(oc, dur + 0.02);
  const f = oc.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = oc.createGain();
  g.gain.setValueAtTime(peak, t);
  g.gain.setTargetAtTime(0, t + 0.001, tau);
  s.connect(f).connect(g).connect(dest);
  s.start(t);
}

function sweep(oc: BaseAudioContext, dest: AudioNode, f0: number, f1: number, glide: number, peak: number, tau: number, type: OscillatorType = "sine", len = 2) {
  const o = oc.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f0, 0);
  o.frequency.exponentialRampToValueAtTime(f1, glide);
  const g = oc.createGain();
  g.gain.setValueAtTime(0, 0);
  g.gain.linearRampToValueAtTime(peak, 0.002);
  g.gain.setTargetAtTime(0, 0.004, tau);
  o.connect(g).connect(dest);
  o.start(0);
  o.stop(len);
}

/* ─── Keys ─────────────────────────────────────────────────────────────── */

/**
 * A felt-soft grand: stretched (slightly inharmonic) partials, two strings per
 * note a hair apart so they beat, a fast "prompt" decay into a long aftersound,
 * and a little hammer noise on the attack.
 */
export function renderPiano(sr: number, midi: number) {
  const f = mtof(midi);
  const len = midi < 52 ? 6 : midi < 70 ? 4.6 : 3.4;
  return offline(sr, len, (oc) => {
    const out = oc.createGain();
    out.gain.setValueAtTime(0.3, 0);
    out.gain.setValueAtTime(0.3, len - 0.35);
    out.gain.linearRampToValueAtTime(0, len);
    const lp = oc.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = Math.min(6500, 700 + f * 5);
    lp.Q.value = 0.4;
    out.connect(lp).connect(oc.destination);

    const B = 0.00007 * Math.pow(2, (midi - 48) / 20);
    const T = 2 + 3.4 * clamp01((86 - midi) / 50);
    const strings = midi > 38 ? [-0.9, 0.9] : [0];
    for (let k = 1; k <= 12; k++) {
      const fk = f * k * Math.sqrt(1 + B * k * k);
      if (fk > Math.min(sr * 0.45, 8000)) break;
      let a = k === 1 ? 1 : 0.62 / Math.pow(k, 1.2);
      if (k === 7) a *= 0.2; // the hammer strikes near the 7th's node
      const tk = T / (1 + 0.5 * (k - 1));
      for (const cents of strings) {
        const o = oc.createOscillator();
        o.frequency.value = fk * Math.pow(2, (cents * (1 + k * 0.1)) / 1200);
        const g = oc.createGain();
        const peak = a / strings.length;
        g.gain.setValueAtTime(0, 0);
        g.gain.linearRampToValueAtTime(peak, 0.003);
        g.gain.setTargetAtTime(peak * 0.36, 0.004, tk * 0.07);
        g.gain.setTargetAtTime(0, tk * 0.22, tk * 0.24);
        o.connect(g).connect(out);
        o.start(0);
        o.stop(len);
      }
    }
    burst(oc, out, 0, "bandpass", Math.min(3500, f * 3), 1.1, 0.1, 0.008, 0.06);
  });
}

/**
 * A tine electric piano by FM: a 1:1 modulator for the bark, a 14:1 one for
 * the bell-like tine at the attack.
 */
export function renderEP(sr: number, midi: number) {
  const f = mtof(midi);
  const len = midi < 50 ? 4.5 : 3.6;
  return offline(sr, len, (oc) => {
    const out = oc.createGain();
    out.gain.setValueAtTime(0.26, 0);
    out.gain.setValueAtTime(0.26, len - 0.3);
    out.gain.linearRampToValueAtTime(0, len);
    out.connect(oc.destination);

    const car = oc.createOscillator();
    car.frequency.value = f;
    const amp = oc.createGain();
    amp.gain.setValueAtTime(0, 0);
    amp.gain.linearRampToValueAtTime(1, 0.002);
    amp.gain.setTargetAtTime(0, 0.01, midi < 55 ? 1.4 : 1.0);
    car.connect(amp).connect(out);

    const m1 = oc.createOscillator();
    m1.frequency.value = f;
    const i1 = oc.createGain();
    i1.gain.setValueAtTime(f * 1.6, 0);
    i1.gain.setTargetAtTime(f * 0.28, 0.005, 0.22);
    m1.connect(i1).connect(car.frequency);

    const m2 = oc.createOscillator();
    m2.frequency.value = f * 14;
    const i2 = oc.createGain();
    i2.gain.setValueAtTime(f * 1.1, 0);
    i2.gain.setTargetAtTime(0, 0.002, 0.018);
    m2.connect(i2).connect(car.frequency);

    [car, m1, m2].forEach((o) => {
      o.start(0);
      o.stop(len);
    });
  });
}

/** A round, short sub bass with a little edge so small speakers can hear it. */
export function renderBass(sr: number, midi: number) {
  const f = mtof(midi);
  const len = 2;
  return offline(sr, len, (oc) => {
    const lp = oc.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 620;
    lp.Q.value = 0.8;
    const out = oc.createGain();
    out.gain.setValueAtTime(0, 0);
    out.gain.linearRampToValueAtTime(0.5, 0.008);
    out.gain.setTargetAtTime(0, 0.05, 0.55);
    lp.connect(out).connect(oc.destination);
    const a = oc.createOscillator();
    a.frequency.value = f;
    const b = oc.createOscillator();
    b.type = "triangle";
    b.frequency.value = f * 2;
    const bg = oc.createGain();
    bg.gain.value = 0.22;
    a.connect(lp);
    b.connect(bg).connect(lp);
    a.start(0);
    b.start(0);
    a.stop(len);
    b.stop(len);
  });
}

/* ─── Plucked strings (Karplus–Strong) ─────────────────────────────────── */

export type PluckOpts = { seconds: number; damp: number; bright: number; snap: number };

/**
 * A plucked string. Returns the buffer and the playback rate that puts it
 * exactly in tune (the loop length is a whole number of samples).
 */
export function renderPluck(ctx: BaseAudioContext, midi: number, o: PluckOpts) {
  const sr = ctx.sampleRate;
  const f = mtof(midi);
  const N = Math.max(2, Math.round(sr / f - 0.5));
  const actual = sr / (N + 0.5);
  const len = Math.ceil(sr * o.seconds);
  const buf = ctx.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);
  const line = new Float32Array(N);
  let prev = 0;
  for (let i = 0; i < N; i++) {
    const x = Math.random() * 2 - 1;
    prev = o.bright * x + (1 - o.bright) * prev;
    line[i] = prev;
  }
  let idx = 0;
  const fadeFrom = len - Math.floor(sr * 0.08);
  for (let i = 0; i < len; i++) {
    const a = line[idx];
    const b = line[(idx + 1) % N];
    line[idx] = o.damp * 0.5 * (a + b);
    let y = a;
    // the plectrum's click, and a gentle saturation for a buzzy edge
    if (i < sr * 0.012) y += o.snap * (Math.random() * 2 - 1) * (1 - i / (sr * 0.012));
    y = Math.tanh(1.4 * y) * 0.62;
    if (i > fadeFrom) y *= (len - i) / (len - fadeFrom);
    out[i] = y;
    idx = (idx + 1) % N;
  }
  return { buffer: buf, rate: f / actual };
}

/* ─── Drums ────────────────────────────────────────────────────────────── */

/** O-daiko: a big barrel drum. A falling boom, a membrane overtone, the strike. */
export function renderTaiko(sr: number) {
  return offline(sr, 1.6, (oc) => {
    const out = oc.createGain();
    out.gain.value = 0.68;
    out.connect(oc.destination);
    sweep(oc, out, 118, 56, 0.28, 1, 0.3);
    sweep(oc, out, 186, 102, 0.18, 0.32, 0.11);
    burst(oc, out, 0, "lowpass", 420, 0.7, 0.55, 0.025, 0.2);
    burst(oc, out, 0, "bandpass", 110, 0.9, 0.5, 0.22, 1.4);
  });
}

/** Ka: the stick on the taiko's rim. */
export function renderRim(sr: number) {
  return offline(sr, 0.3, (oc) => {
    burst(oc, oc.destination, 0, "bandpass", 2300, 3.5, 0.7, 0.012, 0.1);
    sweep(oc, oc.destination, 1250, 1100, 0.03, 0.25, 0.012, "triangle", 0.2);
  });
}

/** Shime-daiko: the small, tight, high drum that keeps time. */
export function renderShime(sr: number) {
  return offline(sr, 0.4, (oc) => {
    sweep(oc, oc.destination, 420, 330, 0.06, 0.55, 0.045, "sine", 0.35);
    burst(oc, oc.destination, 0, "bandpass", 1900, 1.6, 0.35, 0.02, 0.12);
  });
}

export function renderKick(sr: number) {
  return offline(sr, 0.7, (oc) => {
    sweep(oc, oc.destination, 130, 44, 0.11, 0.95, 0.17);
    burst(oc, oc.destination, 0, "highpass", 3000, 0.7, 0.12, 0.004, 0.03);
  });
}

export function renderSnare(sr: number) {
  return offline(sr, 0.45, (oc) => {
    const lp = oc.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 5200;
    lp.connect(oc.destination);
    burst(oc, lp, 0, "bandpass", 1700, 0.75, 0.6, 0.07, 0.4);
    sweep(oc, lp, 200, 175, 0.05, 0.35, 0.05, "triangle", 0.3);
  });
}

export function renderHat(sr: number, open = false) {
  return offline(sr, open ? 0.6 : 0.14, (oc) => {
    burst(oc, oc.destination, 0, "highpass", 7200, 0.7, 0.5, open ? 0.11 : 0.016, open ? 0.55 : 0.12);
  });
}

/** Dust on a record: a quiet hiss with sparse crackles. Loops seamlessly enough. */
export function renderVinyl(ctx: BaseAudioContext, seconds = 7) {
  const sr = ctx.sampleRate;
  const b = ctx.createBuffer(1, Math.ceil(sr * seconds), sr);
  const d = b.getChannelData(0);
  let lp = 0;
  let pop = 0;
  for (let i = 0; i < d.length; i++) {
    lp = lp * 0.9 + (Math.random() * 2 - 1) * 0.1;
    if (Math.random() < 6 / sr) pop = (Math.random() < 0.12 ? 0.3 : 0.1) * (Math.random() < 0.5 ? -1 : 1);
    d[i] = lp * 0.012 + pop;
    pop *= 0.45;
  }
  return b;
}

/* ─── Players ──────────────────────────────────────────────────────────── */

export type Hit = { gain?: number; pan?: number; wet?: number; rate?: number; detune?: AudioNode | null; dest?: AudioNode };

/** Play a rendered buffer at time t. */
export function play(o: Out, buf: AudioBuffer, t: number, h: Hit = {}) {
  const { ctx } = o;
  const s = ctx.createBufferSource();
  s.buffer = buf;
  if (h.rate) s.playbackRate.value = h.rate;
  if (h.detune) h.detune.connect(s.detune);
  const g = ctx.createGain();
  g.gain.value = h.gain ?? 1;
  const p = ctx.createStereoPanner();
  p.pan.value = h.pan ?? 0;
  s.connect(g).connect(p);
  p.connect(h.dest ?? o.dry);
  if (h.wet) {
    const w = ctx.createGain();
    w.gain.value = h.wet;
    p.connect(w).connect(o.wet);
  }
  s.start(t);
  s.onended = () => {
    if (h.detune) h.detune.disconnect(s.detune);
    p.disconnect();
  };
  return s;
}

/**
 * A bamboo flute (shinobue-like), played live: breath noise, a scooped
 * attack from just below the note, and vibrato that blooms on long notes.
 */
export function flute(o: Out, t: number, midi: number, dur: number, vel = 0.8, pan = 0.18) {
  const { ctx } = o;
  const f = mtof(midi);
  const end = t + dur;
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(0.16 * vel, t + 0.06);
  amp.gain.linearRampToValueAtTime(0.13 * vel, t + Math.min(dur, 0.35));
  if (dur > 0.6) amp.gain.linearRampToValueAtTime(0.15 * vel, end - 0.08);
  amp.gain.setTargetAtTime(0, end - 0.04, 0.05);
  const p = ctx.createStereoPanner();
  p.pan.value = pan;
  amp.connect(p).connect(o.dry);
  const w = ctx.createGain();
  w.gain.value = 0.45;
  p.connect(w).connect(o.wet);

  const tones: OscillatorNode[] = [];
  [1, 2, 3].forEach((h, i) => {
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(f * h * 0.93, t);
    osc.frequency.setTargetAtTime(f * h, t, 0.03);
    const g = ctx.createGain();
    g.gain.value = [1, 0.22, 0.06][i];
    osc.connect(g).connect(amp);
    tones.push(osc);
  });
  if (dur > 0.45) {
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5.4;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(0, t);
    depth.gain.linearRampToValueAtTime(0, t + 0.25);
    depth.gain.linearRampToValueAtTime(f * 0.009, t + Math.min(dur, 0.8));
    lfo.connect(depth);
    tones.forEach((osc, i) => {
      if (i === 0) depth.connect(osc.frequency);
    });
    lfo.start(t);
    lfo.stop(end + 0.3);
  }
  // breath
  const n = ctx.createBufferSource();
  n.buffer = o.noise;
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = Math.min(6000, f * 2.2);
  bp.Q.value = 1.2;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0, t);
  ng.gain.linearRampToValueAtTime(0.05 * vel, t + 0.02);
  ng.gain.linearRampToValueAtTime(0.012 * vel, t + 0.12);
  ng.gain.setTargetAtTime(0, end - 0.04, 0.05);
  n.connect(bp).connect(ng).connect(amp);
  n.start(t, Math.random() * 1.5);
  n.stop(end + 0.3);
  tones.forEach((osc) => {
    osc.start(t);
    osc.stop(end + 0.3);
  });
  tones[0].onended = () => p.disconnect();
}

/** A bowed string section: detuned saws through a soft filter, slow in, slow out. */
export function pad(o: Out, t: number, notes: number[], dur: number, vol = 0.05, cutoff = 1200) {
  const { ctx } = o;
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(cutoff * 0.6, t);
  lp.frequency.linearRampToValueAtTime(cutoff, t + dur * 0.6);
  lp.Q.value = 0.6;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + Math.min(0.9, dur * 0.4));
  g.gain.setValueAtTime(vol, t + dur - 0.1);
  g.gain.linearRampToValueAtTime(0, t + dur + 0.9);
  lp.connect(g);
  g.connect(o.dry);
  const w = ctx.createGain();
  w.gain.value = 0.6;
  g.connect(w).connect(o.wet);
  let last: OscillatorNode | null = null;
  notes.forEach((m, i) => {
    [-7, 7].forEach((cents) => {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = mtof(m);
      osc.detune.value = cents + (i % 2 ? 2 : -2);
      osc.connect(lp);
      osc.start(t);
      osc.stop(t + dur + 1);
      last = osc;
    });
  });
  if (last) (last as OscillatorNode).onended = () => g.disconnect();
}

/** A long reverb tail made from decaying stereo noise. */
export function impulse(ctx: BaseAudioContext, seconds = 3, decay = 2.4) {
  const sr = ctx.sampleRate;
  const len = Math.ceil(sr * seconds);
  const b = ctx.createBuffer(2, len, sr);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const x = i / len;
      lp = lp * 0.6 + (Math.random() * 2 - 1) * 0.4; // darker tail
      d[i] = lp * Math.pow(1 - x, decay) * (i < sr * 0.012 ? i / (sr * 0.012) : 1);
    }
  }
  return b;
}
