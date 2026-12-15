# Portfolio: "Built in layers"

A UI-heavy personal portfolio with 3D objects that build themselves as you scroll and react to your pointer **in ways that mean something**. No CMS, no database: all content lives in typed files.

- **Concept and design rules:** [`DESIGN.md`](./DESIGN.md). Read it before changing anything visual.
- **Stack:** Next.js 16 (static export) · React 19 · TypeScript · Tailwind v4 · Three.js via React Three Fiber + drei · Lenis smooth scroll.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out, deployable to any static host
```

## Make it yours

Everything you'll edit is in `src/content/`:

| File | What |
|---|---|
| `profile.ts` | Name, role, tagline, email, socials, about text, timezone |
| `projects.ts` | Selected work; `object` picks which 3D object represents each project |
| `experience.ts` | Roles |
| `skills.ts` | Skills, grouped by the five interface layers |

Content comes from the previous portfolio (`portfolio-v2`) and the GitHub profile README. Every number is quoted from the résumé. The résumé itself lives at `public/Sharad_Resume.pdf`.

## How it's built

```
src/
  content/        ← your words (typed, no CMS)
  three/          ← 3D objects, all built from one "layer slab" material
    primitives    ← Slab, blueprint→built material, responsive camera, pointer→plane raycast
    HeroStack     ← 00: exploded interface; scroll assembles it, pointer inspects a layer
    SystemGrid    ← design system: pointer knocks tiles off-grid, springs snap them back
    FrameBudget   ← performance: pointer = deploy; janky frames before, smooth after
    SyncCursors   ← realtime: collaborators follow you at different latencies
    Portal        ← contact: slabs assemble into a door that faces you
  components/
    Scene         ← ONE fixed WebGL canvas; every object is a drei <View> in its DOM slot
    Stage3D       ← a DOM slot for a 3D object
    LayerStack    ← skills cards with a Gaussian "pull from the pile" hover
    BuildHud      ← scroll progress as build status (drafting → shipped)
    Scramble      ← mono labels decode into place
  lib/            ← pointer store, scroll progress, tiny signal store, colour tokens
```

**Performance notes**
- A single WebGL context for the whole page, no matter how many objects.
- Pointer and scroll values are read inside the render loop; React doesn't re-render per frame.
- All smoothing is frame-rate independent (`damp`).
- `prefers-reduced-motion` turns off smooth scrolling, idle loops and text scrambling. Objects show up already built.
