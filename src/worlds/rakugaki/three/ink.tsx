"use client";

import * as THREE from "three";
import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import type { ThreeElements } from "@react-three/fiber";
import { LineSegments2 } from "three/examples/jsm/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/examples/jsm/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { paint } from "./palette";
import type { ColorRole } from "@/worlds/rakugaki/lib/theme";

/**
 * Fineliner ink for 3D edges: real line widths (WebGL lines are always 1px),
 * and each stroke runs a little past its corner, the way a hand-inked box does.
 */
export function inkMaterial(role: ColorRole = "sky", width = 1.6) {
  return paint(new LineMaterial({ linewidth: width, transparent: true, worldUnits: false }) as LineMaterial & { color: THREE.Color }, role);
}
export type InkMaterial = ReturnType<typeof inkMaterial>;

const cache = new WeakMap<THREE.BufferGeometry, LineSegmentsGeometry>();

/** Turn line-segment pairs into fat-line geometry, overshooting each end slightly. */
export function inkGeometry(src: THREE.BufferGeometry, overshoot = 0.06, maxOver = 0.045) {
  let g = cache.get(src);
  if (g) return g;
  const pos = src.attributes.position as THREE.BufferAttribute;
  const out = new Float32Array(pos.count * 3);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3();
  for (let i = 0; i + 1 < pos.count; i += 2) {
    a.fromBufferAttribute(pos, i);
    b.fromBufferAttribute(pos, i + 1);
    d.subVectors(b, a);
    const len = d.length();
    const o = Math.min(len * overshoot, maxOver);
    if (len > 1e-6) d.multiplyScalar(o / len);
    a.sub(d);
    b.add(d);
    out.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 3);
  }
  g = new LineSegmentsGeometry();
  g.setPositions(out);
  cache.set(src, g);
  return g;
}

type InkProps = Omit<ThreeElements["group"], "children"> & {
  geometry: THREE.BufferGeometry;
  material: InkMaterial;
  /** dynamic geometry: re-read positions every frame (no overshoot) */
  live?: boolean;
};

export function Ink({ geometry, material, live = false, ...props }: InkProps) {
  const line = useMemo(() => {
    const g = live ? new LineSegmentsGeometry() : inkGeometry(geometry);
    if (live) g.setPositions((geometry.attributes.position as THREE.BufferAttribute).array as Float32Array);
    const l = new LineSegments2(g, material);
    l.frustumCulled = false;
    return l;
  }, [geometry, material, live]);
  useEffect(() => () => {
    if (live) line.geometry.dispose();
  }, [line, live]);
  useFrame(({ size }) => {
    material.resolution.set(size.width, size.height);
    if (!live) return;
    // Write into the existing GPU buffer: setPositions() would allocate a new one every frame.
    const src = (geometry.attributes.position as THREE.BufferAttribute).array as Float32Array;
    const start = line.geometry.attributes.instanceStart as THREE.InterleavedBufferAttribute | undefined;
    if (start && start.data.array.length === src.length) {
      (start.data.array as Float32Array).set(src);
      start.data.needsUpdate = true;
      line.geometry.computeBoundingSphere();
    } else {
      line.geometry.setPositions(src);
    }
  });
  return (
    <group {...props}>
      <primitive object={line} />
    </group>
  );
}
