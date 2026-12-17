import type { WorldId } from "./worlds";

/**
 * A still picture of a 3D object, for browsers that can't draw WebGL.
 * Rendered from the real scene (scripts/stills.cjs), one per world, object and theme.
 */
export default function StageStill({ world, kind, theme }: { world: WorldId; kind: string; theme: "light" | "dark" }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/stills/${world}/${kind}-${theme}.webp`}
      alt=""
      aria-hidden
      decoding="async"
      loading="lazy"
      draggable={false}
      className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none"
    />
  );
}
