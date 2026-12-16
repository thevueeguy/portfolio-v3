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
  // Touch: follow the finger while it's down, without ever blocking scroll.
  let release = 0;
  const touch = (e: TouchEvent) => {
    const t = e.touches[0];
    if (!t) return;
    clearTimeout(release);
    pointer.x = t.clientX;
    pointer.y = t.clientY;
    pointer.active = true;
  };
  window.addEventListener("touchstart", touch, { passive: true });
  window.addEventListener("touchmove", touch, { passive: true });
  window.addEventListener("touchend", () => (release = window.setTimeout(() => (pointer.active = false), 900)), { passive: true });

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

const noHover = typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;
const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * On touch screens there's no hover, so when no finger is down each object
 * plays itself: a slow, wandering "ghost" pointer while it's on screen.
 */
function ghost(el: Element) {
  const r = el.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return { x: 0, y: 0, inside: false };
  const t = performance.now() / 1000;
  return { x: Math.sin(t * 0.55) * 0.7, y: Math.sin(t * 0.83 + 1) * 0.45, inside: true };
}

/** Pointer relative to an element: -1..1 on both axes (y up), plus whether it's inside. */
export function localPointer(el: Element | null) {
  if (!el) return { x: 0, y: 0, inside: false };
  if (!pointer.active) return noHover && !reduced ? ghost(el) : { x: 0, y: 0, inside: false };
  const r = el.getBoundingClientRect();
  const x = ((pointer.x - r.left) / r.width) * 2 - 1;
  const y = -(((pointer.y - r.top) / r.height) * 2 - 1);
  return { x, y, inside: Math.abs(x) <= 1 && Math.abs(y) <= 1 };
}
