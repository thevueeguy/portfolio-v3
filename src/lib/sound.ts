import { createSignal } from "./store";

/**
 * Sound, synthesised with Web Audio: no audio files to download.
 * Off by default (a page should never make noise uninvited); the 音 toggle
 * turns it on and the choice is remembered.
 *
 *   tick     hover on anything clickable: a wood-block tap
 *   slash    a button press: a blade drawn from its sheath
 *   taiko    a seal stamping in, a section arriving
 *   chime    switching to day: a glass wind bell (furin)
 *   whistle  a firework rocket climbing
 *   boom     a firework bursting, with crackle
 *   gem      a hidden treasure found
 */

const KEY = "sound";
export const soundOn = createSignal(false);

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;

export function initSound() {
  try {
    soundOn.set(localStorage.getItem(KEY) === "on");
  } catch {}
}

export function setSound(on: boolean) {
  soundOn.set(on);
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
  if (on) {
    audio();
    sfx.chime();
  }
}

function audio() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.55;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function ready() {
  if (!soundOn.get()) return null;
  return audio();
}

function env(g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function tone(c: AudioContext, freq: number, t: number, peak: number, decay: number, type: OscillatorType = "sine", to?: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + decay);
  env(g, t, peak, 0.004, decay);
  o.connect(g).connect(master!);
  o.start(t);
  o.stop(t + decay + 0.05);
}

function noise(c: AudioContext, t: number, dur: number, peak: number, filter: BiquadFilterType, f0: number, f1?: number, q = 1) {
  const s = c.createBufferSource();
  s.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = filter;
  f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = c.createGain();
  env(g, t, peak, 0.005, dur);
  s.connect(f).connect(g).connect(master!);
  s.start(t, Math.random() * 0.5);
  s.stop(t + dur + 0.05);
}

let lastTick = 0;

export const sfx = {
  tick() {
    const c = ready();
    if (!c) return;
    const t = c.currentTime;
    if (t - lastTick < 0.06) return;
    lastTick = t;
    tone(c, 1850, t, 0.05, 0.05, "triangle", 1400);
  },
  slash() {
    const c = ready();
    if (!c) return;
    const t = c.currentTime;
    noise(c, t, 0.22, 0.32, "bandpass", 7000, 1600, 2.5);
    [2637, 3951, 5274].forEach((f, i) => tone(c, f, t + 0.03, 0.035 / (i + 1), 0.6));
  },
  taiko() {
    const c = ready();
    if (!c) return;
    const t = c.currentTime;
    tone(c, 130, t, 0.7, 0.45, "sine", 52);
    noise(c, t, 0.12, 0.25, "lowpass", 600, 200);
  },
  chime() {
    const c = ready();
    if (!c) return;
    const t = c.currentTime;
    [1568, 2349.3, 3136, 4186].forEach((f, i) => tone(c, f * (1 + (Math.random() - 0.5) * 0.004), t + i * 0.012, 0.06 / (i + 1), 1.8));
  },
  whistle(vol = 1) {
    const c = ready();
    if (!c) return;
    const t = c.currentTime;
    tone(c, 700, t, 0.018 * vol, 0.9, "sine", 2300);
    noise(c, t, 0.9, 0.025 * vol, "highpass", 3000, 6000);
  },
  boom(vol = 1) {
    const c = ready();
    if (!c) return;
    const t = c.currentTime;
    noise(c, t, 1.1, 0.5 * vol, "lowpass", 900, 120);
    tone(c, 70, t, 0.4 * vol, 0.7, "sine", 38);
    for (let i = 0; i < 14; i++) noise(c, t + 0.25 + Math.random() * 0.7, 0.03, 0.08 * vol, "highpass", 3500);
  },
  gem() {
    const c = ready();
    if (!c) return;
    const t = c.currentTime;
    [1318.5, 1568, 1975.5, 2637].forEach((f, i) => tone(c, f, t + i * 0.07, 0.07, 0.5, "triangle"));
  },
};
