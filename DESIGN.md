# Design language

## Three worlds, one story

The portfolio can be read in three worlds. The words, the five scenes and the 3D objects are the same in all three; each world gives them its own type, colour, surfaces, transitions and music. A dock in the bottom-right corner of every page switches world and turns the sound on or off (`src/shared/WorldDock.tsx`).

| World | Address | Look | Music (composed in code, `src/shared/audio/tracks/`) |
|---|---|---|---|
| **Rakugaki 落書き** (default) | `/` | A sketchbook: marker strokes, hand lettering (Shantell Sans), inked offset shadows | *Margin Doodles*: lo-fi electric piano, soft kit, tape wobble and record dust, 80 bpm |
| **Sora 空** | `/sora/` | Soft sky gradients, frosted glass, Bricolage Grotesque with Instrument Serif italics | *Wide Sky Étude*: solo piano, 66 bpm, D major |
| **Hanabi 花火** | `/hanabi/` | Anime episodes: washi, sumi ink, blood red, festival orange and fireworks | *Ember Festival*: taiko, shamisen, koto, bamboo flute and strings, 96 bpm, D minor |

- **The dock takes each world's shape.** It is round glass in Sora, a hand-drawn box in Rakugaki and a hard-cut panel with a blood-red shadow in Hanabi. It uses only the tokens every world defines: `--paper`, `--card`, `--ink`, `--ink-soft` and `--line`.
- **Switching** draws a circle out of the corner in the next world's colours with its seal (空, 描 or 火) stamped in the middle. The new page opens by drawing the circle back into the corner.
- **Rakugaki is the front door.** It reads as clearly as Sora and is far more memorable; Sora's glass and gradients look like many developer sites at first glance. The old `/rakugaki/` address redirects to `/`.
- **The choice is remembered.** `/` sends a returning visitor to the world they chose. A first visit, or a shared link, starts in Rakugaki.
- **Sound is one switch** for music and effects. It is off until the visitor turns it on: someone opening the site at work should never be surprised by music. Until they choose, the button pulses a few times as an invitation, then rests. The choice is remembered; with sound on, a later visit starts the music on the first tap, click or key press, because browsers only allow audio after one. Music pauses while the tab is hidden and fades on every change.
- **Work is told as cases.** Every piece reads problem → what I did → what changed. A stat appears only when it is a result, never a topic, and each number comes from the résumé or Pahunch's published data. Open-source work shows a screenshot; private company work is acted out by a 3D scene.
- **The text never depends on the 3D.** Without WebGL, each stage shows a still image of its object (`public/stills/`, rendered by `scripts/stills.cjs`), and an error boundary keeps a failed canvas from taking the page with it. three.js itself loads on demand.
- **Readable on colour.** Text on Sora's gradient uses `--on-grad` (dark in both themes), and pink text uses `--signal-ink`, which passes 4.5:1 on paper.
- **Day and night are labelled in words.** The toggles say Day and Night, with 昼 and 夜 as the mark.
- **The dock gets out of the way.** On desktop it folds to two round buttons once you scroll, and opens again on hover or focus. On phones it sits beside the bottom navigation (`--world-dock-w`), and every page leaves room for it at the end.
- **Each world is its own page with its own root layout** (`src/app/(sora)`, `(rakugaki)`, `(hanabi)`). Each world's CSS, fonts and 3D load only on its own page.

### 3D surfaces take the page's colours

No 3D surface is neutral white or grey. Each world's built surfaces (`card`) take a tint from that world's paper: its complement, or a deeper shade of it. Raised and over-budget parts use the world's accents, never white.

