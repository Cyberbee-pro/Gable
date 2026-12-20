---
name: gable
description: Index and router for the design skill pack. Load this first on any task about UI design, UI review, visual polish, typography, animation, UX, or app security hardening. It says which other skill to load and where the rules for each component (button, form, card, table, toast, hero, empty state, and so on) live. It also lists the named visual-style (taste) skills, which are called by name and applied to specific parts only. Works alongside the user's existing `ponytail` skill when it is installed.
---

# Gable: the skill pack index

This pack turns a set of short design, UX and security videos into reusable rules. Use this file to decide **which skills to load**, then load only those. Do not load all of them.

## 1. How to use the pack

1. Name the task type: *build*, *review*, *polish*, or *audit*.
2. Look up each component or concern involved in the **Component finder** below.
3. Load only the skills it points to.
4. Apply in this order: structure and type, then components, then color, then motion, then security.
5. When reviewing, report findings by **rule ID** (for example `PDT-14`) with a one-line fix. Do not rewrite the whole design unless asked.
6. Prefer minimal, faithful edits to the user's existing work. Change what a rule flags and leave the rest.

## 2. The skills

| Skill | Use it for | Rule IDs |
|---|---|---|
| `ui-anti-slop` | Spotting and removing the generic "AI-generated website" look | UAS-01..20 |
| `practical-design-tips` | 20 concrete CSS/layout/copy fixes for everyday UI | PDT-01..20 |
| `concentric-radius` | Border radius on nested rounded elements (card with button inside) | CR-1..3 |
| `type-scale-ratios` | Choosing font sizes with a ratio instead of guessing | TS-1..5 |
| `design-vocabulary` | Exact meaning of 20 design and UI terms, so requests are precise | DV-01..20 |
| `ux-animation-principles` | 19 UX and motion principles with timing numbers | UXA-01..19 |
| `button-micro-interactions` | 11 button hover/click effect styles | BTN-01..11 |
| `hero-section-design` | Landing page hero sections (thin, draft) | HERO-* |
| `app-security-audit` | 14 ways users will break an app, and how to check each | SEC-01..14 |

## 2b. Taste skills (call by name, apply to parts only)

Taste skills capture a visual style from a reference site or image. They are **never loaded automatically**. Load one only when the user names it or clearly asks for that style, and **only for the parts they name**. Keep the host site's own tokens everywhere else. Borrow principles, not brand names, copy, logos or imagery. At most one taste skill at a time unless asked.

| Call name | Vibe | Parts you can lift |
|---|---|---|
| `arc-vhs-crt` | Retro media player: VHS tape carousel, timecode, B&W switch | tape-carousel, timecode, status-bar, bw-switch, key-hint, crt-mockup |
| `pragen-luxury-precision` | Calm Swiss-precision luxury, numbered bracket UI | bracket-ui, overlay-panels, dictionary-card, spec-list, faq-groups, interest-gate |
| `pragen-3d-showcase` | Rotatable 3D or 360 product stage, hotspots, colorways, night mode | the whole viewer module, mounted in one container |
| `desire-through-disruption` | Bold brand-agency showcase: stacked and fragmented giant type | stack-headline, fragment-title, italic-accent, work-index, view-toggle, micro-glyphs, marquee |
| `odometer-studio` | Numbers-first studio portfolio with rolling digits and an ROI calculator | odometer, count-loader, meta-strip, works-rail, roi-calc, process-steps |
| `code-as-copy` | Developer portfolio where code syntax is the typography | tag-logo, code-list, sound-toggle, hover-swap, value-wall, bracket-buttons, lang-switch |
| `pixel-grid-modernism` | Neon-green/black/cream pixel mosaic and grid-built type | pixel-mosaic, stair-gallery, split-stage, slab-display, grid-type, meta-line |
| `ink-on-black-cover` | 1984 print-cover look: black, cropped lowercase title, 3x3 brush marks | crop-title, issue-number, mark-grid, meta-note, black-stock |
| `flat-block-glyph` | Flat color squares with one repeated glyph on black | black-canvas, block-cascade, repeat-glyph, corner-logo |

**Pending:** a taste reference for mayakhalil.com was requested but the site blocked automated access, so no skill exists for it. Send screenshots or a description to add one.

**Example calls**

- "Use `pragen-3d-showcase` for the product section only. Keep my header and footer."
- "Use `arc-vhs-crt` for the projects carousel, nothing else."
- "Use `odometer-studio` for the stats counters and the ROI calculator."

## 2c. Working with the existing `ponytail` skill

`ponytail` is a separate skill the user already has. Gable does not replace it and does not copy its contents.

1. If `ponytail` is installed, load it together with Gable. Gable routes; `ponytail` keeps doing whatever it already does.
2. For anything `ponytail` covers, follow `ponytail`. If it disagrees with a rule in this pack, **`ponytail` wins**, because it is the user's own skill. Mention the difference in one line.
3. For everything else, use the skills and component finder in this file.
4. Do not assume what `ponytail` contains. If it is not installed or you are unsure what it covers, say so and continue with the pack.

**To finish the integration:** add one row to the component finder below for each area `ponytail` handles (for example `| <component> | ponytail | <section> |`). That needs the contents of `ponytail`'s `SKILL.md`, which were not available when this pack was written.

## 3. Component finder: where to look

