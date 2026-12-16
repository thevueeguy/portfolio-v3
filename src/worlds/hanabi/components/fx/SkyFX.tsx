"use client";

import { useEffect, useRef } from "react";
import { theme } from "@/worlds/hanabi/lib/theme";
import { fx } from "@/worlds/hanabi/lib/fx";
import { sfx } from "@/worlds/hanabi/lib/sound";
import { prefersReducedMotion } from "@/worlds/hanabi/lib/motion";

/**
 * The sky behind the page.
 *   Yoru 夜: a summer fireworks festival (hanabi taikai). Rockets climb and
 *            burst as peonies, chrysanthemums, rings and golden willows.
 *            Click anywhere that isn't a control to launch one yourself.
 *   Hiru 昼: a few sakura petals on the wind.
 * Both: katana slashes and treasure sparkles, requested through `fx`.
 *
 * It sits under the content (z-index -1) and draws with additive light at
 * night, so bursts glow and their trails fade like real smoke-less sparks.
 */

type Spark = {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
  size: number;
  drag: number;
  grav: number;
  crackle: boolean;
};
type Rocket = { x: number; y: number; px: number; py: number; vx: number; vy: number; ty: number; kind: Kind; colors: string[]; loud: number };
type Petal = { x: number; y: number; vx: number; vy: number; r: number; vr: number; s: number; ph: number; c: string };
type Slash = { x: number; y: number; a: number; len: number; t: number };
type Kind = "peony" | "chrysanthemum" | "ring" | "willow" | "heart";

const NIGHT = ["#ff2e4d", "#ff8a1f", "#ffc857", "#ff7ab6", "#58c4f0", "#b388ff", "#fff4e0"];
const KINDS: Kind[] = ["peony", "peony", "chrysanthemum", "chrysanthemum", "ring", "willow"];
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: readonly T[]) => a[(Math.random() * a.length) | 0];

