/**
 * How far an element has travelled through the viewport.
 * 0 = its top just touched the bottom of the screen, 1 = its bottom left the top.
 */
export function viewProgress(el: Element | null) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return clamp01((vh - r.top) / (vh + r.height));
}

/** 0 when the element's top reaches `start`·vh, 1 when it reaches `end`·vh. */
export function enterProgress(el: Element | null, start = 1, end = 0.35) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return clamp01((start * vh - r.top) / ((start - end) * vh));
}

/** Progress of scrolling *past* an element: 0 while its top is at the top of the screen, 1 once it's gone. */
export function exitProgress(el: Element | null) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  return clamp01(-r.top / Math.max(1, r.height));
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** For a tall section with a sticky child: 0 when pinning starts, 1 when it ends. */
export function stickyProgress(el: Element | null) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  return clamp01(-r.top / Math.max(1, r.height - window.innerHeight));
}
