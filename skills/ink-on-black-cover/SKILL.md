---
name: ink-on-black-cover
description: Taste skill from a reference image of a 1984 graphic design magazine cover - black ground, huge white lowercase grotesque title cropped at the top, a big issue number, and a three-by-three grid of loose, colorful brush-ink marks. Use only when the user names "ink-on-black-cover" or asks for an archival, print-magazine, brush-mark cover or section opener. Apply to the requested part only. Includes reference images.
---

# ink-on-black-cover: archival print-cover taste

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/magazine-cover-reference.png` | Real reference (supplied by the pack owner) | Black cover, huge white lowercase title cropped at the top edge, a big issue number, a strict 3x3 grid of loose colourful brush marks with lots of black between them. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork.

**Source and evidence.** One image supplied by the pack owner: the cover of "Graphic Design 94" (June 1984, Summer). Only what is visible in that image is **observed**.

## Scope control

Modular. "Use ink-on-black-cover for the intro screen" means change only that.

| Part | Name |
|---|---|
| Oversized lowercase title cropped by the edge | `crop-title` |
| Big issue or index number | `issue-number` |
| 3x3 grid of expressive marks | `mark-grid` |
| Small meta text beside the number | `meta-note` |
| Black paper-like ground | `black-stock` |

## Observed

- Black, slightly textured background.
- Title "graphic design" in white, lowercase, tight grotesque letters, very large, touching the top edge so letters are partly cut.
- A big numeral `94` on the right, with a tiny stack of text to its left giving month, year and season.
- Nine marks in a strict 3x3 grid. Each is a different loose brush stroke or calligraphic character in its own saturated color (magenta, green, orange, blue, purple, yellow); marks differ in size and angle but sit centred in their cells.
- Plenty of empty black between marks.

## Recipe (added)

```css
.cover { background: #07060b; color: #fff; }
.cover h1 { font: 700 clamp(64px, 13vw, 200px)/.8 "Helvetica Neue", Arial, sans-serif; letter-spacing: -.04em; text-transform: lowercase; margin-top: -.1em; }
.marks { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(24px, 6vw, 96px); place-items: center; }
.marks svg { width: 40%; mix-blend-mode: screen; }   /* each mark a different saturated fill */
.cover::after { content:""; position:absolute; inset:0; background:url(noise.png); opacity:.08; pointer-events:none; }
```

- Marks: use your own SVG brush strokes or real ink scans. Randomize rotation a little (±8 degrees).
- Add one tiny text block (date, edition) aligned to the top of the number.

## Rules

- Strict grid plus loose marks: structure and spontaneity together.
- Nine or fewer colors, all saturated, all on black.
- Keep text to a title, a number and one small note.
- Vivid marks are fine on black. Keep any reading text white, regular weight, and large enough to pass contrast checks.
- Use original marks, not the magazine's artwork or logo.

## Pairs well with

`type-scale-ratios` (display step), `hero-section-design` (cover as hero).

## Example

**Prompt:** Use /ink-on-black-cover for my intro screen.

**A good result has:**
- Black background, oversized lowercase title cropped by the top edge, one big number.
- A 3x3 grid of original brush marks, each in a different saturated colour.
- One tiny meta note and no other text.
