---
name: hero-section-design
description: Notes on designing landing page hero sections that are not boring, based on two example heroes (a product pre-order hero and a dark app-launch hero), plus a hero anatomy checklist. DRAFT with thin source material. Use when designing or reviewing a landing page hero, and verify claims with the user.
---

# Hero section design (draft)

**Status: draft.** The source is a short video, "Stop Designing Boring Hero Sections" (@marcelodesignxh). Frames of the video were reviewed, but the audio carried no usable narration (it came through as music), so none of the creator's spoken advice is recorded. "Observed" items are what appeared on screen. "Added" items are general guidance. Please supply a transcript to improve this skill.

## Observed examples

1. **Product pre-order hero** (a sneaker, "Yeezy Boost 350 V2 Clay"): a single large product image floating in the middle, scattered petals and a soft pink-to-white gradient that matches the product's color, product name set large, price and a "Pre-order" button at the lower right, a small video thumbnail at the lower left.
2. **Dark app-launch hero** ("ZYNO"): near-black background, a big glowing blue-white arc of light behind an oversized wordmark, the headline "Everything in One Place", one short line of supporting copy, two buttons (Download Demo, Learn More), and a "7-day trial" note. The page is shown inside a rounded frame with a small nav pill at the top.

What the two share, as observed: one dominant visual subject, a background built to match it, very few text elements, and one or two clear actions.

## Hero anatomy (added)

| ID | Part | Guidance |
|---|---|---|
| HERO-1 | Focal subject | One dominant image, product or wordmark. Everything else supports it. |
| HERO-2 | Headline | States what it is in plain words (see `ui-anti-slop` UAS-07, UAS-08). |
| HERO-3 | Supporting line | One or two lines. Concrete, no hype. |
| HERO-4 | Primary action | One main button, clearly the largest control (`practical-design-tips` PDT-20, `ui-anti-slop` UAS-10). Wording says what happens (PDT-14). |
| HERO-5 | Secondary action | Optional, visually quieter. |
| HERO-6 | Background | Match the subject: color from the product, or dark with one light source. |
| HERO-7 | Motion | One purposeful moment, not a loop of bouncing parts (UXA-16, UAS-20). |

## Conflicts to handle

Example 2 uses a glow, which `ui-anti-slop` UAS-03 flags as a default tell. The difference is intent: a single light source designed around the brand is deliberate, a stock glow added everywhere is not. State which one you are doing.

## Checklist

- [ ] Can a stranger say what the product is within five seconds?
- [ ] Is there one clear focal point?
- [ ] One primary button?
- [ ] Text blocks left-aligned unless the layout is deliberately symmetrical (UAS-09)?
- [ ] Spacing on the 4px grid (UAS-12)?
- [ ] Reduced-motion fallback?
