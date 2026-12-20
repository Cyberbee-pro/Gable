---
name: odometer-studio
description: Taste skill modeled on a freelance web studio site (revaprasetya.com) - rolling-digit odometer numbers, tiny coordinate and availability microtype, results-first copy, a draggable project carousel with a layout toggle, a revenue calculator, and a bracket-labelled process. Use only when the user names "odometer-studio" or asks for rolling number counters, a stats section, an ROI calculator, or a results-driven studio portfolio. Apply to named parts only. Includes reference images.
---

# odometer-studio: numbers-first studio portfolio taste

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/odometer-roi-schematic.png` | Layout schematic (drawn by the pack author) | Meta strip, rolling-digit odometer columns, the revenue calculator with its formula, and bracket-labelled process steps. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork. Schematics and diagrams were drawn by the pack author to show layout; they are not screenshots of the real sites.

**Source and evidence.** Reference: revaprasetya.com. The pack author read the page's text and structure but did not see it rendered, so colors, fonts and motion are **not** recorded. "Recipe" is **added**.

## Scope control

Modular. "Use odometer-studio for the stats section" means change only that section.

| Part | Name |
|---|---|
| Rolling digit counters | `odometer` |
| Loader counter ("Surfacing 000") | `count-loader` |
| Tiny identity strip (coordinates, est. year, availability) | `meta-strip` |
| Draggable project carousel with layout toggle | `works-rail` |
| "What is one right client worth" calculator | `roi-calc` |
| Bracket-labelled process steps | `process-steps` |

## Observed

- **Loader:** a word plus a three-digit counter (`Surfacing 000`).
- **Meta strip:** `OKG CRTV STD`, `EST.2024`, latitude and longitude, "working worldwide", "avl 2026-2027" (availability window), small SVG marks.
- **Positioning copy:** "Most premium brands are better than their website makes them look." Results lead: "Let the numbers talk" with big multipliers (visitor growth, direct enquiries).
- **Odometer digits:** counters built from stacked 0-9 columns that roll into place.
- **Proof in context:** client work shown "in their own space" with a `1 of 7` counter.
- **Calculator:** inputs for average client value ($3,000), enquiries per month (10), conversion (20%). Output for doubled enquiries: **+$72,000 revenue a year, +24 clients a year**.
- **Works rail:** drag, swipe or arrow keys; Enter opens the centred project; a "Layout 1 2" switch; each project has a category, one sentence, and one headline metric.
- **Services and process:** services list with a scrolling strip of sub-items; process in four steps labelled `[ RESEARCH ]`, `[ DIRECTION ]`, `[ BUILD ]`, `[ LAUNCH ]`, each with a short paragraph and bullet list.
- **FAQ:** plain answers including a price floor and timeline. Closing CTA with three numbered steps.

## Recipe (added)

```html
<span class="odo" data-value="92"></span>
```
```css
.odo { display: inline-flex; height: 1em; overflow: hidden; line-height: 1; font-variant-numeric: tabular-nums; }
.odo .col { display: flex; flex-direction: column; transition: transform 1.2s cubic-bezier(.2,.7,.2,1); }
```
```js
// one .col per digit containing 0-9 (repeat the 0-9 run for a longer roll), then:
col.style.transform = `translateY(${-digit * 1}em)`;
```

Calculator maths (matches the reference's example):

```
clients_per_month   = enquiries * conversion          // 10 * 0.20 = 2
extra_clients_year  = (enquiries * uplift) * conversion * 12   // doubling: 10 * .2 * 12 = 24
extra_revenue_year  = extra_clients_year * average_value        // 24 * 3000 = 72,000
```

Always label results as an estimate and let the user edit every input.

## Rules

- Every number needs a unit and a meaning ("growth of visitors in a year after launch"), not a bare "10x".
- Tabular numbers while rolling (`design-vocabulary` DV-03) so digits don't jitter.
- Respect `prefers-reduced-motion`: show the final number instantly.
- Only show metrics that are real. This clashes with `ui-anti-slop` UAS-15 (stat banner) if the numbers are filler; the reference attaches each to a specific outcome.
- Don't copy the studio's name, copy, client list or imagery.

## Pairs well with

`ux-animation-principles` (UXA-14 timing, UXA-19 peak-end), `practical-design-tips` (PDT-17 right-aligned numbers).

## Example

**Prompt:** Use /odometer-studio for my stats counters and add the revenue calculator.

**A good result has:**
- Rolling digit columns that land on the real number, with a unit and a meaning under each.
- A calculator with three editable inputs and the formula shown, labelled as an estimate.
- Final numbers shown instantly under reduced motion.
