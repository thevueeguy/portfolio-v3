import * as THREE from "three";
import { PALETTES, type ColorRole, type ThemeName } from "@/worlds/rakugaki/lib/theme";

/**
 * Live colours for WebGL. Materials register the *role* they paint with,
 * so a theme switch repaints every object in place.
 */
export const P = Object.fromEntries(
  (Object.keys(PALETTES.light) as ColorRole[]).map((k) => [k, new THREE.Color(PALETTES.light[k])]),
) as Record<ColorRole, THREE.Color>;

/**
 * How a "built" object reads per theme. On cream paper the ink lines stay
 * strong; on black paper they're white gel pen, and fills sit a step back.
 */
export const look = { edgeFade: 0, fill: 1, dark: false };

/**
 * Marker rendering, shared by every filled material (DESIGN.md › Marker).
 * Light is turned into marker passes instead of smooth shading:
 *   lit faces    → one pass, with a few lanes of bare paper left as highlight
 *   turned away  → the same marker again, deeper and more saturated
 *   in shadow    → a third pass, plus fineliner hatching
 * Strokes run in parallel screen-space lanes; where lanes overlap the ink doubles up.
 */
export const MK = {
  uPaper: { value: new THREE.Color(PALETTES.light.paper) },
  uInk: { value: new THREE.Color(PALETTES.light.ink) },
  uDark: { value: 0 },
  uDpr: { value: 1 },
};

const HEAD = /* glsl */ `
uniform vec3 uPaper;
uniform vec3 uInk;
uniform float uDark;
uniform float uDpr;
float mkHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float mkNoise(float x) { float i = floor(x); float f = fract(x); return mix(mkHash(vec2(i, 0.0)), mkHash(vec2(i + 1.0, 0.0)), f * f * (3.0 - 2.0 * f)); }
`;

const BODY = /* glsl */ `
#include <opaque_fragment>
{
  vec3 base = diffuseColor.rgb;
  float lb = max(dot(base, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float light = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)) / lb;
  vec2 sp = gl_FragCoord.xy / uDpr;
  // parallel marker lanes on a slight diagonal, each with a wavering edge
  float across = dot(sp, vec2(-0.38, 0.925));
  float along = dot(sp, vec2(0.925, 0.38));
  float lane = across / 22.0;
  float w = (mkNoise(along * 0.02 + floor(lane) * 7.31) - 0.5) * 0.45;
  float f = fract(lane + w);
  float id = floor(lane + w);
  float j = mkHash(vec2(id, 2.3));
  float seam = smoothstep(0.84, 0.95, f) * (1.0 - smoothstep(0.95, 1.0, f));
  float body = 0.97 + 0.03 * sin(f * 3.14159);
  float bare = step(0.78, j) * smoothstep(0.95, 1.02, light) * (1.0 - smoothstep(0.5, 0.62, f)) * mix(1.0, 0.55, uDark);
  float c2 = 1.0 - smoothstep(0.73, 0.77, light + (j - 0.5) * 0.08);
  float c3 = 1.0 - smoothstep(0.47, 0.5, light + (j - 0.5) * 0.06);
  vec3 m1 = base * body;
  vec3 m2 = base * mix(vec3(1.0), base, 0.6) * 0.84;
  vec3 m3 = m2 * 0.58;
  vec3 hi = mix(uPaper, mix(base, vec3(1.0), 0.3), uDark);
  vec3 col = mix(m1, hi, bare);
  col = mix(col, m2, c2);
  col = mix(col, m3, c3);
  col *= 1.0 - seam * mix(0.15, 0.06, uDark);
  float h = fract(dot(sp, vec2(0.7071, -0.7071)) / 5.5);
  float hatch = (1.0 - smoothstep(0.06, 0.2, h)) * c3;
  col = mix(col, uInk, hatch * 0.6);
  gl_FragColor.rgb = col;
}
`;

export function markerize<T extends THREE.Material>(m: T): T {
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, MK);
    sh.fragmentShader = sh.fragmentShader.replace("void main() {", HEAD + "\nvoid main() {").replace("#include <opaque_fragment>", BODY);
  };
  m.customProgramCacheKey = () => "marker-v1";
  return m;
}

type Paintable = THREE.Material & { color: THREE.Color; emissive?: THREE.Color };
const registry = new Map<Paintable, { role: ColorRole; emissive: boolean }>();

export function paint<T extends Paintable>(m: T, role: ColorRole, opts: { emissive?: boolean; plain?: boolean } = {}): T {
  registry.set(m, { role, emissive: !!opts.emissive });
  m.color.copy(P[role]);
  if (opts.emissive && m.emissive) m.emissive.copy(P[role]);
  const filled = m instanceof THREE.MeshStandardMaterial || m instanceof THREE.MeshBasicMaterial;
  if (filled && !opts.plain) markerize(m);
  return m;
}

export function setPalette(name: ThemeName) {
  const pal = PALETTES[name];
  look.edgeFade = 0;
  look.fill = name === "dark" ? 0.92 : 1;
  look.dark = name === "dark";
  (Object.keys(P) as ColorRole[]).forEach((k) => P[k].set(pal[k]));
  MK.uPaper.value.set(pal.paper);
  MK.uInk.value.set(pal.ink);
  MK.uDark.value = name === "dark" ? 1 : 0;
  registry.forEach(({ role, emissive }, m) => {
    m.color.copy(P[role]);
    if (emissive && m.emissive) m.emissive.copy(P[role]);
  });
}
