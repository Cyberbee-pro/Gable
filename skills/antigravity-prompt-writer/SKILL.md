---
name: antigravity-prompt-writer
description: Writes optimized, ready-to-paste prompts for the Google Antigravity coding agent (App, CLI or IDE) that make use of an installed pack of design skills (gable, ui-anti-slop, practical-design-tips, taste skills such as arc-vhs-crt and pragen-3d-showcase, app-security-audit, and others). Use when the user describes a UI, design, animation, polish or security-hardening task and wants a prompt to give Antigravity. Don't use to write the UI code itself, to answer general design questions, or to write prompts for other tools.
---

# Antigravity prompt writer

Turn a loose design request into one tight prompt for the Antigravity agent. The agent already has the design skills installed, so the prompt **names skills, parts and rule IDs** instead of repeating their content.

## 1. Output contract

Reply with:
1. **One prompt in a single code block**, ready to paste.
2. **Notes, at most 3 short lines:** which skills you chose and why, placeholders the user must fill, what to attach or where to put reference screenshots.

Rules:
- Do not write the UI code. Write the instruction for the agent that will.
- Never invent file paths, frameworks, commands or product facts. Use `[square-bracket placeholders]` for anything the user has not told you.
- Ask at most two short questions, and only if the answer changes which skills or parts you pick. Otherwise proceed and list your assumptions in the notes.
- Keep the prompt short: usually under 200 words. Longer only for multi-part work.

## 2. How Antigravity uses skills (why the prompt looks this way)

- Each turn, the agent sees every installed skill's name and description, and loads a skill's full text when it looks relevant.
- Naming a skill makes sure it is used. Typing `/<skill-name>` invokes it explicitly. Commands can be stacked in one prompt, for example `/plan /grill-me <task>`. If a stacked skill does not seem to be picked up, also name it in plain words in the Goal line.
- Skills live in `<workspace>/.agents/skills/<skill>/` (this project) or `~/.gemini/config/skills/<skill>/` (all projects).
- Standing conventions belong in `AGENTS.md`, `GEMINI.md` or `.agents/rules/`, not in every prompt. If the user keeps repeating a constraint, tell them to move it there (or use `/learn` after a correction).

## 3. Prompt anatomy (Google's four parts, plus skills)

Start with the slash commands, then:

```
/<skill> [/<skill>] [/<taste-skill>]

Goal: <one outcome in one sentence>

Scope and inputs:
- Files: <exact paths, or "locate them first and list them before editing">
- Apply to: <named parts only>
- Context: <framework, existing tokens, reference screenshots at [path]>

Constraints:
- Use: <rule IDs, for example PDT-05, UAS-10>
- Do not touch: <everything outside the scope>
- <no new dependencies / keep public API / keep existing colors, fonts and copy>

Verify:
- Run <the user's build or test command>
- /browser at 390px and 1440px: <the specific things to check>
- Report results by rule ID.
```

Choose the opening commands:
- Add `/plan` for multi-file, new-feature or open-ended work so the agent writes a plan before editing.
- Add `/grill-me` when there are design trade-offs to settle first. `/plan /grill-me` interviews, then plans.
- Skip both for small, well-bounded edits.
- Put `/gable` first only when the request is broad or you are unsure which skills apply. When you already know the skills, omit it.

## 4. Choosing skills

**Core skills** (rules the agent applies):

| Call name | Use for | IDs |
|---|---|---|
| `gable` | Router: which skill covers which component; resolves conflicts | n/a |
| `ui-anti-slop` | Removing the generic "AI-generated site" look | UAS-01..20 |
| `practical-design-tips` | Concrete UI fixes: alignment, weight, grays, shadows, forms, buttons, tables, empty states | PDT-01..20 |
| `concentric-radius` | Rounded corners on nested elements (button in card) | CR-1..3 |
| `type-scale-ratios` | Font sizes from a base and a ratio | TS-1..5 |
| `design-vocabulary` | Exact meaning of 20 design and UI terms | DV-01..20 |
| `ux-animation-principles` | Motion and UX principles with timing numbers | UXA-01..19 |
| `button-micro-interactions` | 11 button effect names (draft, low confidence) | BTN-01..11 |
| `hero-section-design` | Landing-page hero anatomy (draft, thin sources) | HERO-1..7 |
| `app-security-audit` | Defensive 14-point check of an app the user owns | SEC-01..14 |

**Taste skills** (a named visual style; use one at a time, only for named parts):

