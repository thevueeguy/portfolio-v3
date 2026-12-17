"use client";

import { useRef, type RefObject } from "react";
import { View } from "@react-three/drei";
import { StageCanvas, useTouchStage } from "@/shared/StageCanvas";
import HeroStack from "@/worlds/rakugaki/three/HeroStack";
import SystemGrid from "@/worlds/rakugaki/three/SystemGrid";
import FrameBudget from "@/worlds/rakugaki/three/FrameBudget";
import SyncCursors from "@/worlds/rakugaki/three/SyncCursors";
import Torii from "@/worlds/rakugaki/three/Torii";
import { MK } from "@/worlds/rakugaki/three/palette";
import MarkerSwatch from "./MarkerSwatch";
import type { ComponentProps } from "react";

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
  swatch,
}: {
  kind: StageKind;
  className?: string;
  label: string;
  track?: RefObject<HTMLElement | null>;
  /** a block of marker colour behind the object */
  swatch?: ComponentProps<typeof MarkerSwatch>;
}) {
  const slot = useRef<HTMLDivElement>(null);
  // null until mounted (the 3D must not render during static export), then
  // touch screens draw into a canvas of their own; see StageCanvas.
  const touch = useTouchStage();
  const Obj = objects[kind];
  return (
    <div ref={slot} role="img" aria-label={label} className={`relative ${className ?? ""}`}>
      {swatch && <MarkerSwatch {...swatch} />}
      {touch === true && (
        <StageCanvas slot={slot} onDpr={(d) => (MK.uDpr.value = d)}>
          <Obj track={track ?? slot} pointerEl={slot} />
        </StageCanvas>
      )}
      {touch === false && (
        <View className="absolute inset-0">
          <Obj track={track ?? slot} pointerEl={slot} />
        </View>
      )}
    </div>
  );
}
