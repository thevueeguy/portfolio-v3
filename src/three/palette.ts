import * as THREE from "three";
import { PALETTES, type ColorRole, type ThemeName } from "@/lib/theme";

/**
 * Live colours for WebGL. Materials register the *role* they paint with,
 * so a theme switch repaints every object in place.
 */
export const P: Record<ColorRole, THREE.Color> = {
  paper: new THREE.Color(PALETTES.light.paper),
  card: new THREE.Color(PALETTES.light.card),
  ink: new THREE.Color(PALETTES.light.ink),
  inkSoft: new THREE.Color(PALETTES.light.inkSoft),
  blueprint: new THREE.Color(PALETTES.light.blueprint),
  signal: new THREE.Color(PALETTES.light.signal),
};

/**
 * How a "built" object reads per theme. On paper, a solid fill carries the
 * shape, so edges fade back. On a blueprint, fills sit close to the page,
 * so the chalk edges have to stay and carry it instead.
 */
export const look = { edgeFade: 0.55, fill: 1 };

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
  (Object.keys(P) as ColorRole[]).forEach((k) => P[k].set(pal[k]));
  registry.forEach(({ role, emissive }, m) => {
    m.color.copy(P[role]);
    if (emissive && m.emissive) m.emissive.copy(P[role]);
  });
}
