"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * Whether this browser can draw the 3D. Some can't: locked-down work laptops,
 * remote desktops, old GPUs, and search crawlers. Without WebGL the page must
 * still read in full, with a still picture where each 3D object would be.
 *
 * "unknown" while rendering on the server and hydrating; then "ok" or "none".
 * A canvas that fails later (a lost or refused context) flips it to "none".
 */
type State = "unknown" | "ok" | "none";

let state: State = "unknown";
const subs = new Set<() => void>();

function detect(): State {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") ?? c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return "none";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return "ok";
  } catch {
    return "none";
  }
}

function get(): State {
  if (state === "unknown" && typeof window !== "undefined") state = detect();
  return state;
}

export function markWebGLFailed() {
  if (state === "none") return;
  state = "none";
  subs.forEach((s) => s());
}

const subscribe = (fn: () => void) => {
  subs.add(fn);
  return () => {
    subs.delete(fn);
  };
};

/** null until mounted, then whether the 3D can be drawn. */
export function useWebGL(): boolean | null {
  const s = useSyncExternalStore(subscribe, get, () => "unknown" as State);
  return s === "unknown" ? null : s === "ok";
}

/** Touch screens draw each object in its own canvas (see StageCanvas). null until mounted. */
export function useTouchStage() {
  const [touch, setTouch] = useState<boolean | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTouch(window.matchMedia("(hover: none) and (pointer: coarse)").matches);
  }, []);
  return touch;
}