export default function SkyFX() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduced = prefersReducedMotion();
    const small = window.matchMedia("(max-width: 767px)").matches;
    let w = 0,
      h = 0,
      dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const slashes: Slash[] = [];
    const MAX_SPARKS = small ? 700 : 1600;
    const G = 140; // px/s² for sparks

    const petals: Petal[] = Array.from({ length: small ? 9 : 18 }, () => newPetal(true));
    function newPetal(anywhere = false): Petal {
      return {
        x: anywhere ? rand(0, w) : rand(w * 0.2, w * 1.2),
        y: anywhere ? rand(0, h) : rand(-60, -10),
        vx: rand(-38, -14),
        vy: rand(18, 42),
        r: rand(0, Math.PI * 2),
        vr: rand(-1.6, 1.6),
        s: rand(5, 10),
        ph: rand(0, 6),
        c: Math.random() < 0.82 ? "#f7a1b5" : "#c8102e",
      };
    }

    function launch(x = rand(w * 0.12, w * 0.88), ty = rand(h * 0.1, h * 0.42), kind?: Kind, loud = 1) {
      const dist = h + 20 - ty;
      const vy = -Math.sqrt(2 * 260 * dist);
      const colors = Math.random() < 0.45 ? [pick(NIGHT), pick(NIGHT)] : [pick(NIGHT)];
      rockets.push({ x, y: h + 10, px: x, py: h + 10, vx: rand(-14, 14), vy, ty, kind: kind ?? pick(KINDS), colors, loud });
      sfx.whistle(0.6 * loud);
    }

    function burst(x: number, y: number, kind: Kind, colors: string[], scale = 1) {
      const room = MAX_SPARKS - sparks.length;
      if (room <= 0) return;
      const add = (s: Partial<Spark> & { vx: number; vy: number }) => {
        if (sparks.length >= MAX_SPARKS) return;
        sparks.push({ x, y, px: x, py: y, life: 0, max: 1.6, color: colors[0], size: 2, drag: 1.6, grav: G, crackle: false, ...s });
      };
      const S = rand(150, 230) * scale * (small ? 0.8 : 1);
      if (kind === "ring") {
        const n = 46;
        const tilt = rand(0.35, 0.9);
        const rot = rand(0, Math.PI);
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          const ex = Math.cos(a) * S,
            ey = Math.sin(a) * S * tilt;
          add({ vx: ex * Math.cos(rot) - ey * Math.sin(rot), vy: ex * Math.sin(rot) + ey * Math.cos(rot), color: colors[i % colors.length], max: 1.5, size: 2.2 });
        }
      } else if (kind === "heart") {
        const n = 60;
        for (let i = 0; i < n; i++) {
          const t = (i / n) * Math.PI * 2;
          const hx = 16 * Math.sin(t) ** 3;
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          add({ vx: hx * S * 0.065, vy: hy * S * 0.065, color: "#ff2e4d", max: 1.7, size: 2.3, grav: G * 0.6 });
        }
      } else {
        const willow = kind === "willow";
        const n = Math.min(room, willow ? 70 : kind === "chrysanthemum" ? 110 : 90);
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const u = Math.random() * 2 - 1;
          const sp = S * Math.sqrt(1 - u * u) * rand(0.92, 1.05);
          add({
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            color: willow ? (Math.random() < 0.7 ? "#ffc857" : "#ff8a1f") : colors[i % colors.length],
            max: willow ? rand(2.4, 3.2) : rand(1.2, 1.8),
            size: willow ? 1.6 : kind === "chrysanthemum" ? 1.7 : 2.3,
            drag: willow ? 2.4 : 1.6,
            grav: willow ? G * 0.75 : G,
            crackle: kind === "chrysanthemum" && Math.random() < 0.35,
          });
        }
      }
      // a white flash at the core
      add({ vx: 0, vy: 0, color: "#ffffff", max: 0.18, size: 14, grav: 0 });
    }

    /** A small sparkle, for treasures found and day-time effects. */
    function sparkle(x: number, y: number, colors: string[], n = 26) {
      for (let i = 0; i < n && sparks.length < MAX_SPARKS; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = rand(60, 220);
        sparks.push({ x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, life: 0, max: rand(0.6, 1.1), color: pick(colors), size: rand(1.6, 2.8), drag: 3, grav: 220, crackle: false });
      }
    }

    const offFx = fx.on((e) => {
      if (e.type === "hanabi") {
        if (e.finale) {
          const n = small ? 9 : 16;
          for (let i = 0; i < n; i++)
            setTimeout(() => launch(rand(w * 0.1, w * 0.9), rand(h * 0.08, h * 0.4), i === n - 1 ? "heart" : undefined, 0.8), i * 220);
        } else if (e.x !== undefined && e.y !== undefined) {
          sparkle(e.x, e.y, theme.get() === "dark" ? NIGHT : ["#c8102e", "#ff6b00", "#d9a441", "#15100e"], e.count ?? 26);
        } else {
          for (let i = 0; i < (e.count ?? 3); i++) setTimeout(() => launch(), i * 260);
        }
      } else if (e.type === "slash") {
        slashes.push({ x: e.x, y: e.y, a: rand(-0.55, -0.2) + (Math.random() < 0.5 ? 0 : Math.PI), len: small ? 220 : 340, t: 0 });
        sparkle(e.x, e.y, theme.get() === "dark" ? ["#fff4e0", "#ff8a1f"] : ["#c8102e", "#15100e"], 14);
      }
    });

    // Click the night sky to launch a rocket at that spot.
    const onClick = (e: MouseEvent) => {
      if (theme.get() !== "dark" || reduced) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("a,button,input,textarea,select,label,[role=button],[data-no-hanabi]")) return;
      if (window.getSelection()?.toString()) return;
      launch(e.clientX, Math.max(h * 0.06, e.clientY), undefined, 1);
    };
    document.addEventListener("click", onClick);

    let raf = 0;
    let last = performance.now();
    let nextAuto = 0.6;
    let wasNight = theme.get() === "dark";

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const night = theme.get() === "dark";
      if (night !== wasNight) {
        ctx.clearRect(0, 0, w, h);
        sparks.length = 0;
        rockets.length = 0;
        wasNight = night;
      }

      if (night) {
        // fade the last frame: trails
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0,0,0,0.2)";
        ctx.fillRect(0, 0, w, h);
        nextAuto -= dt;
        if (nextAuto <= 0 && !document.hidden) {
          launch(undefined, undefined, undefined, 0.35);
          if (Math.random() < 0.25) setTimeout(() => launch(undefined, undefined, undefined, 0.3), 180);
          nextAuto = small ? rand(1.8, 3.6) : rand(1.1, 2.6);
        }
      } else {
        ctx.clearRect(0, 0, w, h);
      }

      ctx.globalCompositeOperation = night ? "lighter" : "source-over";

      // rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.px = r.x;
        r.py = r.y;
        r.vy += 260 * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        ctx.strokeStyle = "rgba(255,220,170,0.9)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r.px, r.py + 6);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        if (r.vy >= -30 || r.y <= r.ty) {
          rockets.splice(i, 1);
          burst(r.x, r.y, r.kind, r.colors);
          sfx.boom(0.55 * r.loud);
        }
      }

      // sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += dt;
        if (s.life >= s.max) {
          sparks.splice(i, 1);
          continue;
        }
        s.px = s.x;
        s.py = s.y;
        const k = Math.exp(-s.drag * dt);
        s.vx *= k;
        s.vy = s.vy * k + s.grav * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        let a = 1 - s.life / s.max;
        if (s.crackle && a < 0.45) a *= Math.random() < 0.5 ? 1.4 : 0.1;
        if (!night) a *= 0.9;
        ctx.globalAlpha = Math.max(0, Math.min(1, a));
        if (s.size > 8) {
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 3);
          g.addColorStop(0, s.color);
          g.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = g;
          ctx.fillRect(s.x - s.size * 3, s.y - s.size * 3, s.size * 6, s.size * 6);
        } else {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.size;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(s.px, s.py);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      // petals, by day
      if (!night) {
        for (const p of petals) {
          p.ph += dt;
          p.x += (p.vx + Math.sin(p.ph * 1.3) * 14) * dt;
          p.y += p.vy * dt;
          p.r += p.vr * dt;
          if (p.y > h + 20 || p.x < -30) Object.assign(p, newPetal());
          const flip = Math.abs(Math.cos(p.ph * 1.7));
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.r);
          ctx.scale(1, 0.35 + 0.65 * flip);
          ctx.fillStyle = p.c;
          ctx.globalAlpha = 0.75;
          ctx.beginPath();
          ctx.moveTo(0, -p.s);
          ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.7, p.s * 0.7, p.s * 0.6, 0, p.s);
          ctx.bezierCurveTo(-p.s * 0.7, p.s * 0.6, -p.s * 0.9, -p.s * 0.7, 0, -p.s);
          ctx.fill();
          ctx.restore();
        }
        ctx.globalAlpha = 1;
      }

      // slashes
      for (let i = slashes.length - 1; i >= 0; i--) {
        const s = slashes[i];
        s.t += dt;
        const T = 0.42;
        if (s.t > T) {
          slashes.splice(i, 1);
          continue;
        }
        const grow = Math.min(1, s.t / 0.08);
        const fade = 1 - Math.max(0, (s.t - 0.1) / (T - 0.1));
        const dx = Math.cos(s.a) * s.len * 0.5,
          dy = Math.sin(s.a) * s.len * 0.5;
        const x0 = s.x - dx,
          y0 = s.y - dy;
        const x1 = s.x - dx + dx * 2 * grow,
          y1 = s.y - dy + dy * 2 * grow;
        ctx.lineCap = "round";
        ctx.globalAlpha = fade;
        ctx.strokeStyle = night ? "rgba(255,138,31,0.55)" : "rgba(200,16,46,0.85)";
        ctx.lineWidth = 9 * fade + 2;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
        ctx.strokeStyle = night ? "#fff8ec" : "#15100e";
        ctx.lineWidth = 2.5 * fade + 0.5;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      raf = requestAnimationFrame(frame);
    };

    if (!reduced) raf = requestAnimationFrame(frame);
    const vis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", vis);

    return () => {
      cancelAnimationFrame(raf);
      offFx();
      window.removeEventListener("resize", resize);
      document.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-screen w-screen" />;
}
