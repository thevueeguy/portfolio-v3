import { createSignal } from "./store";

/**
 * Page-wide events for the effects layer. Anything can ask for fireworks,
 * a katana slash or a screen shake without knowing who draws them.
 */
export type FxEvent =
  | { type: "hanabi"; x?: number; y?: number; count?: number; finale?: boolean }
  | { type: "slash"; x: number; y: number }
  | { type: "shake" };

const subs = new Set<(e: FxEvent) => void>();
export const fx = {
  emit(e: FxEvent) {
    subs.forEach((s) => s(e));
  },
  on(fn: (e: FxEvent) => void) {
    subs.add(fn);
    return () => {
      subs.delete(fn);
    };
  },
};

/** The seven hidden treasures (七宝). Ids of the ones found, kept between visits. */
export const GEMS = ["hero", "work", "side", "forms", "path", "gate", "footer"] as const;
export type GemId = (typeof GEMS)[number];
export const found = createSignal<GemId[]>([]);

export function loadGems() {
  try {
    const v = JSON.parse(localStorage.getItem("gems") ?? "[]");
    if (Array.isArray(v)) found.set(v.filter((g): g is GemId => (GEMS as readonly string[]).includes(g)));
  } catch {}
}

export function collect(id: GemId) {
  const cur = found.get();
  if (cur.includes(id)) return cur.length;
  const next = [...cur, id];
  found.set(next);
  try {
    localStorage.setItem("gems", JSON.stringify(next));
  } catch {}
  return next.length;
}

/** What each treasure is. Seven, like the shippō (七宝) of the old sutras. */
export const GEM_INFO: Record<GemId, { name: string; jp: string; color: string; deep: string }> = {
  hero: { name: "Ruby", jp: "紅玉", color: "#ff2e55", deep: "#9b0b2b" },
  work: { name: "Amber", jp: "琥珀", color: "#ffb21f", deep: "#b35d00" },
  side: { name: "Jade", jp: "翡翠", color: "#19c48a", deep: "#06704d" },
  forms: { name: "Sapphire", jp: "青玉", color: "#3f7bff", deep: "#16308f" },
  path: { name: "Amethyst", jp: "紫水晶", color: "#a86bff", deep: "#552099" },
  gate: { name: "Pearl", jp: "真珠", color: "#f4eee2", deep: "#a99f8c" },
  footer: { name: "Gold", jp: "金", color: "#ffd84a", deep: "#a6780a" },
};

export type Toast = { id: number; jp: string; text: string; sub?: string; color?: string };
export const toast = createSignal<Toast | null>(null);
let toastId = 0;
export function showToast(t: Omit<Toast, "id">) {
  toast.set({ ...t, id: ++toastId });
}
