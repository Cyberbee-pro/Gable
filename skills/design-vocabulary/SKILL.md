---
name: design-vocabulary
description: Precise definitions of 20 design and front-end UI terms (kerning, optical centre, tabular numbers, layout shift, tracking, optimistic update, x-height, touch target, leading, origin-aware animation, OKLCH, widow, safe area, stagger, line length, affordance, combobox, interruptible animation, progressive disclosure, shared element transition) with CSS hooks. Use when a prompt, spec or review uses these words, or when you need exact terms to describe a UI problem or request.
---

# Design vocabulary: 20 terms

Source: "20 Design Terms You Should Know (in under 30 seconds)" by @charles.unemployed. The 20 terms are from the video's slide. Where the video showed a one-line demo label, it is quoted as **(video)**. Everything else is **added**: a short definition and a code hook.

Use the exact term in your output. If a user says "the numbers jump around", that is **layout shift** or missing **tabular numbers**; name it.

| ID | Term | Meaning | Hook |
|---|---|---|---|
| DV-01 | Kerning | Space between a specific pair of letters (AV, To). | Mostly automatic: `font-kerning: normal;` |
| DV-02 | Optical centre | **(video)** "Centred by eye, not by math." A play triangle looks centered only if nudged right. | Offset by a pixel or two, check visually. |
| DV-03 | Tabular numbers | Digits of equal width so columns and counters don't wobble. | `font-variant-numeric: tabular-nums;` |
| DV-04 | Layout shift | Content moving after it loads or changes. | Reserve space: set `width`/`height` or `aspect-ratio`. |
| DV-05 | Tracking | Uniform letter spacing across a run of text. | `letter-spacing` |
| DV-06 | Optimistic update | **(video)** "Show the result before the server confirms." Heart count goes up at once, rolls back on failure. | Update state first, reconcile after. |
| DV-07 | x-height | Height of lowercase letters relative to capitals. Bigger x-height reads larger at the same size. | Compare fonts at equal size. |
| DV-08 | Touch target | The tappable area of a control. | Aim for at least about 44x44pt (Apple) or 48dp (Material). |
| DV-09 | Leading | Space between lines of text. | `line-height` |
| DV-10 | Origin-aware animation | **(video)** "Animates out of what you clicked." A menu grows from its trigger. | `transform-origin` set to the trigger. |
| DV-11 | OKLCH | A color space with lightness, chroma and hue that behaves evenly to the eye. | `color: oklch(70% 0.15 250);` |
| DV-12 | Widow | A single word stranded on the last line. | `text-wrap: pretty;` or `balance` for headings. |
| DV-13 | Safe area | **(video)** "Screen area clear of the notch and home bar." | `padding-bottom: env(safe-area-inset-bottom);` |
| DV-14 | Stagger | Items animate in one after another with a small delay. | Increment `animation-delay` per item. |
| DV-15 | Line length | Characters per line. | About 45 to 75 characters: `max-width: 65ch;` |
| DV-16 | Affordance | A visual cue that shows how a thing can be used. | Buttons look pressable, inputs look typeable. |
| DV-17 | Combobox | **(video)** "A text field that filters a list." | `role="combobox"` with a listbox. |
| DV-18 | Interruptible animation | Can be reversed or cancelled mid-flight without waiting. | Use transitions or springs, not locked keyframes. |
| DV-19 | Progressive disclosure | **(video)** "Show more only when it's needed." A "More options" row hides extras. | Collapse advanced settings by default. |
| DV-20 | Shared element transition | An element morphs from one screen or view into its place on the next (thumbnail to detail). | View Transitions API: `view-transition-name`. |

## Pairings

- DV-03 with right-aligned numbers: `practical-design-tips` PDT-17.
- DV-10, 14, 18, 20 with timing and feel: `ux-animation-principles`.
- DV-12, 15 with paragraph rules: `practical-design-tips` PDT-01, PDT-03.

## Caveat

The video defines terms in a fraction of a second each. The definitions above for terms without a **(video)** tag are standard industry meanings added for clarity; check them against your platform's guidelines when exact numbers matter (touch target sizes especially).