| Component / concern | Load | Most relevant rules |
|---|---|---|
| Primary button, CTA | `practical-design-tips`, `ui-anti-slop`, `button-micro-interactions` | PDT-02, 14, 20 / UAS-10 |
| Destructive action (Delete next to Save) | `practical-design-tips` | PDT-05 |
| Button label wording | `practical-design-tips` | PDT-14 |
| Button hover or click effect | `button-micro-interactions`, `ux-animation-principles` | BTN-*, UXA-18 |
| Card with a button inside, nested rounded boxes | `concentric-radius` | CR-1..3 |
| Pill-shaped everything, uniform rounding | `ui-anti-slop`, `concentric-radius` | UAS-13 |
| Form fields, login, signup | `practical-design-tips`, `app-security-audit` | PDT-11 / SEC-08, 09 |
| Toast, snackbar, notification | `practical-design-tips`, `design-vocabulary` | PDT-13 |
| Table, prices, any column of numbers | `practical-design-tips`, `design-vocabulary` | PDT-17 / DV-03 |
| Stacked label under a number or stat | `practical-design-tips` | PDT-18 |
| Headings and font sizes | `type-scale-ratios`, `practical-design-tips` | TS-*, PDT-06, 15 |
| Body paragraphs, line length, widows | `practical-design-tips`, `design-vocabulary` | PDT-01, 03 / DV-12, 15 |
| Text on colored backgrounds | `practical-design-tips` | PDT-09 |
| Grays, color palettes, dark mode | `practical-design-tips`, `ui-anti-slop` | PDT-04, 12, 16 / UAS-01..03 |
| Shadows | `practical-design-tips` | PDT-07 |
| Empty state | `practical-design-tips` | PDT-19 |
| Landing page hero | `hero-section-design`, `ui-anti-slop`, `practical-design-tips` | HERO-*, UAS-06..09, PDT-20 |
| Feature grid, stat strip, testimonials | `ui-anti-slop` | UAS-11, 15, 17, 18 |
| Navigation | `ui-anti-slop` | UAS-05 |
| Menus, popovers, modals opening | `ux-animation-principles`, `design-vocabulary` | UXA-02 / DV-10 |
| Lists that load, search results | `ux-animation-principles`, `design-vocabulary` | UXA-06, 03 / DV-04, 06 |
| Page or screen transitions | `design-vocabulary`, `ux-animation-principles` | DV-20, UXA-15 |
| Mobile screens | `design-vocabulary` | DV-08, 13 |
| Pricing or option lists | `ux-animation-principles` | UXA-13, 10 |
| Auth, payments, checkout, uploads | `app-security-audit` | SEC-* |
| API keys, `.env`, database access | `app-security-audit` | SEC-03, 13, 14 |
| AI or chatbot features | `app-security-audit` | SEC-10 |
| Product viewer, 360 view, configurator | `pragen-3d-showcase` (taste) | whole module |
| Project carousel or media-player feel | `arc-vhs-crt` (taste) | tape-carousel |
| Animated stat counters, ROI calculator | `odometer-studio` (taste) | odometer, roi-calc |
| Numbered bracket nav, spec accordions, FAQ groups | `pragen-luxury-precision` (taste) | bracket-ui, spec-list, faq-groups |
| Agency work index, oversized stacked headlines | `desire-through-disruption` (taste) | work-index, stack-headline |
| Developer portfolio, client list, sound toggle | `code-as-copy` (taste) | code-list, sound-toggle |
| Event site, pixel texture, grid-built type | `pixel-grid-modernism` (taste) | split-stage, pixel-mosaic |
| Cover, intro screen, section opener (print feel) | `ink-on-black-cover` (taste) | crop-title, mark-grid |
| Launch slide, announcement card, social header | `flat-block-glyph` (taste) | block-cascade |

## 4. Resolving conflicts

- `ui-anti-slop` targets **default, unearned** effects (a glow or gradient added because it is easy). `hero-section-design` covers **deliberate** ones tied to a brand or product. If a hero uses a glow on purpose, keep it, and say why.
- When two rules disagree on a number (for example animation timing), use the stricter one and mention the other.
- Rules are heuristics. The `practical-design-tips` video itself warns there are exceptions if you know what you are doing. If the user's design intentionally breaks a rule, flag it once and move on.

## 5. Provenance convention used in every skill

- **From the video** sections hold what the creator said or showed.
- **Added** sections hold material the pack's author added. Treat these as good defaults, not as the creator's claims.
- Anything marked **(interpretation)** or **(draft)** was not confirmed against the source and should be checked.

## 6. Sources

| Skill | Source creator (Instagram) |
|---|---|
| `ui-anti-slop` | @murphmaxxing |
| `practical-design-tips`, `design-vocabulary` | @charles.unemployed |
| `concentric-radius` | @ariakitjs |
| `type-scale-ratios` | @aevyvideoschool |
| `ux-animation-principles` | @bendoescareer |
| `app-security-audit` | @ryannaghib |
| `hero-section-design` | @marcelodesignxh |
| `button-micro-interactions` | title card only, creator unknown |
| `arc-vhs-crt` | arcmarumo.com (page text) and a CRT mockup image |
| `pragen-luxury-precision`, `pragen-3d-showcase` | pragenhatlen.com (page text; not seen rendered) |
| `desire-through-disruption` | wearebulletproof.com (page text; not seen rendered) |
| `odometer-studio` | revaprasetya.com (page text; not seen rendered) |
| `code-as-copy` | animaticss.com (page text; not seen rendered) |
| `pixel-grid-modernism` | two supplied images: an event site and a museum poster |
| `ink-on-black-cover` | one supplied image: a 1984 magazine cover |
| `flat-block-glyph` | one supplied image: a product announcement slide |

## 7. Installing for Gemini CLI

Copy each skill folder into `~/.gemini/skills/` (user scope) or `.gemini/skills/` (project scope; `.agents/skills/` also works). Each folder must contain a file named exactly `SKILL.md`. Run `/skills reload`, then `/skills list` to confirm.
