---
name: code-as-copy
description: Taste skill modeled on a developer's portfolio (animaticss.com) that uses code syntax as typography - a closing-tag logo, client names written as code expressions, a sound on/off toggle written as a function call, hover-swap image tiles, a word wall of values and a bilingual switch. Use only when the user names "code-as-copy" or asks for a developer-portfolio style where code is part of the visual identity. Apply to named parts only. Includes reference images.
---

# code-as-copy: developer identity taste

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/code-copy-schematic.png` | Layout schematic (drawn by the pack author) | Closing-tag logo, sound toggle as a function call, split wordmark with value words, client list in code idioms, hover-swap tiles, bracket buttons. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork. Schematics and diagrams were drawn by the pack author to show layout; they are not screenshots of the real sites.

**Source and evidence.** Reference: animaticss.com (Spanish site with an English version). The pack author read the page's text and structure but did not see it rendered, so layout, colors and motion are **not** recorded, and guesses are marked **(interpretation)**.

## Scope control

Modular. "Use code-as-copy for the client list" means change only that list.

| Part | Name |
|---|---|
| Closing-tag wordmark | `tag-logo` |
| Clients written as code expressions | `code-list` |
| Sound toggle written as a function call | `sound-toggle` |
| Image tiles that swap on hover | `hover-swap` |
| Wall of value words | `value-wall` |
| `[ X ]` close and `[[ label ]]` buttons | `bracket-buttons` |
| Language switch | `lang-switch` |

## Observed

- **Logo:** `</animaticss>`.
- **Sound:** an invitation to enable sound, and a toggle written like `sound(off);(on);`.
- **Wordmark and headline:** a split wordmark (ANIMA / TICSS) and a headline whose letters appear doubled in the extracted text (**interpretation:** two stacked copies for a roll or scramble effect).
- **Tiles:** three large tiles (Services, About, Process), each with a normal and a hover image.
- **Value wall:** a run of single words in capitals: precision, detail, interaction, movement, experience, rhythm, fluidity, elegance, impact, character, identity, quality, coherence, expressiveness, immersive, avant-garde, intention.
- **Panels:** open and close with `[ X ]`; the project link is `[[ Ver proyecto ]]` (view project); a counter like `01/12`.
- **Client list:** every client name written in a different code idiom (tag pairs, template strings, function calls, arrays, object keys), linking to the live site.
- **Positioning:** custom web development for design studios, matching the design to the pixel; the footer says "I solve problems" and "Let's make something incredible together".
- **Language:** an EN switch next to the default Spanish.

## Recipe (added)

```html
<a class="client" href="https://example.com"><code>&lt;/studio&gt; 'studio', studio();</code></a>
<button class="snd" aria-pressed="false">sound(<b>off</b>);</button>
```
```css
code, .snd { font-family: ui-monospace, "JetBrains Mono", monospace; }
.tile img.hover { position: absolute; inset: 0; opacity: 0; transition: opacity .25s; }
.tile:hover img.hover, .tile:focus-visible img.hover { opacity: 1; }
```

## Rules

- Code is decoration and identity, never the only way to read a client's name. Keep an accessible name (`aria-label="Studio Manzanero"`).
- Pick one family of syntax and stay consistent in each list, or vary on purpose, not randomly.
- Sound is off by default and clearly toggleable; remember the choice.
- Hover swaps need a tap equivalent on touch devices.
- Give the page a real language switch with `lang` attributes, not auto-translation.
- Don't copy the developer's name, client list or imagery.

## Pairs well with

`design-vocabulary` (DV-16 affordance), `ux-animation-principles` (UXA-18: don't animate things people do constantly).

## Example

**Prompt:** Use /code-as-copy for my client list.

**A good result has:**
- Each client written as a code expression, with an accessible name for screen readers.
- Hover-swap thumbnails with a tap alternative on touch devices.
- Sound, if present, off by default.
