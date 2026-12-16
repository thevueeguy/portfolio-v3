# Interfaces that feel alive

The portfolio of **Sharad Kushwah**, Senior Frontend Engineer at Sense.

Every interface is a stack of layers: grid, layout, components, type, interaction. This site tells that story like an anime. It opens on a title card, every section is an episode, the work is drawn in manga panels, and it ends on the "next episode" preview. It comes in two worlds: **Hiru 昼**, washi paper and blood red by day, and **Yoru 夜**, a summer-festival night with lanterns and fireworks.

![Hero, Hiru (day) theme: the five interface layers in front of a red sun](docs/screenshots/hero-day.jpg)

## What's on the page

| Episode | Object | What your pointer does |
|---|---|---|
| **第壱話 · Opening** | An interface exploded into five layers, in front of the sun (or moon) | Lifts the layer under the pointer and lights up its name. Scrolling assembles the layers into one screen. |
| **第弐話 · Work: Genesis design system** | A grid of component tiles | Knocks tiles off the grid; springs snap them back into line. |
| **第弐話 · Work: Kloudspot refactor** | A timeline of frames | The pointer is the refactor: heavy before it, light after it. |
| **第弐話 · Work: AI agent interfaces** | A shared board with cursors | Streams follow you, each at its own latency, like live execution state over SSE. |
| **第参話 · Techniques** | Skills as five forms (壱ノ型 … 伍ノ型) | The form under the pointer steps forward and a blade flashes across it. |
| **第肆話 · The path** | An ink line through the years, with seals | Roles and honours stamp in as you scroll. |
| **次回予告 · Next episode** | A torii in front of the sun, or the moon at night | Sakura petals scatter like a gust of wind; the gate turns toward you. |

<table>
  <tr>
    <td><img src="docs/screenshots/work-design-system.jpg" alt="Genesis design system tiles, as a manga panel" /></td>
    <td><img src="docs/screenshots/work-refactor.jpg" alt="Kloudspot refactor frame timeline" /></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/layers.jpg" alt="Character profile and the five forms" /></td>
    <td><img src="docs/screenshots/journey.jpg" alt="The path: roles on an ink timeline" /></td>
  </tr>
</table>

## Two worlds

- **Hiru 昼** (day): washi paper, sumi ink, blood red and festival orange. Red sun, gold mist, unlit lanterns and drifting sakura petals.
- **Yoru 夜** (night): a fireworks festival. Lanterns glow and fireworks burst behind the page (click any empty spot of the sky to launch one), and a full moon replaces the sun.
- **The 3D objects** are cel-shaded in three hard tones, with violet shadows, screentone dots and real-width ink outlines.
- **Everything is a cut:**
  - headline words are sliced by a blade;
  - content arrives as a smear frame;
  - switching day and night is a full-screen scene wipe with 昼 or 夜 stamped in the middle.
- **Type:** Anton for poster headlines, Zen Kaku Gothic New for body text, Yuji Syuku brush calligraphy for seals and kanji, Dela Gothic One for katakana sound effects.

The site follows your system setting until you pick a world with the 昼/夜 toggle, and then remembers your choice.

<table>
  <tr>
    <td><img src="docs/screenshots/hero-night.jpg" alt="Hero, Yoru (night) theme, with lanterns, moon and fireworks" /></td>
    <td><img src="docs/screenshots/contact-night.jpg" alt="Next episode: the torii under the moon" /></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/intro.jpg" alt="The opening title card" /></td>
    <td><img src="docs/screenshots/work-agents-night.jpg" alt="AI agent interfaces, Yoru (night) theme" /></td>
  </tr>
</table>

## Sound and secrets

- **Sound is off by default.** The 音 toggle turns it on. Every sound is synthesised in the browser:
  - a wood-block tick on hover;
  - a drawn blade on every button;
  - a wind chime for day;
  - fireworks whistles and booms at night.
- **Seven treasures (七宝)** are hidden in the artwork. Find them all for a fireworks finale.
- There are a few more secrets. Try a famous cheat code, or type a Japanese word for fireworks.

## Designed for phones too

On phones the links move to a dock at thumb height, with kanji for icons. The opening scene is laid out to fit one screen, and with no mouse each 3D object plays its interaction by itself until you touch it. All sizes come from one set of mobile-first CSS variables.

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
| `projects.ts` | The three main projects (each picks its 3D object) and the side stories |
| `experience.ts` | Roles, plus recognition and education |
| `skills.ts` | Skills, grouped by the five interface layers |

Every number on the site is quoted from the résumé (`public/Sharad_Resume.pdf`). None is estimated.

## How it's built

```
src/
  content/        ← the words (typed, no CMS)
  three/          ← 3D objects, all built from one "layer slab" material
    primitives    ← Slab, pencil→inked material, responsive camera, pointer→plane raycast
    palette       ← live theme colours + the cel shader (three tones, violet shadows, screentone)
    ink           ← real-width ink edges that overshoot each corner
    HeroStack     ← opening: exploded interface; scroll assembles it, pointer inspects a layer
    SystemGrid    ← design system: pointer knocks tiles off-grid, springs snap them back
    FrameBudget   ← refactor: pointer splits the timeline into before and after
    SyncCursors   ← real time: cursors follow you at different latencies
    Torii         ← next episode: a gate before the sun (or moon); the pointer is a gust
  components/
    Scene         ← ONE fixed WebGL canvas; every object is a drei <View> in its DOM slot
    Stage3D       ← a DOM slot for a 3D object, with artwork drawn behind it
    art/          ← Wave, Enso, Lanterns, Celestial, Kasumi, SakuraBranch, Kitsune, Seal
    fx/           ← SkyFX (fireworks/petals), Intro, Gem + TreasureHUD, EasterEggs
    Cut           ← a headline word sliced by a blade
    ThemeToggle   ← 昼/夜 switch with the scene-wipe transition, synced with the OS setting
    SoundToggle   ← 音: sound on or off (off by default)
    LayerStack    ← the five forms, with a Gaussian "step forward" hover
    MobileDock    ← phone navigation at thumb height, kanji icons
  lib/            ← pointer, scroll progress, signal store, theme, Web Audio synth, fx events
```

The design rules (colours, type, size tokens, mobile, motion) are in [`DESIGN.md`](DESIGN.md).

**Performance**
- One WebGL context for the whole page, however many objects it shows.
- Pointer and scroll values are read inside the render loop, so React doesn't re-render every frame.
- All smoothing is frame-rate independent.
- The fireworks canvas pauses when the tab is hidden and launches fewer rockets on phones.
- `prefers-reduced-motion` turns off the intro, fireworks, wipes, smooth scrolling and idle loops. Objects appear already built.

## Contact

[sharadrkushwah@gmail.com](mailto:sharadrkushwah@gmail.com) · [LinkedIn](https://www.linkedin.com/in/sharad-kushwah/) · [X](https://x.com/sharadrkushwah)
