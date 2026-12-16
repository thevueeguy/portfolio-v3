# Design language: a marker illustration

Every interface is a stack of layers, and so is a marker illustration: a pencil underdrawing, then passes of marker colour, then fineliner ink, then a few highlights. The site is drawn that way, in two sketchbooks: cream paper by day (**Hiru 昼**) and black paper by night (**Yoru 夜**). Nothing on it is decoration for its own sake.

## Principles

1. **Layers.** The hero is an interface exploded into five layers (grid, layout, components, type, interaction) that come together as you scroll. Skills use the same five layers.
2. **Scroll = drawing it in.** Objects arrive as a blue-pencil underdrawing, then get coloured in with marker and inked as you scroll into them.
3. **The pointer is a verb.** Every object reacts in a way that acts out the work it stands for: tiles snap back into a system, frames get lighter past your pointer, streams follow you at their own pace, petals scatter like a gust of wind.
4. **Signal means live.** The rose-red `signal` marker is kept for what's live and interactive: the hovered layer, the deploy line, your cursor, focus rings, button hover.
5. **Motion rests.** Springs settle and stop. Reduced motion turns every loop off and shows objects already built.

## How marker looks are made

**In 3D** (`src/three/palette.ts`, `src/three/ink.tsx`)
- Every filled material is "markerized" by a small shader patch. It measures how lit a pixel is and swaps smooth shading for marker passes:
  - lit faces get one pass, laid down in diagonal strokes, with a few lanes of bare paper left as highlight;
  - faces turned away get a second, deeper pass of the same marker;
  - deep shadow gets a third pass plus fineliner cross-hatching.
- Strokes are laid out in screen pixels (the shader knows the device pixel ratio), so they stay crisp at any size.
- Edges are real-width fineliner lines (`LineSegments2`) that run slightly past each corner, the way a hand-inked box does.
- `paint(material, role)` registers a material for theme repainting and markerizes it. Pass `{ plain: true }` for soft light (the sun's watercolour halo).

**In CSS** (`src/app/globals.css`)
- `.card`: an ink-outlined sheet with hand-cut corners (`--r-sketch`) and a flat offset shadow in a pale marker colour (`--tint`, set with `.tint-sun`, `.tint-pink`, `.tint-sky`, `.tint-mint`).
- `.btn`: ink outline and a sticker shadow you press flat. Primary is a yellow marker fill with visible strokes; it turns `signal` on hover.
- `.accent`: the one hand-lettered word per headline, on a highlighter swipe that draws itself in.
- `.chip`, `.note`, `.tape`, `.num`, `.kanji`: marker-coloured labels, sticky notes, washi tape, circled numbers and the outlined section kanji.
- `MarkerSwatch`: a block of marker colour behind each 3D object, built from real overlapping strokes so the seams darken where they cross.
- `body::after` lays paper tooth over everything.

## Colour: two sketchbooks

The 3D palette is in `src/lib/theme.ts` (`PALETTES`); the page palette is the CSS variables in `src/app/globals.css`. The 3D scene repaints live when the theme changes.

| Role | Hiru (day) | Yoru (night) | Used for |
|---|---|---|---|
| paper | `#F4ECDD` | `#16141A` | The page: cream sketchbook / black paper |
| card | `#FFFAF0` | `#211E26` | Sheets laid on the page |
| ink | `#1E1A16` | `#F3EEE4` | Text and outlines: fineliner / white gel pen |
| ink-soft | `#5E564C` | `#ABA397` | Secondary text |
| sky | `#3D8BDA` | `#7CC4FF` | Blue pencil underdrawing, blue marker |
| signal | `#EE3F66` | `#FF5E86` | Live and interactive; the torii |
| sun | `#FFC53D` | `#FFD44D` | Primary buttons, highlighter swipes, the sun |
| mint | `#2FB58F` | `#5FE3BE` | Fourth marker, for swatches and tints |
| t-sky / t-pink / t-sun / t-mint | pale marker shades | deep marker shades | Card shadows, chips, sticky notes |

The theme follows the OS until the visitor picks one with the 昼/夜 toggle. The choice is saved, with no flash on load.

## Type

- **Bricolage Grotesque** (`.display`): chunky comic-cover headlines, weight 800, `wdth 92`, tight tracking.
- **Shantell Sans** (`.hand`, `.accent`, `.eyebrow`, chips, captions): a typeface drawn from marker handwriting. Its informal and bounce axes are turned up for the accent word.
- **Plus Jakarta Sans** (body): friendly and very readable.
- **Dela Gothic One** (`.jp`): Japanese section names and the large kanji.

## Global size tokens (mobile first)

Every size is a CSS variable in `:root`, switched once at 768px: `--gutter`, `--nav-h`, `--dock-h`, `--section-y`, the hand-cut radii `--r-sketch`, `--r-sketch-sm`, `--r-btn`, the shadow offset `--pop-x`/`--pop-y`, the type scale `--fs-hero … --fs-tiny`, and the 3D stage heights `--stage-hero`, `--stage-work`, `--stage-contact`. Tailwind exposes the type sizes as `text-hero`, `text-h2`, `text-lead` and so on. Change a token and the whole site follows.

Custom classes sit in `@layer components`, so Tailwind utilities can always override them.

## Phone

- The links move to a thumb-reach **bottom dock** that highlights the current section; the top bar keeps only the name and the theme toggle.
- Stages sit above their text, and 3D objects are sized to the screen.
- With no mouse, a gentle "ghost pointer" plays each object's interaction by itself; touching takes over.

## The torii (contact)

A gate built from the same slabs rises pillars first in front of a marker sun with inked rays, on a block of blue and mint. Sakura petals drift on a breeze; move the pointer through them and they scatter like a gust. The gate turns slightly toward you.
