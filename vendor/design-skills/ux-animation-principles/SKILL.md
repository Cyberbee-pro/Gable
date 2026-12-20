---
name: ux-animation-principles
description: 19 UX and animation principles with a one-line rule and timing numbers each (exaggeration, origin awareness, staggering, squash and stretch, rubber banding, Doherty threshold, anticipation, Fitts's law, slow in/slow out, Hick's law, follow-through, arcs, Von Restorff effect, timing, interruptible motion, secondary action, solid drawing, frequency of use, peak-end rule). Use when designing or reviewing transitions, micro-interactions, menus, loading and response behavior.
---

# 19 principles of UX and animation

Source: "19 Principles of UX & Animation (in under 20 seconds)" by @bendoescareer. Each principle's one-line rule is from the video's on-screen captions (lightly paraphrased). The **Add** column and the implementation section are **added**.

| ID | Principle | Rule (video) | Add |
|---|---|---|---|
| UXA-01 | Exaggeration | Push it further than real life. A wrong passcode shakes the whole lock. | Make feedback unmistakable; keep it short. |
| UXA-02 | Origin awareness | Things should grow out of what you tapped, not pop in from nowhere. | Set `transform-origin` to the trigger. |
| UXA-03 | Staggering | Bring items in one after another, not all at once. | Small per-item delay, for example 30 to 60ms. |
| UXA-04 | Squash and stretch | Let it squish and stretch so it feels soft, not stiff. | Slight scale changes along the motion axis. |
| UXA-05 | Rubber banding | Pull past the end and it stretches, then springs back. | Use for scroll or drag limits. |
| UXA-06 | Doherty threshold | Answer in under 400ms or it feels like waiting. | Show skeletons or instant feedback if work takes longer. |
| UXA-07 | Anticipation | A small wind-up tells you what's about to happen. | Tiny reverse motion before the main one. |
| UXA-08 | Fitts's law | Bigger and closer is faster to hit. Put the button near the cursor. | Large targets, near where attention already is. |
| UXA-09 | Slow in, slow out | Nothing real starts or stops instantly. Ease in, ease out. | Avoid `linear` for movement. |
| UXA-10 | Hick's law | Fewer choices, faster picks. A short menu is tapped quicker. | Trim options; group or hide extras. |
| UXA-11 | Follow-through | Details keep moving a beat after the main thing stops. | Let secondary parts settle with a delay. |
| UXA-12 | Arcs | Real things move in curves, not straight lines. | Curve paths between positions. |
| UXA-13 | Von Restorff effect | The one that looks different gets noticed. Make your pick stand out. | Highlight one recommended option. |
| UXA-14 | Timing | Too slow feels laggy, too fast feels jumpy. Keep it under 300ms. | Typical UI: 150 to 300ms. |
| UXA-15 | Interruptible motion | Let people change their mind mid-animation. A tap reverses it. | Transitions or springs, not locked keyframes. |
| UXA-16 | Secondary action | A small extra motion backs up the main one. The heart bursts. | One supporting accent, not several. |
| UXA-17 | Solid drawing | Give flat UI some depth. The cover tilts toward your cursor. | Subtle perspective or parallax. |
| UXA-18 | Frequency of use | If people do it 50 times a day, skip the animation. | Drop or shorten motion on repeated actions. |
| UXA-19 | Peak-end rule | People remember the best part and the ending. End on a win. | Add a satisfying success moment at completion. |

## Implementation defaults (added)

- Entering elements: ease-out. Leaving elements: ease-in. Moving: ease-in-out.
- Animate `transform` and `opacity` where possible.
- Respect reduced-motion:

```css
@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

- Use motion to explain cause and effect, not decoration.

## Tensions to watch

- UXA-01 (exaggerate) vs UXA-18 (skip frequent animations): exaggerate rare, meaningful events; keep common ones quiet.
- UXA-14 (under 300ms) vs UXA-19 (celebrate): the success moment can run longer because it is rare.
- UXA-16 and UXA-19 add flair; `ui-anti-slop` UAS-19/20 asks for one bright moment, not constant bouncing.

## Review format

```
UXA-06 Search results appear after ~800ms with no feedback -> add skeleton rows at once.
UXA-15 Sheet can't be dismissed until the animation ends -> make it reversible.
```

## Related

`design-vocabulary` (origin-aware, stagger, interruptible, shared element), `button-micro-interactions`.