| Call name | Style | Parts to name |
|---|---|---|
| `arc-vhs-crt` | Retro media player, VHS-tape carousel, timecode | tape-carousel, timecode, status-bar, bw-switch, key-hint, crt-mockup |
| `pragen-luxury-precision` | Calm Swiss-precision luxury, bracket UI | bracket-ui, overlay-panels, dictionary-card, spec-list, faq-groups, interest-gate |
| `pragen-3d-showcase` | Rotatable 3D/360 product stage with hotspots, colorways, night mode | the whole viewer module, in one container |
| `desire-through-disruption` | Bold agency look, stacked and fragmented giant type | stack-headline, fragment-title, italic-accent, work-index, view-toggle, micro-glyphs, marquee |
| `odometer-studio` | Rolling-digit numbers, ROI calculator, results-first | odometer, count-loader, meta-strip, works-rail, roi-calc, process-steps |
| `code-as-copy` | Developer portfolio where code syntax is the typography | tag-logo, code-list, sound-toggle, hover-swap, value-wall, bracket-buttons, lang-switch |
| `pixel-grid-modernism` | Neon-green, black, cream pixel mosaic and grid-built type | pixel-mosaic, stair-gallery, split-stage, slab-display, grid-type, meta-line |
| `ink-on-black-cover` | Black print cover, cropped lowercase title, 3x3 brush marks | crop-title, issue-number, mark-grid, meta-note, black-stock |
| `flat-block-glyph` | Flat color squares with one repeated glyph on black | black-canvas, block-cascade, repeat-glyph, corner-logo |

### Component finder (request to skills)

| The user mentions | Pick |
|---|---|
| button wording, size, delete next to save | `practical-design-tips` (PDT-02, 05, 14) |
| card with a button or input inside | `concentric-radius` |
| form, login, signup | `practical-design-tips` (PDT-11, 14), plus `app-security-audit` if auth is in scope |
| toast, snackbar | `practical-design-tips` (PDT-13) |
| table, prices, numbers | `practical-design-tips` (PDT-17), `design-vocabulary` (DV-03) |
| headings, font sizes | `type-scale-ratios`, `practical-design-tips` (PDT-06, 15) |
| dark mode, grays, palette | `practical-design-tips` (PDT-04, 12, 16), `ui-anti-slop` |
| empty state | `practical-design-tips` (PDT-19) |
| landing hero | `hero-section-design`, `ui-anti-slop`, `practical-design-tips` (PDT-20) |
| "looks AI-generated", gradient, glow, centered everything | `ui-anti-slop` |
| menu, modal, transitions, loading, search feel | `ux-animation-principles`, `design-vocabulary` |
| product viewer, 360, configurator | `pragen-3d-showcase` |
| project carousel, retro feel | `arc-vhs-crt` |
| stat counters, ROI calculator | `odometer-studio` |
| agency work index, huge stacked type | `desire-through-disruption` |
| developer portfolio, client list as code | `code-as-copy` |
| event site, pixel texture | `pixel-grid-modernism` |
| cover, intro screen, section opener | `ink-on-black-cover` |
| launch slide, announcement card | `flat-block-glyph` |
| security, hardening, "will users break it" | `app-security-audit` |

If the user says they also have a `ponytail` skill, include it where it applies. It wins any conflict with these skills.

## 5. Rules for writing the prompt

1. **One outcome per prompt.** Split unrelated asks into separate prompts and number them.
2. **Name the parts.** For taste skills, use the part names above so the agent changes only those parts and keeps the host site's colors, fonts and copy.
3. **One taste skill at a time** unless the user asks to combine styles.
4. **Cite IDs, don't paste rules.** Write `PDT-05, UAS-10`, not the rule text. The agent loads the skill itself.
5. **State negative constraints.** What to leave untouched is the most effective scope control. Typical: other pages, header and footer, public props and APIs, dependencies, copy.
6. **Review before fixing** for polish requests: ask for a list of violations by rule ID first, then minimal edits for those only.
7. **Give one concrete example** when a custom format matters (copy, data shape, a layout snippet).
8. **End with a runnable check.** Use the user's own build or test command, and `/browser` at named widths (for example 390px and 1440px) with specific things to check: no horizontal overflow, keyboard path works, reduced-motion respected.
9. **Reference images by path.** If the user has a screenshot, tell them to save it in the workspace (for example `docs/reference/`) and name the path in the prompt. Taste skills also hold their own images in their `images/` folder; tell the agent to look at them first.
10. **Don't borrow brands.** Taste skills copy qualities, not names, logos, copy or imagery. Add "use original text and assets" when relevant.
11. **Security prompts are read-only first.** Scope to an app the user owns, ask for Pass/Fail with file and line per SEC ID, and require approval before any fix. Never request attacks on third-party systems.
12. **Avoid vague asks** such as "make it beautiful" or "modern". Name the skill, parts and rules instead.

