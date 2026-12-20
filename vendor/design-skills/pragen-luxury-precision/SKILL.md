---
name: pragen-luxury-precision
description: Taste skill modeled on pragenhatlen.com, a Swiss-watch brand site - numbered bracket navigation like [01] and [+]/[X], overlay panels, dictionary-style etymology cards, spec accordions, calm factual copy, and an "express interest" gate instead of checkout. Use only when the user names "pragen-luxury-precision" or asks for a precise, luxury, spec-driven product-site feel. For the 3D viewer part, use pragen-3d-showcase instead.
---

# pragen-luxury-precision: precise luxury taste

**Source and evidence.** Reference: pragenhatlen.com. I read the page's text and structure; I did not see it rendered, so colors, type choices and animation timing are **not** recorded here. Everything under "Recipe" is **added**.

## Scope control

Modular. If the user says "use pragen-luxury-precision for the FAQ" or "for the nav", change only that part and inherit the host site's tokens. The 3D object viewer is a separate skill: `pragen-3d-showcase`.

| Part | Name |
|---|---|
| Numbered bracket nav and labels | `bracket-ui` |
| Full-screen overlay panels with a close control | `overlay-panels` |
| Dictionary-style brand or concept card | `dictionary-card` |
| Numbered feature list with [+] expanders | `spec-list` |
| Categorized FAQ accordion | `faq-groups` |
| "Place your interest" request flow | `interest-gate` |

## Observed

- **Numbered bracket system:** nav reads `[01] Collection  [02] About  [03] Place your interest  [04] FAQ`. Controls are `[+]`, `[-]`, `[X] Close`, `[scroll]`. Sub-sections nest numbering: `[02.01] The brand`, `[02.02] The founder`.
- **Overlays:** About, Engraving, Terms and Privacy open as panels over the page, each with Close.
- **Feature list:** "Precision in every layer", six numbered items (Refined Finishing, NFC Chip, Screw-Down Crown...), each expanding to a "Specs" panel.
- **Dictionary cards:** a brand word shown like an entry - word, a bracketed tag such as `[TO MINT]`, pronunciation, part of speech, "German meaning", then "For us:" with the brand's own meaning.
- **Gated purchase:** no checkout; a "Place your interest" panel collects a selection (color, plate) and states that approved collectors are contacted by a relationship manager. A confirmation panel follows.
- **Copy voice:** short declaratives, specific numbers with units (case size, water resistance, jewel count), and a calm sentence like "Trust, precision, resilience and uncompromising attention to detail."
- **Housekeeping:** loading screen, a "rotate phone" message, cookie banner, FAQ grouped by topic.

## Recipe (added)

```css
.bracket { font: 12px/1 ui-monospace, monospace; letter-spacing: .06em; text-transform: uppercase; }
.bracket::before { content: "[ "; }  .bracket::after { content: " ]"; }
.index { counter-reset: s; }  .index > li::before { counter-increment: s; content: "[0" counter(s) "]"; }
```

- Use one numbering scheme everywhere (`[01]`, `[01.1]`) so users learn the system once.
- Overlays: focus trap, `Esc` closes, scroll lock on the page behind.
- Dictionary card fields: `term`, `tag`, `pronunciation`, `pos`, `literal`, `ours`.
- Interest gate: say plainly what submitting does and does not do (no payment taken) and what happens next.

## Rules

- Restraint: few colors, few fonts, generous space. Precision comes from consistent small details.
- Every claim gets a number or a spec. Avoid hype (`ui-anti-slop` UAS-08).
- Crypto or luxury theming is the reference's subject, not a requirement; reuse the structure, not the subject matter.
- Don't copy the brand name, copy, or imagery.

## Pairs well with

`practical-design-tips` (PDT-11, 14, 19), `design-vocabulary` (progressive disclosure DV-19).
