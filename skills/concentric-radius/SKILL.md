---
name: concentric-radius
description: How to set border-radius on a rounded element nested inside another rounded container (a button inside a card, an image inside a frame) so the corners share a center. Covers the subtraction formula, counting the border, and the large-gap exception. Use when styling cards, buttons in cards, inputs in panels, or any nested rounded boxes. Includes reference images.
---

# Concentric border radius

## Reference images (look first)

Before designing, open and study the images in `images/`. They carry more of the style than the words do. Use them to match proportions, spacing and mood, then follow the written rules.

| File | What it is | What to notice |
|---|---|---|
| `images/concentric-radius-diagram.png` | Diagram (drawn by the pack author) | Wrong (same radius on both) versus right (inner = outer - padding), the formula, and the shape of the large-gap rule. |

Pictures show the qualities of a style. Do not copy their text, logos, photographs or artwork. Schematics and diagrams were drawn by the pack author to show layout; they are not screenshots of the real sites.

Source: a video by @ariakitjs that shows the idea with a "Checkout flow.fig" card and an "Open file" button. The numbers below are the ones shown in the video. The CSS is **added**.

**Why it matters (video):** if you don't do this, "your UI will always look like slop". Two details are missing in most UI: the *same center* for inner and outer corner arcs, and the *gap* between the edges.

## CR-1: Share the center

The inner radius equals the outer radius minus the padding between them.

```
inner radius = outer radius - padding
12 - 4 = 8
```

- Change the padding and the inner radius must change with it (video: 12 - 5 = 7).
- This is called **concentric** border radius.

## CR-2: Count the border

A border adds to the gap. Even a 1px border shifts the centers if you ignore it.

```
inner radius = outer radius - border - padding
12 - 1 - 7 = 4
```

- More padding means a smaller inner radius.

## CR-3: The exception (large gaps)

The subtraction only works while the gap is smaller than the outer radius.

1. Follow the concentric formula while the result is above about half the card's radius.
2. Once it would drop to half the outer radius, hold it there. Never let it fall to 0 (video: "never go below" that floor).
3. When the gap is large enough that the element sits clearly apart from the corner, switch to the element's **own radius**, which can grow back up toward the card's radius (the video's graph shows a plateau at 6 for a 12px card, then a rise).

## Implementation (added)

```css
.card {
  --radius: 12px;
  --pad: 4px;
  --border: 1px;
  border: var(--border) solid var(--line);
  padding: var(--pad);
  border-radius: var(--radius);
}
.card .inner {
  /* concentric, floored at half the outer radius */
  border-radius: max(
    calc(var(--radius) - var(--border) - var(--pad)),
    calc(var(--radius) / 2)
  );
}
```

For large gaps, set the inner element's radius by hand and stop using the formula.

## Checklist

- [ ] Every nested rounded element has a radius derived from its parent, not a random value.
- [ ] Border width was included in the padding term.
- [ ] No inner corner is sharper than half the outer radius unless it is intentionally square.
- [ ] Large-gap elements use their own radius.

## Related

`ui-anti-slop` UAS-13 (everything is a pill).
