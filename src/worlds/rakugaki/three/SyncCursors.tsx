"use client";

import * as THREE from "three";
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Cam, Lights, Slab, applyBuild, pointerOnPlane, useBuildMaterials } from "./primitives";
import { localPointer } from "@/worlds/rakugaki/lib/pointer";
import { enterProgress, smoothstep } from "@/worlds/rakugaki/lib/scroll";
import { prefersReducedMotion } from "@/worlds/rakugaki/lib/motion";
import { paint } from "./palette";
import { Ink, inkMaterial } from "./ink";

/**
 * Realtime: a shared board. Your cursor is the live one (signal).
 * Collaborators follow you, each with their own network latency. The thin
 * line between you is the lag that interpolation has to hide.
 */
const PEERS = [
  { lag: 9, off: [-0.42, -0.28], color: "ink" as const },
  { lag: 4, off: [0.46, -0.18], color: "sky" as const },
  { lag: 1.8, off: [0.05, 0.42], color: "inkSoft" as const },
];
const NOTES: [number, number, number, number][] = [
  // x, z, w, d
  [-1.05, -0.45, 0.7, 0.55],
  [-0.15, -0.5, 0.55, 0.45],
  [0.85, -0.35, 0.75, 0.6],
  [-0.7, 0.45, 0.85, 0.5],
  [0.55, 0.5, 0.6, 0.42],
];

export default function SyncCursors({ track, pointerEl }: { track: RefObject<HTMLElement | null>; pointerEl: RefObject<HTMLElement | null> }) {
  const board = useBuildMaterials("card");
  const note = useBuildMaterials("card");
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const you = useRef<THREE.Group>(null);
  const peers = useRef<(THREE.Group | null)[]>([]);
  const st = useRef({ x: 0, z: 0, px: PEERS.map(() => 0), pz: PEERS.map(() => 0) });
  const signal = useMemo(() => paint(new THREE.MeshStandardMaterial({ roughness: 0.5 }), "signal"), []);
  const peerMats = useMemo(() => PEERS.map((p) => paint(new THREE.MeshStandardMaterial({ roughness: 0.6, transparent: true }), p.color)), []);
  const lagLines = useMemo(
    () =>
      PEERS.map(() => {
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0], 3));
        return g;
      }),
    [],
  );
  const lagMat = useMemo(() => inkMaterial("sky", 1.4), []);
  const selection = useRef<THREE.Group>(null);
  const selMat = useMemo(() => inkMaterial("signal", 2.2), []);
  const selGeo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 0.06, 1)), []);

  useFrame((state, dt) => {
    const e = reduced ? 1 : enterProgress(track.current, 1, 0.35);
    applyBuild(board, smoothstep(0, 0.5, e));
    applyBuild(note, smoothstep(0.25, 0.8, e));
    const show = smoothstep(0.45, 0.9, e);

    const lp = localPointer(pointerEl.current);
    const s = st.current;
    let tx: number, tz: number;
    if (lp.inside && pointerOnPlane(state.camera, lp, 0.1, hit)) {
      tx = hit.x; tz = hit.z;
    } else {
      // Nobody's driving: wander, like a teammate sketching.
      const t = reduced ? 0 : state.clock.elapsedTime * 0.45;
      tx = Math.sin(t) * 1.1; tz = Math.sin(t * 1.7) * 0.45;
    }
    tx = THREE.MathUtils.clamp(tx, -1.6, 1.6);
    tz = THREE.MathUtils.clamp(tz, -0.95, 0.95);
    s.x = THREE.MathUtils.damp(s.x, tx, 22, dt);
    s.z = THREE.MathUtils.damp(s.z, tz, 22, dt);
    if (you.current) {
      you.current.position.set(s.x, 0.22, s.z);
      you.current.scale.setScalar(show || 0.0001);
    }

    PEERS.forEach((p, i) => {
      s.px[i] = THREE.MathUtils.damp(s.px[i], s.x + p.off[0], p.lag, dt);
      s.pz[i] = THREE.MathUtils.damp(s.pz[i], s.z + p.off[1], p.lag, dt);
      const g = peers.current[i];
      if (g) {
        g.position.set(s.px[i], 0.2, s.pz[i]);
        g.scale.setScalar(show || 0.0001);
      }
      const pos = lagLines[i].attributes.position as THREE.BufferAttribute;
      pos.setXYZ(0, s.px[i], 0.08, s.pz[i]);
      pos.setXYZ(1, s.x + p.off[0], 0.08, s.z + p.off[1]);
      pos.needsUpdate = true;
    });
    lagMat.opacity = 0.7 * show;

    // You select whichever note you're over.
    let sel = -1;
    NOTES.forEach(([x, z, w, d], i) => {
      if (Math.abs(s.x - x) < w / 2 && Math.abs(s.z - z) < d / 2) sel = i;
    });
    if (selection.current) {
      selection.current.visible = sel >= 0 && show > 0.5;
      if (sel >= 0) {
        const [x, z, w, d] = NOTES[sel];
        selection.current.position.set(x, 0.07, z);
        selection.current.scale.set(w + 0.08, 1, d + 0.08);
      }
    }
  });

  return (
    <>
      <Cam position={[0, 4.6, 5.0]} fov={32} />
      <Lights />
      <Slab size={[3.6, 0.05, 2.3]} m={board} />
      {NOTES.map(([x, z, w, d], i) => (
        <Slab key={i} size={[w, 0.04, d]} m={note} position={[x, 0.045, z]} />
      ))}
      <group ref={selection}>
        <Ink geometry={selGeo} material={selMat} />
      </group>
      {lagLines.map((g, i) => (
        <Ink key={i} geometry={g} material={lagMat} live />
      ))}
      <group ref={you}>
        <Arrow material={signal} />
      </group>
      {PEERS.map((_, i) => (
        <group key={i} ref={(g) => { peers.current[i] = g; }}>
          <Arrow material={peerMats[i]} />
        </group>
      ))}
    </>
  );
}

function Arrow({ material }: { material: THREE.Material }) {
  return (
    <group rotation={[0.5, 0.75, 0]}>
      <mesh rotation={[Math.PI, 0, 0]} position={[0, 0.06, 0]} material={material}>
        <coneGeometry args={[0.085, 0.24, 3]} />
      </mesh>
    </group>
  );
}
