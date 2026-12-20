---
name: arc-vhs-crt
description: Taste skill modeled on a designer portfolio (arcmarumo.com) built around a retro hardware metaphor - a 3D carousel of VHS-tape project covers, a running timecode, a B&W toggle and a tiny monospace status bar - shown on a white CRT monitor mockup. Use only when the user names "arc-vhs-crt" or asks for a retro media-player, VHS, CRT or timecode style. Apply to the requested parts, not the whole site. Includes reference images.
---

# arc-vhs-crt: retro hardware portfolio taste

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/crt-mockup-reference.png` | Real reference (supplied by the pack owner) | A white CRT monitor showing the site: a row of tilted tape-style covers with the selected one centred, tiny monospace labels, dark screen, hardware framing. |
| `images/tape-carousel-schematic.png` | Layout schematic (drawn by the pack author) | Where each part sits: header with timecode, selected tape, tilted neighbours, title block, status bar, key hint. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork. Schematics and diagrams were drawn by the pack author to show layout; they are not screenshots of the real sites.

**Source and evidence.** Reference: arcmarumo.com (Arc, "(c)'26"), plus a CRT-monitor mockup image supplied by the pack owner. The pack author read the page's text and structure and viewed that image, but could not run the page, so motion details are **added**, not observed.

## Scope control (read first)

This is a **module-based taste**. When the user says "use arc-vhs-crt for X", change only X and keep the host site's own colors, fonts and copy. Parts that can be lifted on their own:

| Part | Name |
|---|---|
| Project carousel of tape-style covers | `tape-carousel` |
| Running timecode in the header | `timecode` |
| Footer status bar (local time, B&W toggle, source) | `status-bar` |
| Full-page black-and-white switch | `bw-switch` |
| Keyboard hint line | `key-hint` |
| CRT monitor mockup for sharing images | `crt-mockup` |

## What the reference does (observed)

- **Metaphor:** the home page is a shelf of VHS tapes. The project in the centre is selected; neighbours sit to the sides.
- **Controls:** left and right arrow keys move between projects, Enter opens the centred one. A hint line says so.
- **Header:** logo with a small rule, a label reading "Year 2000", a running `00:00:00` counter, and links: Profile, News Watch, Contact.
- **Selected item info:** project title, one-line result, and discipline ("Web Design - Development") below the carousel.
- **Footer status bar:** local time with zone (for example `00:00 SAST`), a `B&W [OFF]` toggle, a `Source` field, an email link. All tiny, monospace-looking text.
- **Loading:** a numeric counter.
- **Presentation:** the share image shows the site on an old white CRT monitor with the tapes on screen, in a dark UI where the artwork supplies the color.

## Recipe (added)

```css
.carousel { perspective: 1200px; }
.tape {
  --o: 0;                                /* offset from centre: ..., -1, 0, 1, ... */
  transform: translateX(calc(var(--o) * 60%)) translateZ(calc(abs(var(--o)) * -120px))
             rotateY(calc(var(--o) * -28deg));
  opacity: calc(1 - abs(var(--o)) * .25);
  transition: transform .5s cubic-bezier(.2,.7,.2,1), opacity .5s;
}
html[data-bw="on"] { filter: grayscale(1); }
.meta { font: 10.5px/1.2 ui-monospace, monospace; letter-spacing: .08em; text-transform: uppercase; }
```

(`abs()` in CSS needs a modern browser. Otherwise set a second variable `--d` from JS.)

```js
addEventListener("keydown", e => {
  if (e.key === "ArrowRight") go(+1);
  if (e.key === "ArrowLeft")  go(-1);
  if (e.key === "Enter")      open(current);
});
// timecode: setInterval(() => el.textContent = fmt(Date.now() - start), 1000)
```

## Rules

- One concept (retro media) carried through every detail: tape, timecode, toggle. Don't mix in unrelated gimmicks.
- Microtype stays tiny and uniform; the artwork carries the color.
- Accessibility: keep arrow-key support, announce the current title in an `aria-live` region, and drop the 3D tilt under `prefers-reduced-motion`.
- Borrow the idea, not the brand: do not copy Arc's logo, copy, or project artwork.

## Pairs well with

`ux-animation-principles` (UXA-02, 09, 15), `practical-design-tips` (PDT-08 sentence case does not apply to the all-caps microtype; note the exception).

## Example

**Prompt:** Use /arc-vhs-crt for my projects carousel only.

**A good result has:**
- Five covers visible in 3D perspective, the centre one selected and the others tilted and dimmer.
- Left/right arrow keys move, Enter opens, with a hint line.
- Title, one-line result and discipline under the selected cover; the rest of the page keeps its own style.
