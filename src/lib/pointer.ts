/**
 * A single global pointer, updated by one listener. 3D objects read it every
 * frame (no React re-renders) and convert it to their own local coordinates.
 */
export const pointer = {
  x: -9999,
  y: -9999,
  /** smoothed speed in px / s, useful for "energy" effects */
  speed: 0,
  active: false,
  _lastT: 0,
  _lastX: 0,
  _lastY: 0,
};

let installed = false;
export function installPointer() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      const t = performance.now();
      const dt = Math.max(1, t - pointer._lastT);
      const d = Math.hypot(e.clientX - pointer._lastX, e.clientY - pointer._lastY);
      const inst = (d / dt) * 1000;
      pointer.speed += (inst - pointer.speed) * 0.25;
      pointer._lastT = t;
      pointer._lastX = pointer.x = e.clientX;
      pointer._lastY = pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", () => (pointer.active = false));
}

/** Pointer relative to an element: -1..1 on both axes (y up), plus whether it's inside. */
export function localPointer(el: Element | null) {
  if (!el || !pointer.active) return { x: 0, y: 0, inside: false };
  const r = el.getBoundingClientRect();
  const x = ((pointer.x - r.left) / r.width) * 2 - 1;
  const y = -(((pointer.y - r.top) / r.height) * 2 - 1);
  return { x, y, inside: Math.abs(x) <= 1 && Math.abs(y) <= 1 };
}
