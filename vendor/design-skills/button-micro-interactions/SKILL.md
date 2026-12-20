---
name: button-micro-interactions
description: Names and general guidance for 11 button interaction styles (fast forward, liquid arrow, bouncy, pixel dissolve, arrow reveal, side swap, arrow shift, rollover, liquid glass, viewfinder, dock) meant to feel crafted rather than generic. DRAFT built from a title card only. Use when asked for a distinctive hover or click effect on a button, and verify specifics with the user.
---

# Button micro-interactions (draft)

**Status: draft, low confidence.** The source is a title card, "11 buttons that don't feel like AI slop". Only the 11 names are confirmed. The creator is not identified and no narration or demo was available. Descriptions below are **(interpretation)** of each name. Do not present them as what the video showed. Ask the user for frames or a transcript to confirm.

## The 11 names (from the card)

| ID | Name | Likely idea (interpretation) |
|---|---|---|
| BTN-01 | Fast forward | Chevrons or an arrow sweep forward on hover, like a media control. |
| BTN-02 | Liquid arrow | An arrow that morphs or stretches fluidly on hover. |
| BTN-03 | Bouncy | A spring-like press or release. |
| BTN-04 | Pixel dissolve | Label or background dissolves into pixels and resolves back. |
| BTN-05 | Arrow reveal | An arrow slides in beside the label on hover. |
| BTN-06 | Side swap | Label and icon trade sides or slide past each other. |
| BTN-07 | Arrow shift | The arrow nudges sideways on hover. |
| BTN-08 | Rollover | The label rolls up and a duplicate rolls in from below. |
| BTN-09 | Liquid glass | A translucent, refractive, glassy surface that reacts to the pointer. |
| BTN-10 | Viewfinder | Camera-style corner brackets appear or close in around the button. |
| BTN-11 | Dock | Neighboring buttons scale up as the pointer nears one, like a macOS dock. |

## General rules for any of them (added)

- One effect per button. Pair with `ui-anti-slop` UAS-19/20: avoid constant bounce.
- Keep duration within 150 to 300ms (`ux-animation-principles` UXA-14) and make it interruptible (UXA-15).
- Animate `transform` and `opacity`. Add `:focus-visible` styles that match hover.
- Hover does not exist on touch devices. The resting state must already read as a button (affordance).
- Respect `prefers-reduced-motion`.
- Keep the label readable at every frame, and keep the click target at least 44px tall.
- Label wording still follows `practical-design-tips` PDT-14.

## Minimal example: rollover (added)

```css
.btn-roll { position: relative; overflow: hidden; height: 44px; padding: 0 20px; }
.btn-roll span { display: block; transition: transform .25s cubic-bezier(.2,.7,.2,1); }
.btn-roll::after { content: attr(data-label); position: absolute; inset: 0; display: grid;
  place-items: center; transform: translateY(100%); transition: transform .25s cubic-bezier(.2,.7,.2,1); }
.btn-roll:hover span { transform: translateY(-100%); }
.btn-roll:hover::after { transform: translateY(0); }
```
