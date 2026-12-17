"use client";

import * as THREE from "three";
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Cam, Lights, Slab, applyBuild, damp, lerp, useBuildMaterials, type BuildMaterials } from "./primitives";
import { localPointer } from "@/worlds/rakugaki/lib/pointer";
import { stickyProgress, smoothstep } from "@/worlds/rakugaki/lib/scroll";
import { activeLayer, layerPin } from "@/worlds/rakugaki/lib/store";
import { prefersReducedMotion } from "@/worlds/rakugaki/lib/motion";
import { paint } from "./palette";
import { Ink, inkMaterial } from "./ink";

/**
 * 00: Exploded view of an interface.
 * Scroll assembles the five layers into one finished screen (blueprint → built).
 * The pointer tilts the stack, and the layer under it lifts out: "inspect a layer".
 */
const W = 3.2;
const D = 2.0;
const T = 0.045;
const TOP = T / 2 + 0.002;

export default function HeroStack({ track, pointerEl }: { track: RefObject<HTMLElement | null>; pointerEl: RefObject<HTMLElement | null> }) {
  const group = useRef<THREE.Group>(null);
  const layers = useRef<(THREE.Group | null)[]>([]);
  const panel = useBuildMaterials("card");
  const content = useBuildMaterials("ink");
  const live = useMemo(() => paint(new THREE.MeshStandardMaterial({ roughness: 0.6 }), "signal"), []);
  const liveLine = useMemo(() => inkMaterial("signal", 2.2), []);
  const liveBox = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(0.98, 0.1, 0.7)), []);
  const st = useRef({ gap: 1.1, build: 0, lift: [0, 0, 0, 0, 0], rx: 0, ry: 0, t0: -1, wasInside: false });
  const reduced = useMemo(() => prefersReducedMotion(), []);

  useFrame((state, dt) => {
    const s = st.current;
    if (s.t0 < 0) s.t0 = state.clock.elapsedTime;
    const intro = reduced ? 1 : smoothstep(0, 1.8, state.clock.elapsedTime - s.t0);
    const p = stickyProgress(track.current);
    const lp = localPointer(pointerEl.current);

    // Scroll: blueprint → built. Gap closes, fills become solid.
    const assemble = smoothstep(0.05, 0.85, p);
    const gapTarget = lerp(lerp(1.1, 0.5, intro), 0.075, assemble);
    const buildTarget = 0.22 * intro + 0.78 * smoothstep(0.1, 0.75, p);
    s.gap = damp(s.gap, gapTarget, 6, dt);
    s.build = damp(s.build, buildTarget, 6, dt);
    applyBuild(panel, s.build);
    applyBuild(content, Math.max(0.35, s.build), 0.9);

    // Pointer: which layer is under it? A label being hovered decides instead.
    if (layerPin.on) {
      s.wasInside = false;
    } else if (lp.inside && assemble < 0.6 && group.current) {
      activeLayer.set(layerUnder(lp, state.camera, group.current, s.gap));
      s.wasInside = true;
    } else if (s.wasInside) {
      activeLayer.set(-1);
      s.wasInside = false;
    }
    const active = activeLayer.get();

    const time = state.clock.elapsedTime;
    layers.current.forEach((g, i) => {
      if (!g) return;
      s.lift[i] = damp(s.lift[i], i === active ? 0.42 : 0, 10, dt);
      const float = reduced ? 0 : Math.sin(time * 0.9 + i * 0.7) * 0.025 * (1 - assemble);
      g.position.y = (i - 2) * s.gap + s.lift[i] + float;
    });

    // Tilt toward the pointer. Once shipped, the stack turns to show its face.
    const ryT = -0.62 + (lp.inside ? lp.x * 0.32 : 0) + assemble * 0.5;
    const rxT = (lp.inside ? -lp.y * 0.1 : 0) + assemble * 0.32;
    s.ry = damp(s.ry, ryT, 4, dt);
    s.rx = damp(s.rx, rxT, 4, dt);
    if (group.current) {
      group.current.rotation.set(s.rx, s.ry, 0);
      group.current.position.y = -0.15 + assemble * 0.2;
    }
    live.opacity = 1;
    liveLine.opacity = 1;
  });

  const setLayer = (i: number) => (el: THREE.Group | null) => {
    layers.current[i] = el;
  };

  return (
    <>
      <Cam position={[0, 5.6, 8.4]} fov={30} target={[0, 0, 0]} />
      <Lights />
      <group ref={group}>
        {/* L1 Grid */}
        <group ref={setLayer(0)}>
          <Slab size={[W, T, D]} m={panel} />
          <GridLines m={content} />
        </group>
        {/* L2 Layout */}
        <group ref={setLayer(1)}>
          <Slab size={[W, T, D]} m={panel} />
          <Outline w={W - 0.3} d={0.26} x={0} z={-D / 2 + 0.3} m={content} />
          <Outline w={0.72} d={1.2} x={-W / 2 + 0.51} z={0.22} m={content} />
          <Outline w={2.0} d={1.2} x={0.45} z={0.22} m={content} />
        </group>
        {/* L3 Components */}
        <group ref={setLayer(2)}>
          <Slab size={[W, T, D]} m={panel} />
          <Slab size={[0.9, 0.09, 0.62]} m={panel} position={[0.05, TOP + 0.045, 0.05]} />
          <Slab size={[0.9, 0.09, 0.62]} m={panel} position={[1.05, TOP + 0.045, 0.05]} />
          <Slab size={[0.5, 0.07, 0.18]} m={content} position={[-0.95, TOP + 0.035, -0.4]} />
          <Slab size={[0.5, 0.07, 0.18]} m={panel} position={[-0.95, TOP + 0.035, -0.12]} />
          <mesh position={[-1.2, TOP + 0.04, 0.55]} material={content.fill}>
            <cylinderGeometry args={[0.13, 0.13, 0.08, 28]} />
          </mesh>
        </group>
        {/* L4 Type */}
        <group ref={setLayer(3)}>
          <Slab size={[W, T, D]} m={panel} />
          <TextBars m={content} />
        </group>
        {/* L5 Interaction: the only layer that's "live", so it's the only one in signal colour */}
        <group ref={setLayer(4)}>
          <Slab size={[W, T, D]} m={panel} />
          <Cursor live={live} />
          <mesh position={[0.62, TOP + 0.004, 0.32]} rotation={[-Math.PI / 2, 0, 0]} material={live}>
            <ringGeometry args={[0.2, 0.235, 48]} />
          </mesh>
          <Ink geometry={liveBox} material={liveLine} position={[0.05, TOP + 0.05, 0.05]} />
        </group>
      </group>
    </>
  );
}

