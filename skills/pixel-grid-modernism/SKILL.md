---
name: pixel-grid-modernism
description: Taste skill from two reference images - a neon-green, black and cream event site with a pixel-mosaic texture and stair-stepped portraits, and a 1960s-style poster with bitmap letterforms on a visible grid. Use only when the user names "pixel-grid-modernism" or asks for pixel mosaics, bitmap or grid-built typography, split-screen black/cream layouts or a modular event site. Apply to named parts only. Includes reference images.
---

# pixel-grid-modernism: pixel mosaic and grid-built type

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/event-site-reference.png` | Real reference (supplied by the pack owner) | Split screen: a dark side with a lime pixel-mosaic glow and stair-stepped portraits with number and name bars; a cream side with giant condensed type and tiny metadata. |
| `images/grid-type-poster-reference.png` | Real reference (supplied by the pack owner) | A poster whose letters are built from a visible grid: dark top half, light bottom half, chunky bitmap type broken across two lines. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork.

**Source and evidence.** Two images supplied by the pack owner: (1) a bootcamp event website for a Vietnamese design community, (2) a museum poster in a collection called "Studio Digital Alltagsgrafik" whose letters look built from a pixel grid (it appears to be a 1968 Dutch museum poster; the designer is unconfirmed). Only what is visible in those images is recorded as **observed**.

## Scope control

Modular. "Use pixel-grid-modernism for the hero background" means change only that.

| Part | Name |
|---|---|
| Pixel-mosaic gradient texture | `pixel-mosaic` |
| Stair-stepped portrait stack with number and name bars | `stair-gallery` |
| Split screen: dark half, cream half | `split-stage` |
| Giant condensed display type | `slab-display` |
| Bitmap lettering built on a visible grid | `grid-type` |
| Tiny metadata strip (city, local time, dates) | `meta-line` |

## Observed

**Event site (image 1)**
- Two halves: a dark left side with electric lime and forest-green blocks; a cream right side.
- A mosaic of small square tiles that fades from bright lime to black, creating a glowing pixelated shape.
- Portraits with solid colored backgrounds (yellow, graffiti, white) placed in a staircase, each with a dark bar caption: number and name (`01 KENNY HO`), plus a lime tab.
- Right side: very heavy, tightly set condensed capitals for the title, a small organizer line, and a large circled year mark.
- Nav as small numbered tabs (`01 GALLERY`, `02 ABOUT`); city and local time (`HANOI 01:12 GMT-7`); event dates and venue at bottom left.

**Poster (image 2)**
- Upper half dark with a fine visible grid; lower half light with the same grid.
- Text drawn as chunky bitmap letters aligned to the grid; the large word is broken across two lines.
- Small bitmap lines carry the venue and dates. The collection page shows "40 items".

## Recipe (added)

```css
/* tile gaps over a smooth glow: a cheap mosaic look */
.mosaic { --s: 14px; background: radial-gradient(circle at 30% 40%, #5ff21a, #0a1a08 70%);
  -webkit-mask: conic-gradient(from 90deg at 1px 1px, #0000 90deg, #000 0) 0 0 / var(--s) var(--s);
          mask: conic-gradient(from 90deg at 1px 1px, #0000 90deg, #000 0) 0 0 / var(--s) var(--s); }
.grid-paper { background-image:
  linear-gradient(#0002 1px, transparent 1px), linear-gradient(90deg, #0002 1px, transparent 1px);
  background-size: 12px 12px; }
.stair > :nth-child(1){ margin-left:0 }  .stair > :nth-child(2){ margin-left:25% }  .stair > :nth-child(3){ margin-left:50% }
```

- For true per-tile color steps (each square a flat color), draw the gradient small on a canvas (for example 40x24) and scale it up with `image-rendering: pixelated`.
- Bitmap type: use a bitmap-style font or build letters from a boolean grid; keep tile size equal to the page grid unit.
- Palette: near-black, one electric accent, one deep green, one warm cream. Don't add more.

## Rules

- One grid unit governs tiles, type and spacing.
- Photos stay flat and simple, with solid backgrounds, so the texture is the star.
- Contrast: lime on black or black on cream only; check text contrast.
- Don't copy the event's name, branding, photos or the poster's artwork.

## Pairs well with

`type-scale-ratios` (use 1.5 or higher), `ui-anti-slop` (UAS-12 4-point grid; keep the pixel grid a multiple of 4).

## Example

**Prompt:** Use /pixel-grid-modernism for my event hero background.

**A good result has:**
- A lime-to-black tile mosaic on a dark half, stair-stepped photo cards with number and name bars, and a cream half with giant condensed type.
- Four colours at most: near-black, one electric accent, deep green, cream.
- Grid unit a multiple of 4 px.
