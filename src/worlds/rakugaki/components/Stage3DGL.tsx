"use client";

import type { ReactNode, RefObject } from "react";
import { View } from "@react-three/drei";
import { StageCanvas } from "@/shared/StageCanvas";
import GLBoundary from "@/shared/GLBoundary";
import HeroStack from "@/worlds/rakugaki/three/HeroStack";
import SystemGrid from "@/worlds/rakugaki/three/SystemGrid";
import FrameBudget from "@/worlds/rakugaki/three/FrameBudget";
import SyncCursors from "@/worlds/rakugaki/three/SyncCursors";
import Torii from "@/worlds/rakugaki/three/Torii";
import { MK } from "@/worlds/rakugaki/three/palette";
import type { StageKind } from "./Stage3D";

const objects = {
  hero: HeroStack,
  system: SystemGrid,
  frames: FrameBudget,
  sync: SyncCursors,
  portal: Torii,
} satisfies Record<StageKind, unknown>;

/**
 * The live 3D for one slot. Desktop: a <View> drawn by the page's shared
 * canvas (Scene). Touch screens: a canvas of its own inside the slot, so it
 * scrolls with the page (see StageCanvas).
 */
export default function Stage3DGL({
  kind,
  touch,
  slot,
  track,
  fallback,
}: {
  kind: StageKind;
  touch: boolean;
  slot: RefObject<HTMLDivElement | null>;
  track: RefObject<HTMLElement | null>;
  fallback: ReactNode;
}) {
  const Obj = objects[kind];
  if (touch)
    return (
      <GLBoundary fallback={fallback}>
        <StageCanvas slot={slot} onDpr={(d) => (MK.uDpr.value = d)}>
          <Obj track={track} pointerEl={slot} />
        </StageCanvas>
      </GLBoundary>
    );
  return (
    <View className="absolute inset-0">
      <Obj track={track} pointerEl={slot} />
    </View>
  );
}
