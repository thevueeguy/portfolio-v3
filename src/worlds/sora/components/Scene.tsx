"use client";

import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";
import { installPointer } from "@/worlds/sora/lib/pointer";
import { theme } from "@/worlds/sora/lib/theme";
import { setPalette } from "@/worlds/sora/three/palette";

/**
 * One WebGL canvas for the whole page. Every 3D object is a <View> rendered
 * into the rectangle of its own DOM placeholder, so there's one GPU context
 * no matter how many objects the page has.
 */
export default function Scene() {
  useEffect(() => installPointer(), []);
  useEffect(() => {
    setPalette(theme.get());
    const off = theme.subscribe(() => setPalette(theme.get()));
    return () => {
      off();
    };
  }, []);
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", pointerEvents: "none", zIndex: 20 }}
    >
      <View.Port />
    </Canvas>
  );
}
