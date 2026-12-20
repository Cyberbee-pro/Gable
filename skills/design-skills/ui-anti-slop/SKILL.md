---
name: ui-anti-slop
description: Checklist of 20 telltale signs of a generic AI-generated website (purple gradients, glow, glossy blobs, emoji in the nav, hype copy, centered everything, fake reviews, stat banners, icon boxes) and what to do instead. Use when building, reviewing or restyling a landing page or web UI so it does not look auto-generated.
---

# UI anti-slop: 20 tells of an AI-generated site

Source idea: a short video, "20 niche UI tricks to fix an AI slop website" (@murphmaxxing). The 20 item names and the first spoken lines come from the video. The explanations and replacements are **added** unless noted.

**Method:** review the page against all 20, list the ones that apply by ID, fix them with the smallest change that works. Do not strip personality; replace default effects with deliberate choices.

## The 20

| ID | Tell (video) | Do this instead (added) |
|---|---|---|
| UAS-01 | Purple gradient | Pick a brand color on purpose. A flat or near-flat background is fine. |
| UAS-02 | Gradient text | Solid text. Emphasize with weight or size, not a rainbow fill. |
| UAS-03 | Glow | Remove glows and neon outer shadows. Use a real, layered shadow or none. |
| UAS-04 | Glossy blob | Delete decorative 3D orbs. Use a real screenshot, product image or nothing. |
| UAS-05 | Emoji in the nav | Plain text links. If icons are needed, use one consistent icon set. |
| UAS-06 | Pill above the headline | Remove the "New: introducing..." badge unless there is genuinely new news. |
| UAS-07 | Say what it does | The headline states plainly what the product does and for whom. |
| UAS-08 | Hype words | Cut "supercharge", "revolutionary", "next-gen" and similar. Use concrete verbs and nouns. |
| UAS-09 | Centred everything | Left-align text blocks. Center only short, deliberate elements. |
| UAS-10 | One main button | One primary action per view. Others become secondary or text links. (Video: "one main button, not three".) |
| UAS-11 | Fake reviews | No invented testimonials, avatars or user counts. Use real proof or omit the section. |
| UAS-12 | 4-point grid | Keep spacing and sizes to multiples of 4px (4, 8, 12, 16, 24, 32...). |
| UAS-13 | Pill corners | Not every corner is a pill. Choose a radius system and nest it properly (see `concentric-radius`). |
| UAS-14 | Not Inter | Choose a typeface deliberately rather than defaulting to Inter. |
| UAS-15 | Stat banner | Drop the "10x / 99.9% / 24/7" strip unless the numbers are real and meaningful. |
| UAS-16 | Tiny ALL CAPS | Remove tiny uppercase eyebrow labels. Use sentence case at normal size. |
| UAS-17 | Icon boxes | Remove the rounded square behind every feature icon. Let the text carry the feature. |
| UAS-18 | Cards say something | Each card needs specific content. No filler like "Smart insights". |
| UAS-19 | Bouncing | Stop gratuitous bounce and float loops. (Video: "stop the bouncing and give it one thing".) |
| UAS-20 | One bright moment | Give the page one focal accent (one color, one animation, one image). Not five. |

## Review output format

```
UAS-02 Gradient text on the H1 -> make it solid #111.
UAS-10 Three equal buttons in hero -> keep "Start free trial" primary, demote the others.
```

## Notes

- UAS-12 is a spacing system, not a rule that everything must look rigid.
- UAS-14: the video's slide says "Not Inter". Whether another font is better depends on the brand, so ask or choose with a reason.
- This skill removes defaults. For what to add in a hero, load `hero-section-design`. For fine-grained fixes, load `practical-design-tips`.
