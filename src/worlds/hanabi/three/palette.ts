import * as THREE from "three";
import { PALETTES, type ColorRole, type ThemeName } from "@/worlds/hanabi/lib/theme";

/**
 * Live colours for WebGL. Materials register the *role* they paint with,
 * so a theme switch repaints every object in place.
 */
export const P = Object.fromEntries(
  (Object.keys(PALETTES.light) as ColorRole[]).map((k) => [k, new THREE.Color(PALETTES.light[k])]),
) as Record<ColorRole, THREE.Color>;

/** How a "built" object reads per theme. */
export const look = { edgeFade: 0, fill: 1, dark: false };

/**
 * Anime cel shading, shared by every filled material (DESIGN.md › 3D).
 * Smooth light is snapped to three hard tones, the way a cel is painted:
 *   lit        → the base colour, flat
 *   turned away → a shadow tone, nudged toward violet
 *   in shadow   → a deep tone, plus manga screentone dots that grow with the dark
 * Dots sit on a 45° screen-space grid, sized in CSS pixels so they stay crisp.
 */
export const MK = {
  uPaper: { value: new THREE.Color(PALETTES.light.paper) },
  uInk: { value: new THREE.Color(PALETTES.light.ink) },
  uShade: { value: new THREE.Color(PALETTES.light.shade) },
  uDark: { value: 0 },
  uDpr: { value: 1 },
};

const HEAD = /* glsl */ `
uniform vec3 uPaper;
uniform vec3 uInk;
uniform vec3 uShade;
uniform float uDark;
uniform float uDpr;
`;

const BODY = /* glsl */ `
#include <opaque_fragment>
{
  vec3 base = diffuseColor.rgb;
  const vec3 L = vec3(0.2126, 0.7152, 0.0722);
  float light = dot(gl_FragColor.rgb, L) / max(dot(base, L), 1e-4);
  vec2 sp = gl_FragCoord.xy / uDpr;
  float t1 = 1.0 - smoothstep(0.8, 0.84, light);
  float t2 = 1.0 - smoothstep(0.53, 0.57, light);
  vec3 mid = base * mix(vec3(0.86), uShade * 1.25, 0.22);
  vec3 deep = base * mix(vec3(0.62), uShade * 1.1, 0.4);
  vec3 col = mix(base, mid, t1);
  col = mix(col, deep, t2);
  // screentone
  vec2 r = mat2(0.7071, -0.7071, 0.7071, 0.7071) * sp / 5.0;
  float d = length(fract(r) - 0.5);
  float dark = clamp((0.84 - light) / 0.5, 0.0, 1.0);
  float rad = mix(0.1, 0.4, dark);
  float dots = (1.0 - smoothstep(rad - 0.07, rad + 0.07, d)) * t1;
  vec3 tone = mix(uInk, vec3(0.0), uDark);
  col = mix(col, tone, dots * mix(0.3, 0.5, uDark));
  gl_FragColor.rgb = col;
}
`;

export function celShade<T extends THREE.Material>(m: T): T {
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, MK);
    sh.fragmentShader = sh.fragmentShader.replace("void main() {", HEAD + "\nvoid main() {").replace("#include <opaque_fragment>", BODY);
  };
  m.customProgramCacheKey = () => "cel-v1";
  return m;
}

type Paintable = THREE.Material & { color: THREE.Color; emissive?: THREE.Color };
const registry = new Map<Paintable, { role: ColorRole; emissive: boolean }>();

export function paint<T extends Paintable>(m: T, role: ColorRole, opts: { emissive?: boolean; plain?: boolean } = {}): T {
  registry.set(m, { role, emissive: !!opts.emissive });
  m.color.copy(P[role]);
  if (opts.emissive && m.emissive) m.emissive.copy(P[role]);
  const filled = m instanceof THREE.MeshStandardMaterial || m instanceof THREE.MeshBasicMaterial;
  if (filled && !opts.plain) celShade(m);
  return m;
}

export function setPalette(name: ThemeName) {
  const pal = PALETTES[name];
  look.edgeFade = 0;
  look.fill = 1;
  look.dark = name === "dark";
  (Object.keys(P) as ColorRole[]).forEach((k) => P[k].set(pal[k]));
  MK.uPaper.value.set(pal.paper);
  MK.uInk.value.set(pal.ink);
  MK.uShade.value.set(pal.shade);
  MK.uDark.value = name === "dark" ? 1 : 0;
  registry.forEach(({ role, emissive }, m) => {
    m.color.copy(P[role]);
    if (emissive && m.emissive) m.emissive.copy(P[role]);
  });
}