| World | Built surface, day / night | Raised parts, day / night | Why |
|---|---|---|---|
| **Rakugaki** | `#8CC8F5` sky-blue marker / `#2F6FB0` | `sun` and `signal`, the highlighter pens | Blue is the complement of the warm cream paper. The torii's top beam at night is an indigo marker (`#3D3C8C`), not grey. |
| **Sora** | `#93ABFF` periwinkle / `#2D2474` indigo | `lift`: `#17123D` navy / `#FFD447` sun | Periwinkle is the sky against peach paper. At night the objects are solid indigo with lavender edges (`edge`, `#A898FF`) instead of glass, and what's raised lights up in sun yellow. |
| **Hanabi** | `#F7D592` kinari / `#1D2147` | `signal` blood red and `sun` orange | Kinari, unbleached silk, is a shade warmer than the washi, so objects sit on the page like cut card and the sumi outlines do the drawing. |

The values live in each world's `lib/theme.ts`; `edge` and `lift` are 3D-only roles. The scenes use ACES tone mapping, which greys out pale colours, so choose a base colour by how it renders, not by its hex: Sora's `#93ABFF` shows as about `#A7B6DF`. After changing one, re-render `public/stills/` and `public/og/`.

The rest of this document describes **Hanabi**, the newest world. Sora and Rakugaki are kept as they were designed, under `src/worlds/sora` and `src/worlds/rakugaki`.

## Hanabi: an anime, told in episodes

The site is told like an anime. It opens on a title card, every section is an episode (第壱話 … 第肆話), the work is drawn in manga panels, and the last section is the "next episode" preview (次回予告). It has two worlds:

- **Day (昼)**: washi paper, sumi ink, blood red and festival orange.
- **Night (夜)**: a summer-festival night with lanterns lit and fireworks over the page.

Every motif is original: traditional patterns (seigaiha waves, ichimatsu checks), brush ensō, hanko seals, lanterns, a torii, a fox mask. None of it is taken from any particular series.

### Principles

1. **Layers.** Every interface is a stack of layers: grid, layout, components, type, interaction. The hero is an interface exploded into those five layers, and it comes together as you scroll. Skills are the same five layers, as five "forms" (壱ノ型 … 伍ノ型).
2. **The pointer is a verb.** Each 3D object acts out the work it stands for:
   - tiles snap back into a design system;
   - frames get lighter past your pointer;
   - live streams follow you at their own pace;
   - petals scatter from the torii like a gust.
3. **Blood red means live.** `--blood` marks what's active or interactive: cut words, the hovered layer, the current episode, button faces, focus. Orange is its partner.
4. **Every transition is a cut.**
   - Headline words are sliced by a blade (`.cut`).
   - Content arrives as a smear frame that snaps into place (`.reveal`).
   - Switching day and night is a full-screen scene wipe with the kanji stamped in the middle.
5. **Motion rests.** Springs settle and stop. With reduced motion there is no intro, no fireworks, no wipes and no idle loops, and 3D objects appear already built.

### Colour: two worlds, the same roles

| Role | Day 昼 | Night 夜 | Used for |
|---|---|---|---|
| `--paper` | `#f1e6d0` washi | `#0a0a14` night sky | page |
| `--card` | `#fbf6ea` | `#14142a` | panels |
| `--ink` | `#15100e` sumi | `#f6eedd` chalk | type, borders |
| `--blood` | `#c8102e` | `#ff2e4d` | live, cut words, seals |
| `--orange` | `#ff6b00` | `#ff8a1f` | festival accent |
| `--gold` | `#d9a441` | `#ffc857` | mist bands, episode labels |
| `--ai` | `#2d4e8a` indigo | `#58c4f0` | waves, 3D underdrawing |

The 3D palettes live in `src/worlds/hanabi/lib/theme.ts` and must stay in sync. They add `orb` and `rays`: the disc behind the torii is an orange sun by day and a full moon by night.

### Type

- **Anton**: poster headlines, buttons and numbers, always uppercase.
- **Zen Kaku Gothic New**: body text.
- **Yuji Syuku**: brush calligraphy for seals, watermark kanji and "つづく…".
- **Dela Gothic One**: heavy katakana sound effects (ガシャン, シュン, ザワザワ) and kanji labels.
- **Shippori Mincho B1**: episode labels (`.ep`).

The Japanese fonts ship as unicode-range slices, so a visitor only downloads the glyphs on the page.

