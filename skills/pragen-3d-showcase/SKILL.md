---
name: pragen-3d-showcase
description: Self-contained module for a rotatable 3D or 360-degree product stage in the style of the pragenhatlen.com watch viewer - drag to rotate, colorway swap, night mode, numbered [+] hotspots opening spec panels, a live engraving preview, and a technical-drawing backdrop. Use when the user names "pragen-3d-showcase" or asks for a product viewer, 360 view, or configurator section. Apply to the requested section only and leave the rest of the site's design alone. Includes reference images.
---

# pragen-3d-showcase: the 3D product stage (module)

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/viewer-schematic.png` | Layout schematic (drawn by the pack author) | The viewer module: centred object, technical line backdrop, numbered [+] hotspots, drag cue, colourway swatches, night toggle, spec panel, engrave field, request button. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork. Schematics and diagrams were drawn by the pack author to show layout; they are not screenshots of the real sites.

**Source and evidence.** Reference: pragenhatlen.com. The pack author read its page text and asset names but could **not** see it rendered or read its source, so it is unknown whether it uses WebGL or an image sequence. Controls and features below are **observed** from page text; implementation is **added**.

## How to call it

- "Use pragen-3d-showcase for the product section only. Keep my header, footer and colors."
- "Add a 360 viewer with colorways and hotspots like pragen-3d-showcase, inside `#product`."

**Scope rules for the agent:**
1. Build it as one component mounted into a container the user names.
2. Inherit the host site's fonts, colors and spacing through CSS variables. Do not restyle anything outside the container.
3. Ask for, or use placeholders for, the product images or model. Never invent product facts.
4. Respect `prefers-reduced-motion`.

## Observed features

| Feature | What the reference shows |
|---|---|
| Drag to rotate | A "Drag" cue and a "360 view" label. |
| Colorways | Several color variants of the object, each with a dial thumbnail. |
| Night mode | A toggle with a separate night asset (luminous details). |
| Engrave | A panel with a text field (12 characters max) previewing a plate. |
| Hotspots | Six numbered `[+]` points, each opening a "Specs" panel with `[-]` to close; previous/next buttons. |
| Technical backdrop | A line-drawing of the object behind the render. |
| Selection summary | A panel listing chosen color and plate before the request is placed. |
| Loading and orientation | A loading screen and a "rotate phone" prompt. |

## Module API (added)

```ts
type Stage = {
  mount: HTMLElement;
  frames?: string[];           // image sequence, 24-72 frames for a full turn
  model?: string;              // or a .glb for a real 3D scene
  colorways: { id: string; label: string; frames?: string[]; swatch: string }[];
  hotspots: { id: string; n: number; label: string; spec: string; at: { yaw: number; x: number; y: number } }[];
  night?: { frames?: string[] };
  engrave?: { maxChars: number };
};
```

## Option A: image-sequence turntable (simplest, light)

```js
let frame = 0, vel = 0, dragging = false, lastX = 0;
const N = frames.length;
stage.addEventListener("pointerdown", e => { dragging = true; lastX = e.clientX; vel = 0; stage.setPointerCapture(e.pointerId); });
stage.addEventListener("pointermove", e => { if (!dragging) return; vel = (e.clientX - lastX) * 0.08; frame += vel; lastX = e.clientX; draw(); });
stage.addEventListener("pointerup",   () => { dragging = false; });
(function tick(){ if (!dragging && Math.abs(vel) > 0.01) { frame += vel; vel *= 0.93; draw(); } requestAnimationFrame(tick); })();
function draw(){ img.src = frames[((Math.round(frame) % N) + N) % N]; }
```

Preload frames first and keep the loading state visible until they are ready.

## Option B: real 3D (three.js)

- Load a `.glb`, use orbit-style controls with damping, soft environment lighting and a contact shadow on a plain ground.
- Hotspots: project each 3D anchor to the screen each frame and position a DOM `[+]` button there. Hide the ones facing away.
- Colorways: swap material color or texture maps. Night mode: raise emissive on luminous parts and darken the background.
- Engraving: draw the text to a canvas and apply it as a texture or decal on the plate.

## Hotspot panel pattern (added)

`[+]` with a number, opens a small panel: title, two to four lines of copy, `[-]` to close, previous/next to step through. Keyboard: `Tab` reaches each hotspot, `Esc` closes.

## Rules

- The object is the hero. Keep chrome (labels, buttons) small, in one monospace style, and out of the object's way.
- Neutral studio background plus one technical line-drawing layer. No decorative glows.
- Performance: compress images, lazy-load colorways, cap the canvas pixel ratio on mobile.
- Don't copy the reference's product, imagery or copy.

## Pairs well with

`pragen-luxury-precision` (bracket labels, spec panels), `ux-animation-principles` (UXA-05 rubber banding, UXA-09 ease, UXA-15 interruptible), `design-vocabulary` (DV-19, DV-13).

## Example

**Prompt:** Add a 360 viewer for my product inside #product using /pragen-3d-showcase. I have 36 frames.

**A good result has:**
- One component mounted in #product, drag to rotate with a little inertia.
- Colourway swatches, numbered [+] hotspots opening a spec panel, inheriting the host site's fonts and colours.
- Clearly marked placeholders where product facts are missing; no invented specs.
