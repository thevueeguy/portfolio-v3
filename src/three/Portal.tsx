"use client";

import * as THREE from "three";
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Cam, Lights, applyBuild, boxGeo, lerp, useBuildMaterials } from "./primitives";
import { localPointer } from "@/lib/pointer";
import { enterProgress, smoothstep } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/motion";
import { paint } from "./palette";

/**
 * Contact: the same slabs, assembled into a door.
 * Scrolling in gathers the scattered layers into a ring. The ring turns to face
 * your pointer, and the closer you get to its centre, the more the door "opens"
 * (the inner ring spins up and the signal core grows).
 */
const OUTER = 14;
const INNER = 9;

type Piece = { home: THREE.Vector3; homeRot: number; from: THREE.Vector3; fromRot: THREE.Euler; g: THREE.Group | null };

function makeRing(n: number, r: number, seed: number): Piece[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const rr = (k: number) => {
      const s = Math.sin((i + 1) * 12.9898 * k + seed) * 43758.5453;
      return s - Math.floor(s);
    };
    return {
      home: new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0),
      homeRot: a + Math.PI / 2,
      from: new THREE.Vector3((rr(1) - 0.5) * 9, (rr(2) - 0.5) * 6, (rr(3) - 0.5) * 4 - 1),
      fromRot: new THREE.Euler(rr(4) * 6, rr(5) * 6, rr(6) * 6),
      g: null,
    };
  });
}

export default function Portal({ track, pointerEl }: { track: RefObject<HTMLElement | null>; pointerEl: RefObject<HTMLElement | null> }) {
  const m = useBuildMaterials("card");
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const outer = useMemo(() => makeRing(OUTER, 1.75, 1), []);
  const inner = useMemo(() => makeRing(INNER, 1.05, 7), []);
  const group = useRef<THREE.Group>(null);
  const innerGroup = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const coreMat = useMemo(() => paint(new THREE.MeshStandardMaterial({ roughness: 0.4, emissive: "#ffffff", emissiveIntensity: 0.25 }), "signal", { emissive: true }), []);
  const st = useRef({ rx: 0, ry: 0, open: 0, spin: 0 });
  const outerGeo = boxGeo(0.74, 0.26, 0.22);
  const innerGeo = boxGeo(0.62, 0.18, 0.16);
  const q = useMemo(() => new THREE.Quaternion(), []);
  const qa = useMemo(() => new THREE.Quaternion(), []);
  const qb = useMemo(() => new THREE.Quaternion(), []);
  const eul = useMemo(() => new THREE.Euler(), []);

  useFrame((state, dt) => {
    const s = st.current;
    const e = reduced ? 1 : enterProgress(track.current, 1, 0.2);
    applyBuild(m, smoothstep(0.35, 0.95, e));

    const lp = localPointer(pointerEl.current);
    const near = lp.inside ? Math.max(0, 1 - Math.hypot(lp.x, lp.y) / 0.6) : 0;
    s.open = THREE.MathUtils.damp(s.open, near, 5, dt);
    s.ry = THREE.MathUtils.damp(s.ry, lp.inside ? lp.x * 0.55 : 0, 4, dt);
    s.rx = THREE.MathUtils.damp(s.rx, lp.inside ? -lp.y * 0.4 : 0, 4, dt);
    if (group.current) group.current.rotation.set(s.rx, s.ry, 0);

    s.spin += dt * (reduced ? 0 : 0.15 + s.open * 2.2);
    if (innerGroup.current) innerGroup.current.rotation.z = -s.spin;

    const place = (pieces: Piece[], offset: number) =>
      pieces.forEach((p, i) => {
        if (!p.g) return;
        const start = offset + (i / pieces.length) * 0.35;
        const t = smoothstep(start, start + 0.45, e);
        p.g.position.lerpVectors(p.from, p.home, t);
        qa.setFromEuler(p.fromRot);
        qb.setFromEuler(eul.set(0, 0, p.homeRot));
        q.slerpQuaternions(qa, qb, t);
        p.g.quaternion.copy(q);
      });
    place(outer, 0);
    place(inner, 0.2);

    if (core.current) {
      const sc = lerp(0.1, 0.26, s.open) * smoothstep(0.7, 1, e);
      core.current.scale.setScalar(Math.max(sc, 0.0001));
    }
  });

  return (
    <>
      <Cam position={[0, 0, 7.2]} fov={36} />
      <Lights />
      <group ref={group}>
        {outer.map((p, i) => (
          <group key={i} ref={(g) => { p.g = g; }}>
            <mesh geometry={outerGeo.geo} material={m.fill} />
            <lineSegments geometry={outerGeo.edges} material={m.edge} />
          </group>
        ))}
        <group ref={innerGroup}>
          {inner.map((p, i) => (
            <group key={i} ref={(g) => { p.g = g; }}>
              <mesh geometry={innerGeo.geo} material={m.fill} />
              <lineSegments geometry={innerGeo.edges} material={m.edge} />
            </group>
          ))}
        </group>
        <mesh ref={core} material={coreMat} position={[0, 0, -1.4]}>
          <icosahedronGeometry args={[1, 1]} />
        </mesh>
      </group>
    </>
  );
}
