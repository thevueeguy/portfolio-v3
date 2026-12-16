"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { View } from "@react-three/drei";
import HeroStack from "@/worlds/hanabi/three/HeroStack";
import SystemGrid from "@/worlds/hanabi/three/SystemGrid";
import FrameBudget from "@/worlds/hanabi/three/FrameBudget";
import SyncCursors from "@/worlds/hanabi/three/SyncCursors";
import Torii from "@/worlds/hanabi/three/Torii";
import type { ReactNode } from "react";

const objects = {
  hero: HeroStack,
  system: SystemGrid,
  frames: FrameBudget,
  sync: SyncCursors,
  portal: Torii,
};

export type StageKind = keyof typeof objects;

/**
 * A DOM slot for a 3D object. The object reads scroll progress from `track`
 * (defaults to this slot) and the pointer relative to the slot itself.
 */
export default function Stage3D({
  kind,
  className,
  label,
  track,
  backdrop,
}: {
  kind: StageKind;
  className?: string;
  label: string;
  track?: RefObject<HTMLElement | null>;
  /** artwork drawn behind the object (DOM, under the WebGL layer) */
  backdrop?: ReactNode;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  // Client-only mount gate: the 3D view must not render during static export.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  const Obj = objects[kind];
  return (
    <div ref={slot} role="img" aria-label={label} className={`relative ${className ?? ""}`}>
      {backdrop}
      {mounted && (
        <View className="absolute inset-0">
          <Obj track={track ?? slot} pointerEl={slot} />
        </View>
      )}
    </div>
  );
}
