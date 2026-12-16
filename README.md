# Interfaces that feel alive

The portfolio of **Sharad Kushwah**, Senior Frontend Engineer at Sense.

Every interface is a stack of layers: grid, layout, components, type, interaction. So is a marker illustration: pencil underdrawing, marker colour, fineliner ink. This site is drawn that way, with an anime-inspired day and night theme. Its 3D objects start as a blue-pencil sketch and get coloured in and inked as you scroll, and each one reacts to your pointer in a way that acts out the work it represents.

![Hero, Hiru (day) theme: the five interface layers, exploded](docs/screenshots/hero-day.jpg)

## What's on the page

| Section | Object | What your pointer does |
|---|---|---|
| **Hero** | An interface exploded into five layers | Lifts the layer under the pointer and lights up its name. Scrolling assembles the layers into one screen. |
| **01 Work: Genesis design system** | A grid of component tiles | Knocks tiles off the grid; springs snap them back into line. |
| **01 Work: Kloudspot refactor** | A timeline of frames | The pointer is the refactor: heavy before it, light after it. |
| **01 Work: AI agent interfaces** | A shared board with cursors | Streams follow you, each at its own latency, like live execution state over SSE. |
| **02 Skills** | Skills as a stack of cards | Pulls the card under the pointer out of the pile. |
| **04 Contact** | A torii gate in front of a rising sun, with sakura petals | Petals scatter like a gust of wind; the gate turns toward you. |

<table>
  <tr>
    <td><img src="docs/screenshots/work-design-system.jpg" alt="Genesis design system tiles" /></td>
    <td><img src="docs/screenshots/work-refactor.jpg" alt="Kloudspot refactor frame timeline" /></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/layers.jpg" alt="Skills organised by the five layers" /></td>
    <td><img src="docs/screenshots/work-agents-night.jpg" alt="AI agent interfaces, Yoru (night) theme" /></td>
  </tr>
</table>

## A marker illustration, in two sketchbooks

**Hiru 昼** (day) is cream sketchbook paper with alcohol markers and fineliner ink. **Yoru 夜** (night) is black paper with opaque paint markers and white gel pen.

- The 3D objects are shaded like marker drawings: diagonal strokes with darker seams where they overlap, a deeper second pass on faces in shadow, cross-hatching in the darkest spots, and real-width ink outlines.
- Behind each object sits a block of marker colour, built from overlapping strokes.
- Cards are ink-outlined sheets with hand-cut corners and flat offset shadows; buttons are stickers you press flat; stats are sticky notes; work cards are held on with washi tape.
- Headlines are set in Bricolage Grotesque, with one word hand-lettered in Shantell Sans on a highlighter swipe. Japanese section names add the anime flavour.

The site follows your system setting until you pick a theme with the toggle, and then remembers your choice. Switching recolours every 3D material in place, without a reload.

<table>
  <tr>
    <td><img src="docs/screenshots/hero-night.jpg" alt="Hero, Yoru (night) theme" /></td>
    <td><img src="docs/screenshots/contact-night.jpg" alt="Contact torii, Yoru (night) theme" /></td>
  </tr>
</table>

## Designed for phones too

On phones the links move to a thumb-reach dock at the bottom, the stages sit above their text, and with no mouse each 3D object plays its interaction by itself until you touch it. All sizes come from one set of mobile-first CSS variables.

<p align="center">
  <img src="docs/screenshots/mobile-day.jpg" alt="Mobile, day theme" width="260" />
  <img src="docs/screenshots/mobile-night.jpg" alt="Mobile, night theme" width="260" />
</p>

## Stack

Next.js 16 (static export) · React 19 · TypeScript · Tailwind CSS 4 · three.js with React Three Fiber and drei · Lenis

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
npm run lint
```

## Edit the content

There's no CMS or database. Every word lives in typed files in `src/content/`:

| File | What it holds |
|---|---|
| `profile.ts` | Name, role, tagline, email, socials, about text |
| `projects.ts` | The three main projects (each picks its 3D object) and the "Also built" list |
| `experience.ts` | Roles, plus recognition and education |
| `skills.ts` | Skills, grouped by the five interface layers |

Every number on the site is quoted from the résumé (`public/Sharad_Resume.pdf`). None is estimated.

## How it's built

```
src/
  content/        ← the words (typed, no CMS)
  three/          ← 3D objects, all built from one "layer slab" material
    primitives    ← Slab, pencil→inked material, responsive camera, pointer→plane raycast
    palette       ← live theme colours + the marker shader patch (strokes, passes, hatching)
    ink           ← fineliner edges: real line widths that overshoot each corner
    HeroStack     ← 00: exploded interface; scroll assembles it, pointer inspects a layer
    SystemGrid    ← design system: pointer knocks tiles off-grid, springs snap them back
    FrameBudget   ← refactor: pointer splits the timeline into before and after
    SyncCursors   ← real time: cursors follow you at different latencies
    Torii         ← contact: a gate rises before the sun; the pointer is a gust through the petals
  components/
    Scene         ← ONE fixed WebGL canvas; every object is a drei <View> in its DOM slot
    Stage3D       ← a DOM slot for a 3D object, with an optional marker swatch behind it
    MarkerSwatch  ← a block of marker colour made of overlapping strokes
    ThemeToggle   ← 昼 Hiru / 夜 Yoru switch, synced with the OS setting
    LayerStack    ← skills cards with a Gaussian "pull from the pile" hover
    MobileDock    ← phone navigation at thumb reach, highlights the current section
    ScrollProgress← marker reading-progress line under the nav
  lib/            ← pointer store, scroll progress, tiny signal store, theme tokens
```

The design rules (colours, type, size tokens, mobile, motion) are in [`DESIGN.md`](DESIGN.md).

**Performance**
- One WebGL context for the whole page, however many objects it shows.
- Pointer and scroll values are read inside the render loop, so React doesn't re-render every frame.
- All smoothing is frame-rate independent.
- `prefers-reduced-motion` turns off smooth scrolling and idle loops. Objects appear already built.

## Contact

[sharadrkushwah@gmail.com](mailto:sharadrkushwah@gmail.com) · [LinkedIn](https://www.linkedin.com/in/sharad-kushwah/) · [X](https://x.com/sharadrkushwah)
