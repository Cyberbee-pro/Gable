---
name: desire-through-disruption
description: Taste skill modeled on a global brand-agency site (wearebulletproof.com) - giant stacked headlines, project names broken into stacked letter fragments, roman text with italic accent words, numbered project index, barcode and arrow micro-glyphs, list/grid toggle and a city marquee. Use only when the user names "desire-through-disruption" or asks for a bold agency-style showcase. Apply to named parts only. Includes reference images.
---

# desire-through-disruption: bold brand-agency taste

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/stack-index-schematic.png` | Layout schematic (drawn by the pack author) | Stacked headline, serif-italic accent word, fragmented project title, numbered index row with barcode and arrow, list/grid toggle, marquee. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork. Schematics and diagrams were drawn by the pack author to show layout; they are not screenshots of the real sites.

**Name note.** This is the reference agency's own tagline, "Create desire through disruption", used as a unique call name so it does not collide with the security skill or anything else called "bulletproof".

**Source and evidence.** Reference: wearebulletproof.com. The pack author read the page's text and structure but did not see it rendered, so colors, fonts, and motion are **not** recorded. "Recipe" is **added**.

## Scope control

Modular. "Use desire-through-disruption for the work index" means change only that section.

| Part | Name |
|---|---|
| Hero headline stacked one word per line | `stack-headline` |
| Project name split into stacked fragments | `fragment-title` |
| Roman plus italic accent phrase | `italic-accent` |
| Numbered project index with counters | `work-index` |
| List/grid view toggle | `view-toggle` |
| Barcode and arrow micro-glyphs | `micro-glyphs` |
| Repeating city or keyword marquee | `marquee` |

## Observed

- **Hero:** the headline "Create / Desire / through / Disruption" sits one word per line, repeated as the page scrolls, followed by punchy lines ("Unrivalled creativity.", "Global reach.") and one statement sentence about the agency.
- **Image scroll:** a long run of images in staged groups across the first scroll.
- **Fragmented titles:** each client name is broken into short stacked pieces (for example `DO / N / JU / L / IO`), next to a short phrase set partly in italics ("Rediscovering *passion*", "Breaking *the ice*", "Never *square*").
- **Index:** items labelled `00 Name`, a `1 / 5` style counter, and per-row barcode and arrow graphics.
- **Views:** a `list` / `grid` switch and an "All work" link.
- **Marquee:** a repeating row of office cities.
- **Extras:** a news list with small category tags (PRESS, Thinking), a minimal nav (Work, About, News), a "rotate your device" notice.

## Recipe (added)

```css
.hero h1 { display: grid; font-size: clamp(56px, 14vw, 220px); line-height: .88; text-transform: uppercase; letter-spacing: -.02em; }
.accent em { font-family: "Playfair Display", Georgia, serif; font-style: italic; font-weight: 400; } /* serif italic inside a sans line */
.fragment { display: grid; line-height: .9; font-weight: 800; } /* <span>DO</span><span>N</span>... */
.marquee { display: flex; gap: 4rem; animation: slide 30s linear infinite; }
@keyframes slide { to { transform: translateX(-50%); } }   /* duplicate the row once */
@media (prefers-reduced-motion: reduce) { .marquee { animation: none; } }
```

## Rules

- Scale is the effect: oversized type, few elements per screen.
- Exactly one expressive device per heading (stacked, fragmented or italic accent), not all three.
- Keep titles readable: add the full name as visually hidden text or `aria-label` when letters are split into spans.
- Don't copy the agency's name, client list, copy or imagery.

## Pairs well with

`type-scale-ratios` (use 1.5 to 1.618), `ux-animation-principles` (UXA-03 stagger). Compatible with `ui-anti-slop` UAS-09: this style is left-aligned and heavy, not centered.

## Example

**Prompt:** Use /desire-through-disruption for my work index.

**A good result has:**
- Rows labelled 00, 01, 02 with project names split into stacked fragments, each with a full accessible name.
- A 1 / 5 counter and a list/grid toggle.
- One expressive device per heading, not all three.
