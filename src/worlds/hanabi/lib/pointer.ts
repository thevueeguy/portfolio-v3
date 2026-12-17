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
  // Touch: a finger that rests or taps points at things. A finger that drags is
  // scrolling the page, so the objects keep to their own idle motion rather
  // than chasing it (chasing a swipe made them twitch mid-scroll). Never blocks
  // scrolling: every listener is passive.
  let release = 0;
  let hold = 0;
  let sx = 0;
  let sy = 0;
  let swiping = false;
  const off = () => (pointer.active = false);
  window.addEventListener(
    "touchstart",
    (e) => {
      const t = e.touches[0];
      if (!t) return;
      clearTimeout(release);
      clearTimeout(hold);
      sx = pointer.x = t.clientX;
      sy = pointer.y = t.clientY;
      swiping = false;
      // Point only once the finger has rested a moment, so a swipe never starts with a jolt.
      hold = window.setTimeout(() => !swiping && (pointer.active = true), 140);
    },
    { passive: true },
  );
  window.addEventListener(
    "touchmove",
    (e) => {
      const t = e.touches[0];
      if (!t || swiping) return;
      if (Math.hypot(t.clientX - sx, t.clientY - sy) > 12) {
        swiping = true;
        clearTimeout(hold);
        off();
        return;
      }
      pointer.x = t.clientX;
      pointer.y = t.clientY;
    },
    { passive: true },
  );
  const lift = () => {
    clearTimeout(hold);
    if (swiping) return;
    pointer.active = true; // a tap pokes whatever is under it…
    release = window.setTimeout(off, 900); // …for a moment
  };
  window.addEventListener("touchend", lift, { passive: true });
  window.addEventListener("touchcancel", () => (clearTimeout(hold), off()), { passive: true });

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
