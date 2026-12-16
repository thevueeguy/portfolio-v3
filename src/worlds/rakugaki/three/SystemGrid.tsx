"use client";

import * as THREE from "three";
import { useMemo, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Cam, Lights, Slab, applyBuild, boxGeo, pointerOnPlane, useBuildMaterials, type BuildMaterials } from "./primitives";
import { localPointer } from "@/worlds/rakugaki/lib/pointer";
import { enterProgress, smoothstep } from "@/worlds/rakugaki/lib/scroll";
import { prefersReducedMotion } from "@/worlds/rakugaki/lib/motion";
import { P, paint } from "./palette";
import { Ink, inkMaterial } from "./ink";

/**
 * Design system: component tiles on a shared grid.
 * The pointer is an inconsistency. It pushes tiles off-grid. When it leaves,
 * springs snap every tile back into alignment: the system restores order.
 */
const COLS = 6;
const ROWS = 4;
const TILE = 0.42;
const GAP = 0.1;
const TH = 0.1;

type Tile = {
  hx: number; hz: number; // home on the grid
  ox: number; oz: number; vx: number; vz: number; // spring offset
  rot: number; lift: number; push: number; appear: number;
  m: BuildMaterials; g: THREE.Group | null;
};

export default function SystemGrid({ track, pointerEl }: { track: RefObject<HTMLElement | null>; pointerEl: RefObject<HTMLElement | null> }) {
  const base = useBuildMaterials("card");
  const gridM = useBuildMaterials("card");
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const hit = useMemo(() => new THREE.Vector3(), []);
  const tiles = useMemo<Tile[]>(() => {
    const out: Tile[] = [];
    const w = COLS * TILE + (COLS - 1) * GAP;
    const d = ROWS * TILE + (ROWS - 1) * GAP;
    for (let r = 0; r < ROWS; r++)
      for (let c = 0; c < COLS; c++) {
        // a few accent components, coloured with a different marker
        const k = r * COLS + c;
        const role = k % 7 === 3 ? "sun" : k % 11 === 5 ? "signal" : "card";
        out.push({
          hx: -w / 2 + TILE / 2 + c * (TILE + GAP),
          hz: -d / 2 + TILE / 2 + r * (TILE + GAP),
          ox: 0, oz: 0, vx: 0, vz: 0, rot: 0, lift: 0, push: 0, appear: 0,
          m: {
            fill: paint(new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.85 }), role),
            edge: inkMaterial("sky", 1.5),
          },
          g: null,
        });
      }
    return out;
  }, []);
  const gridLines = useMemo(() => {
    const pts: number[] = [];
    const w = COLS * TILE + (COLS - 1) * GAP;
    const d = ROWS * TILE + (ROWS - 1) * GAP;
    for (let c = 0; c <= COLS; c++) {
      const x = -w / 2 - GAP / 2 + c * (TILE + GAP);
      pts.push(x, 0.027, -d / 2 - 0.12, x, 0.027, d / 2 + 0.12);
    }
    for (let r = 0; r <= ROWS; r++) {
      const z = -d / 2 - GAP / 2 + r * (TILE + GAP);
      pts.push(-w / 2 - 0.12, 0.027, z, w / 2 + 0.12, 0.027, z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  const tileGeo = boxGeo(TILE, TH, TILE);

  useFrame((state, dt) => {
    const e = reduced ? 1 : enterProgress(track.current, 1, 0.35);
    applyBuild(base, smoothstep(0, 0.6, e));
    applyBuild(gridM, 0);
    gridM.edge.opacity = 0.35;

    const lp = localPointer(pointerEl.current);
    const p = lp.inside && pointerOnPlane(state.camera, lp, 0.05, hit) ? hit : null;
    const k = 140;
    const c = 2 * Math.sqrt(k) * 0.42; // slightly under-damped: a visible "snap" back into place
    const step = Math.min(dt, 1 / 30) / 4;

    tiles.forEach((t, i) => {
      // Assemble on scroll: tiles drop into the grid one by one.
      const start = (i / tiles.length) * 0.55;
      t.appear = reduced ? 1 : smoothstep(start, start + 0.4, e);

      // Pointer pushes tiles off the grid.
      let tx = 0, tz = 0, push = 0;
      if (p) {
        const dx = t.hx - p.x, dz = t.hz - p.z;
        const dist = Math.hypot(dx, dz);
        const R = 0.95;
        if (dist < R) {
          push = (1 - dist / R) ** 2;
          const n = dist > 1e-4 ? 1 / dist : 0;
          tx = dx * n * push * 0.55;
          tz = dz * n * push * 0.55;
        }
      }
      for (let s = 0; s < 4; s++) {
        t.vx += (-(t.ox - tx) * k - t.vx * c) * step;
        t.vz += (-(t.oz - tz) * k - t.vz * c) * step;
        t.ox += t.vx * step;
        t.oz += t.vz * step;
      }
      t.push = THREE.MathUtils.damp(t.push, push, 12, dt);
      t.rot = THREE.MathUtils.damp(t.rot, push * (i % 2 ? 0.9 : -0.9), 10, dt);
      t.lift = THREE.MathUtils.damp(t.lift, push * 0.35, 10, dt);

      applyBuild(t.m, t.appear);
      // Live (disturbed) tiles are outlined in the signal colour.
      t.m.edge.color.lerp(P.signal, Math.min(1, t.push * 2.2));
      if (t.push > 0.05) t.m.edge.opacity = 1;

      if (t.g) {
        t.g.position.set(t.hx + t.ox, 0.025 + TH / 2 + t.lift + (1 - t.appear) * 1.4, t.hz + t.oz);
        t.g.rotation.set(0, t.rot, t.rot * 0.25);
      }
    });
  });

  return (
    <>
      <Cam position={[0, 5.4, 5.4]} fov={30} />
      <Lights />
      <group>
        <Slab size={[3.55, 0.05, 2.55]} m={base} />
        <Ink geometry={gridLines} material={gridM.edge} />
        {tiles.map((t, i) => (
          <group key={i} ref={(g) => { t.g = g; }}>
            <mesh geometry={tileGeo.geo} material={t.m.fill} />
            <Ink geometry={tileGeo.edges} material={t.m.edge} />
          </group>
        ))}
      </group>
    </>
  );
}
