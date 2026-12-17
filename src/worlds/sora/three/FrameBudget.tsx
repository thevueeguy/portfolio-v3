"use client";

import * as THREE from "three";
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Cam, Lights, Slab, applyBuild, boxGeo, pointerOnPlane, useBuildMaterials } from "./primitives";
import { localPointer } from "@/worlds/sora/lib/pointer";
import { enterProgress, smoothstep } from "@/worlds/sora/lib/scroll";
import { prefersReducedMotion } from "@/worlds/sora/lib/motion";
import { P, paint } from "./palette";

/**
 * Performance: a running timeline of frames against the 16.7 ms budget line.
 * The pointer is the deploy. Frames behind it are the "before" (janky long
 * tasks over budget); frames ahead of it are the "after", all under budget.
 */
const N = 26;
const BW = 0.1;
const BG = 0.038;
const DEPTH = 0.34;
const BUDGET = 1.0;
const SPAN = N * BW + (N - 1) * BG;

const rnd = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export default function FrameBudget({ track, pointerEl }: { track: RefObject<HTMLElement | null>; pointerEl: RefObject<HTMLElement | null> }) {
  const base = useBuildMaterials("card");
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const bars = useRef<(THREE.Group | null)[]>([]);
  const heights = useRef<number[]>(Array(N).fill(0));
  const mats = useMemo(
    () =>
      Array.from({ length: N }, () => ({
        fill: paint(new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.85 }), "card"),
        edge: paint(new THREE.LineBasicMaterial({ transparent: true }), "sky"),
      })),
    [],
  );
  const budgetMat = useMemo(() => paint(new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false }), "sky"), []);
  const budgetEdge = useMemo(() => paint(new THREE.LineBasicMaterial({ transparent: true }), "sky"), []);
  const splitMat = useMemo(() => paint(new THREE.MeshStandardMaterial({ roughness: 0.5 }), "signal"), []);
  const split = useRef<THREE.Group>(null);
  const st = useRef({ split: 0.5 });
  const unit = boxGeo(BW, 1, DEPTH);

  useFrame((state, dt) => {
    const e = reduced ? 1 : enterProgress(track.current, 1, 0.35);
    applyBuild(base, smoothstep(0, 0.6, e));
    budgetMat.opacity = 0.1 * smoothstep(0.2, 0.7, e);
    budgetEdge.opacity = smoothstep(0.2, 0.7, e);

    const lp = localPointer(pointerEl.current);
    let target = 0.42; // resting position of the deploy marker
    if (lp.inside && pointerOnPlane(state.camera, lp, 0, hit)) {
      target = THREE.MathUtils.clamp((hit.x + SPAN / 2) / SPAN, 0.04, 0.96);
    }
    st.current.split = THREE.MathUtils.damp(st.current.split, target, 9, dt);
    const sx = -SPAN / 2 + st.current.split * SPAN;
    if (split.current) {
      split.current.position.x = sx;
      split.current.scale.y = smoothstep(0.3, 0.8, e) || 0.0001;
    }

    // The timeline keeps running: every tick, frames shift one step left.
    const tick = reduced ? 0 : Math.floor(state.clock.elapsedTime * 5);
    for (let i = 0; i < N; i++) {
      const x = -SPAN / 2 + BW / 2 + i * (BW + BG);
      const before = x < sx;
      const r = rnd(i + tick);
      const spike = rnd(i * 3.1 + tick * 0.7) > 0.8 ? 0.55 : 0;
      const h = before ? 0.55 + r * 0.75 + spike : 0.28 + r * 0.42;
      const grow = smoothstep((i / N) * 0.5, (i / N) * 0.5 + 0.45, e);
      heights.current[i] = THREE.MathUtils.damp(heights.current[i], h * grow + 0.001, before ? 14 : 9, dt);
      const hh = heights.current[i];
      const g = bars.current[i];
      if (g) {
        g.position.set(x, 0.025 + hh / 2, 0);
        g.scale.y = hh;
      }
      const over = hh > BUDGET;
      const m = mats[i];
      applyBuild(m, grow);
      m.fill.color.copy(over ? P.lift : P.card);
    }
  });

  return (
    <>
      <Cam position={[0.4, 2.6, 6.6]} fov={30} target={[0, 0.65, 0]} />
      <Lights />
      <group>
        <Slab size={[SPAN + 0.4, 0.05, DEPTH + 0.5]} m={base} />
        {mats.map((m, i) => (
          <group key={i} ref={(g) => { bars.current[i] = g; }}>
            <mesh geometry={unit.geo} material={m.fill} />
            <lineSegments geometry={unit.edges} material={m.edge} />
          </group>
        ))}
        {/* 16.7 ms budget: a translucent ceiling every frame should stay under */}
        <mesh position={[0, BUDGET, 0]} rotation={[-Math.PI / 2, 0, 0]} material={budgetMat}>
          <planeGeometry args={[SPAN + 0.3, DEPTH + 0.3]} />
        </mesh>
        <lineSegments position={[0, BUDGET, 0]} material={budgetEdge}>
          <edgesGeometry args={[new THREE.BoxGeometry(SPAN + 0.3, 0.0001, DEPTH + 0.3)]} />
        </lineSegments>
        {/* The deploy marker: the live element, in signal colour */}
        <group ref={split}>
          <mesh position={[0, 0.85, 0]} material={splitMat}>
            <boxGeometry args={[0.018, 1.7, DEPTH + 0.36]} />
          </mesh>
          <mesh position={[0, 1.75, 0]} rotation={[Math.PI, 0, 0]} material={splitMat}>
            <coneGeometry args={[0.07, 0.16, 3]} />
          </mesh>
        </group>
      </group>
    </>
  );
}
