"use client";

import * as THREE from "three";
import { useLayoutEffect, useMemo, useRef } from "react";
import { PerspectiveCamera } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";
import { P, look, paint } from "./palette";
import { Ink, inkMaterial, type InkMaterial } from "./ink";
import type { ColorRole } from "@/worlds/hanabi/lib/theme";


export type BuildMaterials = {
  fill: THREE.MeshStandardMaterial;
  edge: InkMaterial;
};

/**
 * The one material of the site: a layer that is either a pencil
 * underdrawing (genga, before ink) or finished (inked, cel-painted).
 */
export function useBuildMaterials(color: ColorRole = "card"): BuildMaterials {
  return useMemo(
    () => ({
      fill: paint(new THREE.MeshStandardMaterial({ transparent: true, opacity: 0, roughness: 0.85, metalness: 0 }), color),
      edge: inkMaterial("sky", 2),
    }),
    [color],
  );
}

/** b = 0 → pencil underdrawing, b = 1 → inked and painted. */
export function applyBuild(m: BuildMaterials, b: number, maxFill = 0.97) {
  m.fill.opacity = 0.02 + b * (maxFill * look.fill - 0.02);
  m.fill.depthWrite = b > 0.55 && look.fill === 1;
  m.edge.color.copy(P.sky).lerp(P.ink, smoothstep01(b));
  m.edge.opacity = 1 - b * look.edgeFade;
}

const smoothstep01 = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

const cache = new Map<string, { geo: THREE.BoxGeometry; edges: THREE.EdgesGeometry }>();
export function boxGeo(w: number, h: number, d: number) {
  const key = `${w}|${h}|${d}`;
  let g = cache.get(key);
  if (!g) {
    const geo = new THREE.BoxGeometry(w, h, d);
    g = { geo, edges: new THREE.EdgesGeometry(geo) };
    cache.set(key, g);
  }
  return g;
}

type SlabProps = ThreeElements["group"] & {
  size: [number, number, number];
  m: BuildMaterials;
};

/** A thin box with outlined edges: the building block of every object. */
export function Slab({ size, m, ...props }: SlabProps) {
  const { geo, edges } = boxGeo(...size);
  return (
    <group {...props}>
      <mesh geometry={geo} material={m.fill} />
      <Ink geometry={edges} material={m.edge} />
    </group>
  );
}

export function Cam({
  position,
  fov = 30,
  target = [0, 0, 0],
  fit = 1.5,
}: {
  position: [number, number, number];
  fov?: number;
  target?: [number, number, number];
  /** aspect ratio the shot was composed for; narrower slots dolly out to keep it in frame */
  fit?: number;
}) {
  const ref = useRef<THREE.PerspectiveCamera>(null);
  const { width, height } = useThree((s) => s.size);
  const k = THREE.MathUtils.clamp(fit / (width / Math.max(1, height)), 1, 2.4);
  const pos: [number, number, number] = [
    target[0] + (position[0] - target[0]) * k,
    target[1] + (position[1] - target[1]) * k,
    target[2] + (position[2] - target[2]) * k,
  ];
  useLayoutEffect(() => {
    ref.current?.lookAt(...target);
  });
  return <PerspectiveCamera makeDefault ref={ref} position={pos} fov={fov} near={0.1} far={100} />;
}

export function Lights() {
  return (
    <>
      {/* Tuned for cel tones (palette.ts): tops lit, fronts in light shade, sides and backs in deep shade */}
      <ambientLight intensity={1.25} />
      <directionalLight position={[4, 9, 6]} intensity={2.5} />
      <directionalLight position={[-6, 3, -4]} intensity={0.3} />
    </>
  );
}

export const damp = THREE.MathUtils.damp;
export const lerp = THREE.MathUtils.lerp;

const _ray = new THREE.Raycaster();
const _plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _v2 = new THREE.Vector2();
/**
 * Project a local pointer (-1..1, from localPointer) onto the horizontal plane y = h,
 * in world space. Each View's camera fills the tracked element, so local = NDC.
 */
export function pointerOnPlane(camera: THREE.Camera, lp: { x: number; y: number }, h: number, out: THREE.Vector3) {
  _v2.set(lp.x, lp.y);
  _ray.setFromCamera(_v2, camera);
  _plane.constant = -h;
  return _ray.ray.intersectPlane(_plane, out);
}
