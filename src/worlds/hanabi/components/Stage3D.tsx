"use client";

import { useRef, type RefObject } from "react";
import dynamic from "next/dynamic";
import StageStill from "@/shared/StageStill";
import { useTouchStage, useWebGL } from "@/shared/webgl";
import { theme } from "@/worlds/hanabi/lib/theme";
import { useSignal } from "@/worlds/hanabi/lib/store";
import type { ReactNode } from "react";

/** three.js and the objects load on demand, after the page is up. */
const Stage3DGL = dynamic(() => import("./Stage3DGL"), { ssr: false });

export type StageKind = "hero" | "system" | "frames" | "sync" | "portal";

/**
 * A DOM slot for a 3D object. The object reads scroll progress from `track`
 * (defaults to this slot) and the pointer relative to the slot itself.
 * Without WebGL it shows a still picture of the object instead.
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
  const gl = useWebGL();
  const touch = useTouchStage();
  const th = useSignal(theme);
  const still = <StageStill world="hanabi" kind={kind} theme={th} />;
  return (
    <div ref={slot} role="img" aria-label={label} data-kind={kind} className={`relative ${className ?? ""}`}>
      {backdrop}
      {gl === false && still}
      {gl && touch !== null && (
        <Stage3DGL kind={kind} touch={touch} slot={slot} track={track ?? slot} fallback={still} />
      )}
    </div>
  );
}
