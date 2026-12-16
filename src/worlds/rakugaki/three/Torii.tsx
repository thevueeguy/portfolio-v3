"use client";

import * as THREE from "three";
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Cam, Lights, applyBuild, boxGeo, damp, useBuildMaterials, type BuildMaterials } from "./primitives";
import { localPointer, pointer } from "@/worlds/rakugaki/lib/pointer";
import { enterProgress, smoothstep } from "@/worlds/rakugaki/lib/scroll";
import { prefersReducedMotion } from "@/worlds/rakugaki/lib/motion";
import { paint } from "./palette";
import { Ink, inkMaterial } from "./ink";

/**
 * Contact: a gate to whatever we make next.
 * The same layer slabs that build every object on the page assemble into a
 * torii, pillars first, in front of a setting sun. Sakura petals drift across;
 * your pointer is the wind, so they swirl away from wherever you move.
 */

type Part = { size: [number, number, number]; pos: [number, number, number]; rz?: number; mat: "gate" | "beam" | "step" };

function gateParts(): Part[] {
  const parts: Part[] = [
    { size: [3.5, 0.1, 1.1], pos: [0, -1.62, 0], mat: "step" },
    { size: [0.38, 0.22, 0.38], pos: [-1.1, -1.46, 0], mat: "beam" },
    { size: [0.38, 0.22, 0.38], pos: [1.1, -1.46, 0], mat: "beam" },
    { size: [0.26, 2.95, 0.26], pos: [-1.1, -0.05, 0], mat: "gate" },
    { size: [0.26, 2.95, 0.26], pos: [1.1, -0.05, 0], mat: "gate" },
    { size: [3.0, 0.17, 0.17], pos: [0, 0.92, 0], mat: "gate" },
    { size: [0.2, 0.36, 0.14], pos: [0, 1.17, 0], mat: "beam" },
    { size: [3.35, 0.2, 0.24], pos: [0, 1.43, 0], mat: "gate" },
  ];
  // Kasagi: the top beam, curving up at both ends, in seven segments
  const n = 7;
  const w = 4.0;
  const seg = w / n;
  for (let k = 0; k < n; k++) {
    const x = -w / 2 + (k + 0.5) * seg;
    const y = (u: number) => 1.64 + 0.16 * Math.pow(Math.abs(u) / (w / 2), 2.2);
    const slope = (y(x + 0.01) - y(x - 0.01)) / 0.02;
    parts.push({ size: [seg + 0.03, 0.2, 0.34], pos: [x, y(x), 0], rz: Math.atan(slope), mat: "beam" });
  }
  return parts;
}

const PETALS = 90;

function petalGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.09, 0.03, 0.1, 0.13, 0.03, 0.17);
  s.lineTo(0, 0.145);
  s.lineTo(-0.03, 0.17);
  s.bezierCurveTo(-0.1, 0.13, -0.09, 0.03, 0, 0);
  const g = new THREE.ShapeGeometry(s, 6);
  g.translate(0, -0.08, 0);
  return g;
}

function rand(i: number, k: number) {
  const s = Math.sin((i + 1) * 12.9898 * k + 4.1) * 43758.5453;
  return s - Math.floor(s);
}

