# Design language: "Built in layers"

Every interface is a stack of layers. A frontend engineer takes it from **blueprint → build → ship**. The whole site acts out that idea: nothing on it is decoration for its own sake.

## The three rules

1. **One material: the layer slab.** Every 3D object is made of thin rectangular slabs, the same layers a UI is built from. The hero, the projects, and the contact portal all use this one vocabulary.
2. **Scroll = building.** Objects arrive as *blueprint* wireframes (blue lines, empty fills) and become solid as you scroll into them. Reading the page "builds" the page.
3. **Pointer = inspecting.** Moving the mouse never just "wiggles" an object. Each reaction demonstrates the idea of its section:

| Section | Object | What the pointer does | Meaning |
|---|---|---|---|
| 00 Hero | Exploded view of an interface: Grid → Layout → Components → Type → Interaction | Tilts the stack; the layer under your pointer lifts and its label lights up | "Look inside how an interface is made" |
| 01 Work: Design system | A grid of component tiles | Your pointer pushes tiles off the grid; once it leaves, they spring back into alignment | A design system restores consistency |
| 01 Work: Performance | A timeline of frame bars and a 16.7 ms budget line | Bars behind the pointer are janky (over budget); bars ahead are optimised | Before/after an optimisation |
| 01 Work: Realtime | A shared board with your cursor and collaborators' cursors | Collaborators follow you, each with a different network latency | Presence and sync |
| 02 Craft | The same five layers as cards | The card nearest your pointer lifts, and its neighbours lift less | Skills are organised by layer |
| 04 Contact | Slabs forming a ring | Scroll assembles the ring; the pointer turns it to face you | A door: start something together |

## Colour has a job

| Token | Value | Job |
|---|---|---|
| `--paper` | `#F2F0EA` | The canvas |
| `--ink` | `#1A1916` | Content and text |
| `--blueprint` | `#2F5BEA` | Structure: wireframes, grid, dimension lines, "not built yet" |
| `--signal` | `#FF4A1C` | **Live and interactive only**: the cursor, the active layer, the focused element, primary actions |

If something is orange, you can touch it or it's reacting to you. Nothing else is orange.

## Two papers: Paper and Blueprint

Dark mode is not an inverted light mode. It is the other sheet a drawing lives on:
**Paper** (light) is drafting paper; **Blueprint** (dark) is a cyanotype print:
navy paper, chalk lines, light-blue structure.

| Role | Paper | Blueprint |
|---|---|---|
| paper | `#F2F0EA` | `#0C1830` |
| card | `#FBFAF7` | `#13234A` |
| ink | `#1A1916` | `#E8EEF9` |
| ink-soft | `#5C5A54` | `#9DAECB` |
| blueprint | `#2F5BEA` | `#7FA2FF` |
| signal | `#FF4A1C` | `#FF5A2E` |

- The roles stay the same; only the values change. Signal stays orange in both, because "live" means the same thing on any sheet.
- Built objects in Blueprint are semi-translucent with chalk edges that never fade. On a dark page, edges carry the shape instead of fills.
- The theme follows the OS setting until the visitor picks one with the Paper/Blueprint toggle; that choice is saved. A host can also force it with `data-theme` on `<html>`.
- Switching is instant: transitions are suspended for the swap, and every WebGL material is repainted in place (`src/three/palette.ts`), so nothing is re-created.

## Type
- **Instrument Serif** for display: the human, editorial voice.
- **Geist** for body text: the neutral, readable voice.
- **Geist Mono** for labels, indices, measurements and the HUD: the drafting annotations.

## Drafting marks
Section indices (`00`–`04`), corner registration marks, dimension lines with measurements, and a faint drafting grid behind the page. The **build HUD** in the corner reports scroll progress as build status: `drafting → assembling → shipping → shipped`.

## Motion rules
- Strong ease-out curve `cubic-bezier(.22,1,.36,1)`. UI transitions run 100–220 ms.
- Every pointer and scroll value is smoothed frame-rate independently (`damp`), so motion has weight but never lags.
- `prefers-reduced-motion`: no smooth scrolling, no idle loops, and no text scramble. Objects jump straight to their built state.
- Hover effects apply only to devices with a precise pointer (`@media (hover: hover)`).
