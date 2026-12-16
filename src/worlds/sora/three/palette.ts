import * as THREE from "three";
import { PALETTES, type ColorRole, type ThemeName } from "@/worlds/sora/lib/theme";

/**
 * Live colours for WebGL. Materials register the *role* they paint with,
 * so a theme switch repaints every object in place.
 */
export const P = Object.fromEntries(
  (Object.keys(PALETTES.light) as ColorRole[]).map((k) => [k, new THREE.Color(PALETTES.light[k])]),
) as Record<ColorRole, THREE.Color>;

/**
 * How a "built" object reads per theme. On paper, a solid fill carries the
 * shape, so edges fade back. On a blueprint, fills sit close to the page,
 * so the chalk edges have to stay and carry it instead.
 */
export const look = { edgeFade: 0.55, fill: 1, dark: false };

type Paintable = THREE.Material & { color: THREE.Color; emissive?: THREE.Color };
const registry = new Map<Paintable, { role: ColorRole; emissive: boolean }>();

export function paint<T extends Paintable>(m: T, role: ColorRole, opts: { emissive?: boolean } = {}): T {
  registry.set(m, { role, emissive: !!opts.emissive });
  m.color.copy(P[role]);
  if (opts.emissive && m.emissive) m.emissive.copy(P[role]);
  return m;
}

export function setPalette(name: ThemeName) {
  const pal = PALETTES[name];
  look.edgeFade = name === "dark" ? 0 : 0.55;
  look.fill = name === "dark" ? 0.6 : 1;
  look.dark = name === "dark";
  (Object.keys(P) as ColorRole[]).forEach((k) => P[k].set(pal[k]));
  registry.forEach(({ role, emissive }, m) => {
    m.color.copy(P[role]);
    if (emissive && m.emissive) m.emissive.copy(P[role]);
  });
}