export default function Torii({ track, pointerEl }: { track: RefObject<HTMLElement | null>; pointerEl: RefObject<HTMLElement | null> }) {
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const gate = useBuildMaterials("signal");
  const beam = useBuildMaterials("beam");
  const step = useBuildMaterials("card");
  const mats: Record<Part["mat"], BuildMaterials> = { gate, beam, step };
  const parts = useMemo(() => gateParts(), []);
  const pieces = useMemo(
    () =>
      parts.map((p, i) => ({
        ...p,
        from: new THREE.Vector3((rand(i, 1) - 0.5) * 7, (rand(i, 2) - 0.5) * 5 + 1, (rand(i, 3) - 0.5) * 4 - 1),
        fromRot: new THREE.Euler(rand(i, 4) * 5, rand(i, 5) * 5, rand(i, 6) * 5),
        g: null as THREE.Group | null,
      })),
    [parts],
  );

  const gateGroup = useRef<THREE.Group>(null);
  const sun = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  // Light sources aren't tone-mapped: the sun should read as light, not paint.
  const sunMat = useMemo(() => paint(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), "sun"), []);
  // A soft wash around the sun, like watercolour bleeding into paper.
  const haloMat = useMemo(
    () =>
      paint(
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, toneMapped: false, map: glowTexture() }),
        "sun",
        { plain: true },
      ),
    [],
  );

  // Inked sun rays: short strokes radiating out, drawn with the same fineliner
  const rays = useRef<THREE.Group>(null);
  const rayMat = useMemo(() => inkMaterial("signal", 2), []);
  const rayGeo = useMemo(() => {
    const n = 18;
    const pts: number[] = [];
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + 0.08;
      const r0 = 1.62 + (k % 2) * 0.12;
      const r1 = r0 + (k % 2 ? 0.32 : 0.52);
      pts.push(Math.cos(a) * r0, Math.sin(a) * r0, 0, Math.cos(a) * r1, Math.sin(a) * r1, 0);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  // Petals
  const petals = useRef<THREE.InstancedMesh>(null);
  const petalGeo = useMemo(() => petalGeometry(), []);
  const petalMat = useMemo(() => paint(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }), "petal"), []);
  const P = useMemo(
    () =>
      Array.from({ length: PETALS }, (_, i) => ({
        p: new THREE.Vector3((rand(i, 7) - 0.5) * 8, (rand(i, 8) - 0.5) * 5.5, (rand(i, 9) - 0.5) * 3),
        v: new THREE.Vector3(),
        r: new THREE.Euler(rand(i, 10) * 6, rand(i, 11) * 6, rand(i, 12) * 6),
        spin: new THREE.Vector3(rand(i, 13) - 0.5, rand(i, 14) - 0.5, rand(i, 15) - 0.5).multiplyScalar(3),
        s: 0.7 + rand(i, 16) * 0.6,
        phase: rand(i, 17) * Math.PI * 2,
      })),
    [],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const qa = useMemo(() => new THREE.Quaternion(), []);
  const qb = useMemo(() => new THREE.Quaternion(), []);
  const eul = useMemo(() => new THREE.Euler(), []);
  const wind = useMemo(() => new THREE.Vector2(), []);
  const st = useRef({ rx: 0, ry: 0, t: 0 });

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 1 / 30);
    const s = st.current;
    s.t += dt;
    const e = reduced ? 1 : enterProgress(track.current, 1, 0.15);
    const b = smoothstep(0.45, 0.95, e);
    // The gate stays solid in both themes: it's the destination, not a sketch.
    for (const m of [gate, beam, step]) {
      applyBuild(m, b);
      m.fill.opacity = 0.03 + b * (m === step ? 0.55 : 0.97);
      m.fill.depthWrite = b > 0.6;
    }

    // Assemble: base first, the curved top beam last
    pieces.forEach((p, i) => {
      if (!p.g) return;
      const start = (i / pieces.length) * 0.4;
      const t = smoothstep(start, start + 0.45, e);
      p.g.position.set(
        THREE.MathUtils.lerp(p.from.x, p.pos[0], t),
        THREE.MathUtils.lerp(p.from.y, p.pos[1], t),
        THREE.MathUtils.lerp(p.from.z, p.pos[2], t),
      );
      qa.setFromEuler(p.fromRot);
      qb.setFromEuler(eul.set(0, 0, p.rz ?? 0));
      q.slerpQuaternions(qa, qb, t);
      p.g.quaternion.copy(q);
    });

    const lp = localPointer(pointerEl.current);
    s.ry = damp(s.ry, lp.inside ? lp.x * 0.32 : 0, 3, dt);
    s.rx = damp(s.rx, lp.inside ? -lp.y * 0.1 : 0, 3, dt);
    if (gateGroup.current) gateGroup.current.rotation.set(s.rx, s.ry, 0);

    // Sun rises behind the gate as it assembles
    const sunUp = smoothstep(0.3, 0.9, e);
    if (sun.current) sun.current.position.y = THREE.MathUtils.lerp(-1.4, 0.55, sunUp);
    if (halo.current) {
      halo.current.position.y = sun.current?.position.y ?? 0;
      halo.current.scale.setScalar(1 + Math.sin(s.t * 1.2) * (reduced ? 0 : 0.03));
    }
    sunMat.opacity = 0.95 * sunUp;
    haloMat.opacity = 0.55 * sunUp;
    rayMat.opacity = smoothstep(0.55, 1, sunUp);
    if (rays.current) {
      rays.current.position.y = sun.current?.position.y ?? 0;
      rays.current.rotation.z = reduced ? 0 : s.t * 0.05;
    }

    // Petals: a soft diagonal breeze, and the pointer as a gust
    petalMat.opacity = 0.92 * smoothstep(0.2, 0.7, e);
    const cam = state.camera as THREE.PerspectiveCamera;
    const dist = cam.position.length();
    const halfH = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * dist;
    const halfW = halfH * cam.aspect;
    wind.set(lp.x * halfW, lp.y * halfH + 0.3);
    const gust = lp.inside ? 1 + Math.min(pointer.speed / 900, 2.5) : 0;
    const mesh = petals.current;
    if (!mesh) return;
    P.forEach((pt, i) => {
      if (!reduced) {
        const sway = Math.sin(s.t * 1.3 + pt.phase);
        // breeze toward bottom-left, with a gentle sway
        pt.v.x += (-0.45 + sway * 0.25 - pt.v.x) * dt * 0.9;
        pt.v.y += (-0.32 + Math.cos(s.t * 0.9 + pt.phase) * 0.12 - pt.v.y) * dt * 0.9;
        pt.v.z += (-pt.v.z) * dt * 0.9;
        if (gust > 0) {
          const dx = pt.p.x - wind.x;
          const dy = pt.p.y - wind.y;
          const r = Math.hypot(dx, dy) + 1e-4;
          const R = 1.7;
          if (r < R) {
            const f = (1 - r / R) ** 2 * 7 * gust;
            pt.v.x += ((dx / r) * f - (dy / r) * f * 0.7) * dt;
            pt.v.y += ((dy / r) * f + (dx / r) * f * 0.7) * dt;
          }
        }
        pt.p.addScaledVector(pt.v, dt);
        pt.r.x += pt.spin.x * dt;
        pt.r.y += pt.spin.y * dt;
        pt.r.z += pt.spin.z * dt;
        // wrap around the frame
        if (pt.p.y < -3) {
          pt.p.y = 3.2;
          pt.p.x = (rand(i, s.t) - 0.2) * 9;
        }
        if (pt.p.x < -halfW - 1.2) pt.p.x = halfW + 1;
        if (pt.p.x > halfW + 1.4) pt.p.x = -halfW - 1;
        if (pt.p.y > 3.6) pt.p.y = -2.8;
      }
      dummy.position.copy(pt.p);
      dummy.rotation.copy(pt.r);
      dummy.scale.setScalar(pt.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <Cam position={[0, 0.55, 8]} target={[0, 0.25, 0]} fov={34} fit={1.15} />
      <Lights />
      <mesh ref={halo} material={haloMat} position={[0, 0.55, -2.61]}>
        <planeGeometry args={[5.6, 5.6]} />
      </mesh>
      <mesh ref={sun} material={sunMat} position={[0, 0.55, -2.6]}>
        <circleGeometry args={[1.38, 64]} />
      </mesh>
      <group ref={rays} position={[0, 0.55, -2.59]}>
        <Ink geometry={rayGeo} material={rayMat} />
      </group>
      <group ref={gateGroup}>
        {pieces.map((p, i) => {
          const { geo, edges } = boxGeo(...p.size);
          const m = mats[p.mat];
          return (
            <group key={i} ref={(g) => { p.g = g; }}>
              <mesh geometry={geo} material={m.fill} />
              <Ink geometry={edges} material={m.edge} />
            </group>
          );
        })}
      </group>
      <instancedMesh ref={petals} args={[petalGeo, petalMat, PETALS]} frustumCulled={false} />
    </>
  );
}

/** Radial falloff used for the sun's glow (white, tinted by the material colour). */
function glowTexture() {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  r.addColorStop(0, "rgba(255,255,255,0.9)");
  r.addColorStop(0.45, "rgba(255,255,255,0.45)");
  r.addColorStop(0.7, "rgba(255,255,255,0.12)");
  r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