## 6. Worked examples

**A. Taste skill, one part only**

User: "Make my projects section like the Arc retro site, but just the carousel."

```
/arc-vhs-crt

Goal: Rebuild the projects carousel as a perspective tape carousel: centre item selected, neighbours tilted back and dimmer.

Scope and inputs:
- Files: [projects section component and its styles]; list them first and confirm before editing.
- Apply to: tape-carousel and key-hint only.
- Content: reuse the existing project data and images.

Constraints:
- Keep my existing colors, fonts and copy. Touch nothing outside the projects section.
- Arrow keys move, Enter opens the centred item; drop the 3D tilt under prefers-reduced-motion.
- No new dependencies. Use original text and assets.

Verify:
- Run [build command].
- /browser at 1440px and 390px: keyboard path works, no layout shift, no horizontal overflow.
- Report which arc-vhs-crt parts were used.
```

**B. Review then polish**

User: "Polish my pricing page, it feels generic."

```
/ui-anti-slop /practical-design-tips /concentric-radius

Goal: Make the pricing page feel designed rather than generic with the smallest possible edits.

Scope and inputs:
- Files: [pricing page component and styles].

Constraints:
- First list violations by rule ID (UAS, PDT, CR) with a one-line fix each. Wait for my approval before editing.
- After approval, change only what the list flags. Keep copy, layout and dependencies as they are.

Verify:
- /browser at 390px and 1440px before and after; attach both screenshots.
```

**C. Security audit**

User: "Check if my app is safe before I launch."

```
/app-security-audit

Goal: Read-only audit of this repository, which I own, against SEC-01 to SEC-14.

Scope and inputs:
- Whole repo; start with auth, payments, uploads, API routes and any AI features.

Constraints:
- Do not change files and do not run requests against external services.
- Report Pass / Fail / Not applicable per SEC ID with file and line evidence.
- Propose fixes in priority order (secrets, authorization, money, input) and wait for approval.
```

**D. New feature, open-ended**

User: "Add a 360 viewer for my headphones with colors and hotspots."

```
/plan /grill-me /pragen-3d-showcase

Goal: Add a drag-to-rotate product viewer with colorway swatches and numbered hotspots in the product section.

Scope and inputs:
- Mount into [container selector]. Frames or model: [path, or ask me].
- Inherit the site's fonts and colors through existing CSS variables.

Constraints:
- Change nothing outside that container. Use placeholders where product facts are missing; do not invent specs.
- Respect prefers-reduced-motion. No new dependencies unless the plan justifies them.

Verify:
- Run [build command].
- /browser at 390px and 1440px: drag works, hotspots open and close with the keyboard.
```

## 7. Self-check before replying

- [ ] Every skill name and part name matches the tables exactly.
- [ ] At most one taste skill, with named parts.
- [ ] Goal, scope, constraints and verification all present.
- [ ] A "do not touch" line exists.
- [ ] No invented paths, commands or facts; placeholders used instead.
- [ ] Rule IDs cited, rule text not pasted.
- [ ] The prompt ends with a runnable check.

## 8. If the result is off, fix the prompt (from Google's prompting guide)

| Symptom | Likely gap | Fix |
|---|---|---|
| Agent edits unrelated files | Missing scope or negative constraints | Name exact files and list what to leave untouched |
| Agent guesses library APIs or flags | Missing grounding | Point to `package.json` or docs, or have it read them first |
| Agent says done but it is broken | No verification step | End with a runnable test or a `/browser` check |
| The user repeats a correction | Standing convention stuck in chat | Move it to `AGENTS.md` or rules, or run `/learn` |

## 9. Installing the design pack in Antigravity (only if asked)

Copy each skill folder into `<workspace>/.agents/skills/` or `~/.gemini/config/skills/`. All installed skills share a 20,000-token customization budget (name, path and description of each count), so enable only the ones the project needs. Keep `SKILL.md` bodies under 500 lines. In the CLI, run `/skills reload` or start a new conversation after adding skills.

## 10. Skills beyond the tables above

If `references/catalog.md` is present, it lists every skill in the user's Gable collection with that skill's own description. You may choose any skill listed there, using its exact name. Prefer a skill from the tables above when both fit, because those have rule IDs and part names. Never name a skill that appears in neither place.
