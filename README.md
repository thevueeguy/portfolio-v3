# Interfaces that feel alive

The portfolio of **Sharad Kushwah**, Senior Frontend Engineer at Sense. Live at **[sharad.space](https://sharad.space)**.

Every interface is a stack of layers: grid, layout, components, type, interaction. The site tells that story in five scenes, each with a 3D object your pointer can play with. You can read it in **three worlds**. Switch between them from the corner of any page. Each world has its own type, colour and 3D treatment, a day and a night theme, and its own original music:

| World | Address | Look | Music |
|---|---|---|---|
| **Sora 空** (default) | `/` | Soft sky gradients, frosted glass, serif italics | *Wide Sky Étude*: solo piano |
| **Rakugaki 落書き** | `/rakugaki/` | A sketchbook in marker strokes and hand lettering | *Margin Doodles*: lo-fi keys, tape wobble, record dust |
| **Hanabi 花火** | `/hanabi/` | Anime episodes: ink, blood red, festival orange, fireworks | *Ember Festival*: taiko, shamisen, koto, bamboo flute, strings |

![The three worlds side by side: Sora, Rakugaki and Hanabi](docs/screenshots/worlds.jpg)

## Switching worlds, and the music

<img align="right" width="300" src="docs/screenshots/world-menu.jpg" alt="The world menu in the corner dock" />

- **The corner dock** on every page has the sound switch and the world menu. It takes the shape of the world it is in.
- **Switching** draws the next world out of the corner in its colours, with its seal stamped in the middle.
- **Your choice is remembered:** `/` takes you back to the world you picked. A first visit, or a shared link, starts in Sora.
- **The music is composed in code.** It is played live by a small Web Audio sequencer, with synthesised piano, electric piano, plucked strings, flute and drums. Nothing is a recording, and there are no audio files to download. Small seeded variations keep each loop from repeating exactly.
- **Sound is on by default.** Browsers only allow sound after a tap, click or key press, so the music starts on your first one. Until then the sound button pulses. One button turns the music and the effects off, and the site remembers. Music pauses while the tab is hidden.

<br clear="right" />

## Hanabi, the anime world

Hanabi tells the story like an anime. It opens on a title card, every section is an episode, the work is drawn in manga panels, and it ends on the "next episode" preview. It has its own day and night: **Hiru 昼**, washi paper and blood red, and **Yoru 夜**, a summer-festival night with lanterns and fireworks.

![Hanabi, Hiru (day) theme: the five interface layers in front of a red sun](docs/screenshots/hero-day.jpg)

### What's on the page

The same five scenes appear in every world. These are their Hanabi names.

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

### Day and night

- **Hiru 昼** (day): washi paper, sumi ink, blood red and festival orange. Red sun, gold mist, unlit lanterns and drifting sakura petals.
- **Yoru 夜** (night): a fireworks festival. Lanterns glow and fireworks burst behind the page (click any empty spot of the sky to launch one), and a full moon replaces the sun.
- **The 3D objects** are cel-shaded in three hard tones, with violet shadows, screentone dots and real-width ink outlines.
- **Everything is a cut:**
  - headline words are sliced by a blade;
  - content arrives as a smear frame;
  - switching day and night is a full-screen scene wipe with 昼 or 夜 stamped in the middle.
- **Type:** Anton for poster headlines, Zen Kaku Gothic New for body text, Yuji Syuku brush calligraphy for seals and kanji, Dela Gothic One for katakana sound effects.

The site follows your system setting until you pick day or night with the 昼/夜 toggle, and then remembers your choice. Sora and Rakugaki have their own day and night (Hiru and Yoru) too.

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

### Sound effects and secrets

- **Sound effects** play along with the music and use the same sound switch. Every sound is synthesised in the browser:
  - a wood-block tick on hover;
  - a drawn blade on every button;
  - a wind chime for day;
  - fireworks whistles and booms at night.
- **Seven treasures (七宝)** are hidden in the artwork. Find them all for a fireworks finale.
- There are a few more secrets. Try a famous cheat code, or type a Japanese word for fireworks.

## Designed for phones too

On phones the links move to a dock at thumb height (in Hanabi, with kanji for icons), and the world dock sits just above it. The opening scene is laid out to fit one screen, and with no mouse each 3D object plays its interaction by itself until you touch it. All sizes come from one set of mobile-first CSS variables.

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
  content/        ← the words (typed, no CMS), shared by all three worlds
  app/
    (sora)/       ← "/"           root layout: Sora's fonts and pre-paint scripts
    (rakugaki)/   ← "/rakugaki/"  its own root layout, so its CSS loads only there
    (hanabi)/     ← "/hanabi/"
  shared/
    worlds        ← the three worlds: names, seals, paths, how "/" returns you to yours
    WorldDock     ← the corner dock: sound switch, world menu, the wipe between worlds
    audio/
      core        ← one audio graph (music + effects + reverb), the sound switch, first-tap start
      music       ← the step sequencer, note banks, seeded variation
      instruments ← piano, electric piano, bass, plucked strings, flute, strings, drums
      tracks/     ← sora (piano), rakugaki (lo-fi), hanabi (festival): the compositions
  worlds/
    sora/  rakugaki/   ← the first two designs, kept whole: components, three, lib, styles
    hanabi/            ← the anime world, laid out below
hanabi/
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
    LayerStack    ← the five forms, with a Gaussian "step forward" hover
    MobileDock    ← phone navigation at thumb height, kanji icons
  lib/            ← pointer, scroll progress, signal store, theme, sound effects, fx events
  styles.css      ← Hanabi's tokens and components
```

The design rules (colours, type, size tokens, mobile, motion) are in [`DESIGN.md`](DESIGN.md).

**Performance**
- Each world is its own page, so a visitor downloads one world's CSS, fonts, 3D and music, not all three.
- One WebGL context for the whole page, however many objects it shows.
- Pointer and scroll values are read inside the render loop, so React doesn't re-render every frame.
- All smoothing is frame-rate independent.
- The fireworks canvas and the music pause when the tab is hidden. Phones get fewer rockets.
- Instrument notes are rendered once, on first use, so a note is just a buffer playing.
- `prefers-reduced-motion` turns off the intro, fireworks, wipes, smooth scrolling and idle loops. Objects appear already built.

## Earlier versions

This is the third version of my portfolio.

| Version | Repository | Built with | Status |
|---|---|---|---|
| v1 | [`sharad-kushwah-portfolio`](https://github.com/thevueeguy/sharad-kushwah-portfolio) | Next.js 14 (Pages Router), Sanity CMS, Framer Motion, a 3D Earth | Previous site, [sharad.pro](https://sharad.pro) |
| v2 | `portfolio-v2` (private) | Next.js 16, React 19, Tailwind CSS 4, Motion, visx charts | A rewrite that was never launched |
| **v3** (this one) | `portfolio-v3` | Next.js 16 static export, three.js, Web Audio; no CMS | **Current**, [sharad.space](https://sharad.space) |

v3 keeps v2's idea of typed content files and drops v1's CMS: the site has no backend at all.

## Contact

[sharadrkushwah@gmail.com](mailto:sharadrkushwah@gmail.com) · [LinkedIn](https://www.linkedin.com/in/sharad-kushwah/) · [X](https://x.com/sharadrkushwah)
