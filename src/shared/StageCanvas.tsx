"use client";

import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { Canvas } from "@react-three/fiber";

/**
 * Phones and tablets scroll natively: the browser moves the page on its
 * compositor thread, ahead of JavaScript. A single fixed canvas that draws each
 * object at its slot's position can only catch up a frame (or more) later, so
 * on touch screens the objects trail the page and look jerky.
 *
 * So on touch screens each object gets its own small canvas, inside its slot.
 * The canvas is part of the page, it scrolls with the page, and only the
 * object's own animation runs in JavaScript. Canvases are created shortly
 * before they scroll into view and stop drawing once they are off screen.
 * Desktop keeps the single shared canvas: wheel scrolling there is driven by
 * Lenis in the same frame as WebGL, so it is already in sync.
 */
export function useTouchStage() {
  const [touch, setTouch] = useState<boolean | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTouch(window.matchMedia("(hover: none) and (pointer: coarse)").matches);
  }, []);
  return touch;
}

export function StageCanvas({
  slot,
  onDpr,
  children,
}: {
  slot: RefObject<HTMLElement | null>;
  /** the world's marker shader lays strokes out in CSS pixels and needs the canvas DPR */
  onDpr?: (dpr: number) => void;
  children: ReactNode;
}) {
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    // Create the canvas well before it's needed, so its shaders compile off screen.
    const soon = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "150% 0px" });
    // Draw only while (almost) on screen.
    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "20% 0px" });
    soon.observe(el);
    seen.observe(el);
    return () => {
      soon.disconnect();
      seen.disconnect();
    };
  }, [slot]);

  if (!near) return null;
  return (
    <Canvas
      aria-hidden
      frameloop={visible ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      // Nothing here is clickable, so skip R3F's scroll-position tracking.
      resize={{ scroll: false }}
      onCreated={(s) => {
        onDpr?.(s.viewport.dpr);
      }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20 }}
    >
      {children}
    </Canvas>
  );
}
