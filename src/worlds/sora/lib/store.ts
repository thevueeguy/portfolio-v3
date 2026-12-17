import { useSyncExternalStore } from "react";

/** A tiny observable value, for the few bits of state shared between 3D and DOM. */
export function createSignal<T>(initial: T) {
  let value = initial;
  const subs = new Set<() => void>();
  return {
    get: () => value,
    set(next: T) {
      if (Object.is(next, value)) return;
      value = next;
      subs.forEach((s) => s());
    },
    subscribe(fn: () => void) {
      subs.add(fn);
      return () => subs.delete(fn);
    },
  };
}

export function useSignal<T>(s: ReturnType<typeof createSignal<T>>) {
  return useSyncExternalStore(s.subscribe, s.get, s.get);
}

/** Which hero layer the pointer is inspecting (-1 = none). Shared by the 3D stack and its labels. */
export const activeLayer = createSignal(-1);

/**
 * Pick a hero layer from its label. While a label is hovered or focused it
 * holds the choice, so the 3D stack (which sits under the labels) doesn't
 * pick a different layer from the pointer's position.
 */
export const layerPin = { on: false };
export function pinLayer(i: number) {
  layerPin.on = i >= 0;
  activeLayer.set(i);
}
