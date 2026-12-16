# Design language: Hiru & Yoru

Every interface is a stack of layers, and good ones feel alive. The site acts that out in a warm, anime-inspired world: a bright day (**Hiru 昼**) and a neon night (**Yoru 夜**). Nothing on it is decoration for its own sake.

## Principles

1. **Layers.** The hero is an interface exploded into five layers (grid, layout, components, type, interaction) that come together as you scroll. Skills use the same five layers.
2. **Scroll = coming together.** Objects arrive as outlines and become solid as you scroll into them.
3. **The pointer is a verb.** Every object reacts in a way that acts out the work it stands for: tiles snap back into a system, frames get lighter past your pointer, streams follow you at their own pace, petals scatter like a gust of wind.
4. **One accent gradient.** Hot pink → orange → gold by day; pink → violet → cyan by night. It marks what's live and clickable.
5. **Motion rests.** Springs settle and stop. Reduced motion turns every loop off and shows objects already built.

## Colour: two skies

All colours live in `src/lib/theme.ts` (`PALETTES`) and are mirrored as CSS variables in `src/app/globals.css`. The 3D scene repaints live from the same palette when the theme changes.

| Role | Hiru (day) | Yoru (night) | Used for |
|---|---|---|---|
| paper | `#FFF7EE` | `#0D0A22` | Page |
| card | `#FFFFFF` | `#1A1442` | Cards, chips |
| ink | `#17123D` | `#F5F2FF` | Text |
| inkSoft | `#5E5880` | `#ABA4D8` | Secondary text |
| sky | `#2F6BFF` | `#5CE1FF` | Structure, outlines, kanji |
| signal | `#FF3B6B` | `#FF4D9D` | Live and interactive; the torii |
| sun | `#FFB627` | `#FFD447` | The sun behind the gate |
| petal | `#FF9DB8` | `#FF8FC8` | Sakura petals |
| beam | `#1E1748` | `#3B2D8F` | The torii's top beam |

The theme follows the OS until the visitor picks one with the 昼/夜 toggle. The choice is saved, with no flash on load.

## Type

- **Bricolage Grotesque** (display): chunky, characterful headlines. `.display` sets weight 700, `wdth 96`, slightly tight tracking.
- **Instrument Serif italic** (`.accent`): one gradient-filled accent word per headline ("alive.", "beautiful.").
- **Plus Jakarta Sans** (body): friendly and very readable.
- **Dela Gothic One** (`.jp`): Japanese section names and the large kanji watermarks.

## Global size tokens (mobile first)

Every size is a CSS variable in `:root`, switched once at 768px: `--gutter`, `--nav-h`, `--dock-h`, `--section-y`, `--radius`, the type scale `--fs-hero … --fs-tiny`, and the 3D stage heights `--stage-hero`, `--stage-work`, `--stage-contact`. Tailwind exposes the type sizes as `text-hero`, `text-h2`, `text-lead` and so on. Change a token and the whole site follows.

Custom classes (`.display`, `.accent`, `.card`, `.chip`, `.btn`…) sit in `@layer components`, so Tailwind utilities can always override them.

## Phone

- The links move to a thumb-reach **bottom dock** that highlights the current section; the top bar keeps only the name and the theme toggle.
- Stages sit above their text, and 3D objects are sized to the screen.
- With no mouse, a gentle "ghost pointer" plays each object's interaction by itself; touching takes over.

## The torii (contact)

A gate built from the same slabs rises pillars first in front of a glowing sun. Sakura petals drift on a breeze; move the pointer through them and they scatter like a gust. The gate turns slightly toward you.