const _ndc = new THREE.Vector2();
const _cast = new THREE.Raycaster();
const _inv = new THREE.Matrix4();
const _ray = new THREE.Ray();

/**
 * The layer whose face is under the pointer, or -1. The pointer's ray is taken
 * into the stack's own space and met with each layer's top face; the highest
 * face it lands on is the one you can see there. Faces are tested where the
 * layers rest, not where they float or lift to, so a lifted layer can't slide
 * out from under the pointer and flicker.
 */
function layerUnder(lp: { x: number; y: number }, camera: THREE.Camera, stack: THREE.Object3D, gap: number) {
  _ndc.set(lp.x, lp.y);
  _cast.setFromCamera(_ndc, camera);
  _ray.copy(_cast.ray).applyMatrix4(_inv.copy(stack.matrixWorld).invert());
  const { origin: o, direction: d } = _ray;
  if (Math.abs(d.y) < 1e-6) return -1;
  for (let i = 4; i >= 0; i--) {
    const t = ((i - 2) * gap + TOP - o.y) / d.y;
    if (t > 0 && Math.abs(o.x + d.x * t) <= W / 2 && Math.abs(o.z + d.z * t) <= D / 2) return i;
  }
  return -1;
}

function GridLines({ m }: { m: BuildMaterials }) {
  const geo = useMemo(() => {
    const pts: number[] = [];
    const cols = 12;
    const rows = 8;
    for (let i = 0; i <= cols; i++) {
      const x = -W / 2 + 0.15 + (i * (W - 0.3)) / cols;
      pts.push(x, TOP, -D / 2 + 0.15, x, TOP, D / 2 - 0.15);
    }
    for (let j = 0; j <= rows; j++) {
      const z = -D / 2 + 0.15 + (j * (D - 0.3)) / rows;
      pts.push(-W / 2 + 0.15, TOP, z, W / 2 - 0.15, TOP, z);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return <Ink geometry={geo} material={m.edge} />;
}

function Outline({ w, d, x, z, m }: { w: number; d: number; x: number; z: number; m: BuildMaterials }) {
  const geo = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.02, d)), [w, d]);
  return <Ink geometry={geo} material={m.edge} position={[x, TOP + 0.01, z]} />;
}

function TextBars({ m }: { m: BuildMaterials }) {
  const rows: [number, number, number, number][] = [
    // width, x, z, thickness
    [1.9, -0.45, -0.62, 0.11],
    [1.3, -0.75, -0.36, 0.11],
    [2.6, -0.1, -0.04, 0.045],
    [2.4, -0.2, 0.12, 0.045],
    [2.55, -0.12, 0.28, 0.045],
    [1.6, -0.6, 0.44, 0.045],
    [0.7, -1.05, 0.72, 0.06],
  ];
  return (
    <>
      {rows.map(([w, x, z, t], i) => (
        <mesh key={i} position={[x, TOP + 0.012, z]} material={m.fill}>
          <boxGeometry args={[w, 0.022, t]} />
        </mesh>
      ))}
    </>
  );
}

function Cursor({ live }: { live: THREE.Material }) {
  // An arrow cursor: a flattened triangular cone pointing "into" the button.
  return (
    <group position={[0.72, TOP + 0.16, 0.42]} rotation={[0.35, 0.6, 0]}>
      <mesh rotation={[Math.PI, 0, 0]} material={live}>
        <coneGeometry args={[0.1, 0.28, 3]} />
      </mesh>
    </group>
  );
}
