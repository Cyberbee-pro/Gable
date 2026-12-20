---
name: flat-block-glyph
description: Taste skill from a reference image of a product announcement slide - black field, large white sans headline, and a cascade of flat color squares (orange, olive, blue) each holding the same black geometric glyph at a smaller scale. Use only when the user names "flat-block-glyph" or asks for a bold flat-color block announcement, launch slide, social card or header. Apply to the requested part only. Includes reference images.
---

# flat-block-glyph: flat color blocks with one repeated glyph

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/announcement-slide-reference.png` | Real reference (supplied by the pack owner) | Black field, large white headline on the left, and a cascade of flat squares (orange, olive, blue) each holding the same black glyph at a smaller size. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork.

**Source and evidence.** One image supplied by the pack owner: a cloud-company announcement slide ("Introducing ... an open-weights model for agentic coding and professional work"). Only what is visible in the image is **observed**.

## Scope control

Modular. "Use flat-block-glyph for the launch banner" means change only the banner.

| Part | Name |
|---|---|
| Black canvas with a left text block | `black-canvas` |
| Cascade of shrinking color squares | `block-cascade` |
| One glyph repeated across the blocks | `repeat-glyph` |
| Small corner logo | `corner-logo` |

## Observed

- Black background, logo at top left.
- Headline in large white sans-serif, left-aligned, set on three short lines; a smaller, lighter-weight subtitle under it.
- Right edge: a large orange square, then a smaller olive-green square below it, then a small periwinkle-blue square, each stepping down in size and stacked at the right and bottom.
- Inside each square: the same black glyph (four curved, pinwheel-like pieces forming a rounded cross), scaled to fit and rotated slightly differently in each.
- No gradients, no shadows, no photography.

## Recipe (added)

```css
.slide { background: #0b0b0c; color: #fff; display: grid; grid-template-columns: 1fr minmax(160px, 34%); min-height: 100vh; }
.blocks { display: grid; justify-items: end; align-content: start; }
.b1 { width: 100%; aspect-ratio: 1; background: #ff7a1a; }
.b2 { width: 50%;  aspect-ratio: 1; background: #7d8c3a; }
.b3 { width: 25%;  aspect-ratio: 1; background: #5b86ef; }
.blocks svg { width: 80%; height: 80%; margin: 10%; }   /* same glyph, fill #0b0b0c */
```

- Each block roughly half the previous. Keep all edges flush to the canvas, no gaps or rounded corners.
- Glyph: make one simple, symmetrical shape from four quarter pieces; keep stroke-free and filled.
- Palette: black plus three flat hues. No fourth color.

## Rules

- One glyph, one idea. Variation comes from scale and color only.
- Headline short (about eight words), subtitle one sentence.
- White on black passes contrast; check the glyph's black on each color for fit.
- Make your own glyph and palette; do not reuse the company's logo or mark.

## Pairs well with

`type-scale-ratios`, `ui-anti-slop` (UAS-02/03: this style is solid color, no gradient or glow).

## Example

**Prompt:** Make a launch banner with /flat-block-glyph.

**A good result has:**
- Black canvas, short white headline on the left, one-sentence subtitle.
- Three flush squares stepping down in size, each holding the same original glyph.
- Exactly three flat colours plus black; no gradients, shadows or photos.
