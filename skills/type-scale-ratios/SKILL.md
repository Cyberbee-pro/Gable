---
name: type-scale-ratios
description: Pick font sizes for titles, headings, subheadings and body text by multiplying and dividing a base size by a ratio such as 1.618 (the golden ratio) instead of guessing. Larger ratios give bolder, more dramatic hierarchy. Use when choosing a type scale for a poster, slide, landing page, or any layout with a clear title/heading/body hierarchy. Includes reference images.
---

# Type scale from a ratio

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/type-scale-diagram.png` | Diagram (drawn by the pack author) | The same 16 px base scaled with ratios 1.25, 1.5 and 1.618, showing how a bigger ratio widens the jumps. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork. Schematics and diagrams were drawn by the pack author to show layout; they are not screenshots of the real sites.

Source: a Photoshop poster tutorial by @aevyvideoschool ("Stop guessing text sizes"). The method and the claims below are from the video's narration (provided as a Hindi transcript by the user). Tables, code and extra ratios are **added**.

## The problem (video)

Guessing sizes ("headline this big, subheading a bit smaller, body this small") makes hierarchy accidental. A clear hierarchy between title, heading and subheading is what directs the audience's attention.

## The method (video)

- **TS-1: Choose the base size first.** This is the size of your main (body) text.
- **TS-2: Don't guess other sizes.** Multiply the base by the ratio to go up and divide by it to go down, repeating for each step.
- **TS-3: Choose the ratio by vibe.** The video names **1.618, the golden ratio**, and says two other ratios were shown on screen (their values aren't in the narration, so they are not recorded here).
- **TS-4: Bigger ratio means bigger jumps.** More contrast between title, heading and subheading. The hierarchy feels bold, dramatic and premium.
- **TS-5: Apply the system every time** instead of eyeballing.

In Photoshop the video types the arithmetic straight into the font-size field (it shows `200/1.618`).

## Worked examples (added)

Base 16px. Each cell is previous x ratio, rounded.

| Step | 1.25 | 1.5 | 1.618 |
|---|---|---|---|
| Caption (base / ratio) | 12.8 | 10.7 | 9.9 |
| **Body (base)** | **16** | **16** | **16** |
| Subheading | 20 | 24 | 25.9 |
| Heading | 25 | 36 | 41.9 |
| Title | 31.3 | 54 | 67.8 |
| Display | 39.1 | 81 | 109.7 |

Common named ratios (added, for reference): 1.2 minor third, 1.25 major third, 1.333 perfect fourth, 1.5 perfect fifth, 1.618 golden.

## Choosing a ratio (added guidance)

- **Posters, covers, slides, hero headlines:** 1.5 to 1.618 for drama.
- **Dense product UI, dashboards, docs:** 1.125 to 1.25. At 1.618 the jumps are too big for small screens and tables.
- Skip steps you don't need. A UI may only use body, subheading and heading.
- Round to whole pixels or to your 4px grid.
- Pair with line-height rules from `practical-design-tips` (PDT-06): tighter leading as size grows.

## Steps for the agent

1. Ask or infer the base size and the mood (calm, bold, premium).
2. Choose a ratio and say which.
3. Output a table of sizes for each role.
4. Apply them as tokens (for example CSS custom properties), not one-off values.

```css
:root {
  --step-0: 1rem;
  --ratio: 1.5;
  --step-1: calc(var(--step-0) * var(--ratio));
  --step-2: calc(var(--step-1) * var(--ratio));
  --step-3: calc(var(--step-2) * var(--ratio));
}
```