### Pieces (`src/worlds/hanabi/styles.css`, `components/art/`)

**Surfaces and type**
- `.panel`: a manga panel, with a 3px ink frame and a hard offset shadow (`--panel-shadow`).
- `.narr` / `.narr-box`: narration boxes.
- `.ep`: an episode label.
- `.tate`: a vertical kanji tag.
- `.kanji-mark`: a dry-brush watermark.
- `.sfx`: katakana sound effects.

**Patterns and marks**
- `.speedlines`: concentration lines.
- `.speedlines-h`: horizontal speed lines.
- `.halftone`: screentone.
- `.seigaiha` and `.ichimatsu`: traditional patterns.
- `.seal`: a hanko seal.
- `.chip`: an ofuda-style label.

**Buttons**
- `.btn`, `.btn-ink`: slanted blades with a glint that runs along them on hover and a hard shadow that presses flat.

**Artworks**
- `Wave`: breaking waves.
- `Enso`: a brush circle that paints itself in.
- `Lanterns`: chōchin that sway, and glow at night.
- `Celestial`: the sun or moon.
- `Kasumi`: mist bands.
- `SakuraBranch`: a branch that inks itself in, then blooms.
- `Kitsune`: a fox mask.
- `Seal`: a hanko seal.

**3D** (`src/worlds/hanabi/three/palette.ts`): every filled material is cel-shaded in three hard tones. Shadows lean violet and carry 45° screentone dots, and edges are real-width ink lines (`ink.tsx`).

### Effects, sound and secrets (`src/worlds/hanabi/components/fx/`, `lib/`)

- **SkyFX**: one canvas behind the content.
  - Night: a fireworks festival (peony, chrysanthemum, ring and willow bursts). Click any empty spot of the night sky to launch your own.
  - Day: drifting sakura petals.
  - Both: draws katana slashes and treasure sparkles.
- **Intro**: the opening title card, once per visit. CSS runs it, so it can't get stuck, and a click, key or scroll skips it.
- **Sound effects** (`lib/sound.ts`): every sound is synthesised with Web Audio, with no files to download. They share the page's audio graph and the corner sound switch with the music.
  - a wood-block tick on hover;
  - a drawn blade on button press;
  - a wind chime for day;
  - fireworks whistles and booms at night;
  - taiko for big moments.
- **Seven treasures (七宝)**: seven small gems are hidden in the artwork, at the hero waves, a work panel, the side stories, the five forms, the sakura branch, the torii and the fox mask. Finding one shows a toast and fills the pouch in the corner. Finding all seven sets off a fireworks finale. Progress is saved in `localStorage`.
- **Other secrets**:
  - ↑ ↑ ↓ ↓ ← → ← → B A: awakening (覚醒);
  - type "hanabi" for a volley of fireworks;
  - double-click anywhere for a katana slash;
  - a message in the console.

### Global size tokens (mobile first)

Every size is a CSS variable in `:root`, switched once at 768px:
- layout: `--gutter`, `--nav-h`, `--dock-h`, `--section-y`;
- shadows: `--shadow-x`, `--shadow-y`;
- the slant on blades: `--cut`;
- type: `--fs-hero … --fs-tiny`;
- 3D stages: `--stage-hero`, `--stage-work`, `--stage-contact`;
- hero scenery: `--wave-h`, `--lantern-h`.

Tailwind exposes the type sizes as `text-hero`, `text-h2` and so on. Custom classes sit in `@layer components`, so utilities can always override them.

### Phone

- The links move to a **bottom dock** at thumb height, with kanji for icons (作 技 歩 連). The current episode is cut in red.
- The hero stacks the title above the stage, and the 3D stage takes whatever height is left, so the whole opening scene fits one screen.
- With no mouse, each 3D object plays its interaction by itself until you touch it.
- Case studies show the problem and the result; "How I did it" folds behind a tap (a native `<details>`).
- Recognition and side projects become sideways rails (`.phone-rail`) instead of tall stacks.
- `main` clips horizontal overflow, so content waiting to slide in can never widen the page.
