# Design language: an anime, told in episodes

The site is told like an anime. It opens on a title card, every section is an episode (第壱話 … 第肆話), the work is drawn in manga panels, and the last section is the "next episode" preview (次回予告). It has two worlds:

- **Hiru 昼** (day): washi paper, sumi ink, blood red and festival orange.
- **Yoru 夜** (night): a summer-festival night with lanterns lit and fireworks over the page.

Every motif is original: traditional patterns (seigaiha waves, ichimatsu checks), brush ensō, hanko seals, lanterns, a torii, a fox mask. None of it is taken from any particular series.

## Principles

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

## Colour: two worlds, the same roles

| Role | Hiru 昼 | Yoru 夜 | Used for |
|---|---|---|---|
| `--paper` | `#f1e6d0` washi | `#0a0a14` night sky | page |
| `--card` | `#fbf6ea` | `#14142a` | panels |
| `--ink` | `#15100e` sumi | `#f6eedd` chalk | type, borders |
| `--blood` | `#c8102e` | `#ff2e4d` | live, cut words, seals |
| `--orange` | `#ff6b00` | `#ff8a1f` | festival accent |
| `--gold` | `#d9a441` | `#ffc857` | mist bands, episode labels |
| `--ai` | `#2d4e8a` indigo | `#58c4f0` | waves, 3D underdrawing |

The 3D palettes live in `src/lib/theme.ts` and must stay in sync. They add `orb` and `rays`: the disc behind the torii is an orange sun by day and a full moon by night.

## Type

- **Anton**: poster headlines, buttons and numbers, always uppercase.
- **Zen Kaku Gothic New**: body text.
- **Yuji Syuku**: brush calligraphy for seals, watermark kanji and "つづく…".
- **Dela Gothic One**: heavy katakana sound effects (ガシャン, シュン, ザワザワ) and kanji labels.
- **Shippori Mincho B1**: episode labels (`.ep`).

The Japanese fonts ship as unicode-range slices, so a visitor only downloads the glyphs on the page.

## Pieces (`src/app/globals.css`, `src/components/art/`)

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

**3D** (`src/three/palette.ts`): every filled material is cel-shaded in three hard tones. Shadows lean violet and carry 45° screentone dots, and edges are real-width ink lines (`ink.tsx`).

## Effects, sound and secrets (`src/components/fx/`, `src/lib/`)

- **SkyFX**: one canvas behind the content.
  - Yoru: a fireworks festival (peony, chrysanthemum, ring and willow bursts). Click any empty spot of the night sky to launch your own.
  - Hiru: drifting sakura petals.
  - Both: draws katana slashes and treasure sparkles.
- **Intro**: the opening title card, once per visit. CSS runs it, so it can't get stuck, and a click, key or scroll skips it.
- **Sound** (`lib/sound.ts`): every sound is synthesised with Web Audio, with no files to download. It is **off by default**, and the 音 toggle turns it on.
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

## Global size tokens (mobile first)

Every size is a CSS variable in `:root`, switched once at 768px:
- layout: `--gutter`, `--nav-h`, `--dock-h`, `--section-y`;
- shadows: `--shadow-x`, `--shadow-y`;
- the slant on blades: `--cut`;
- type: `--fs-hero … --fs-tiny`;
- 3D stages: `--stage-hero`, `--stage-work`, `--stage-contact`;
- hero scenery: `--wave-h`, `--lantern-h`.

Tailwind exposes the type sizes as `text-hero`, `text-h2` and so on. Custom classes sit in `@layer components`, so utilities can always override them.

## Phone

- The links move to a **bottom dock** at thumb height, with kanji for icons (作 技 歩 連). The current episode is cut in red.
- The hero stacks the title above the stage, and the 3D stage takes whatever height is left, so the whole opening scene fits one screen.
- With no mouse, each 3D object plays its interaction by itself until you touch it.
- `main` clips horizontal overflow, so content waiting to slide in can never widen the page.
