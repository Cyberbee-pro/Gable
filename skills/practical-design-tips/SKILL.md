---
name: practical-design-tips
description: 20 concrete everyday UI fixes with CSS examples, such as left-aligning long text, button text size, tinted grays, layered shadows, baseline alignment, labels over placeholders, right-aligned numbers, empty-state CTAs and bigger landing page CTAs. Use when polishing or reviewing a screen, form, button, table, heading, toast or color palette.
---

# 20 practical design tips

Source: "20 Practical Design Tips (in under 60 seconds)" by @charles.unemployed. The list comes from the video's slide. The wording of each rule and the CSS shown in demos come from the video's narration and demos. The **Added** column is extra guidance, not from the video.

The creator notes these are not hard laws; there are exceptions if you know what you are doing.

| ID | Rule (video) | CSS or example | Added |
|---|---|---|---|
| PDT-01 | Left-align long text. Don't center long paragraphs. | `p { text-align: left; }` (not `center`) | Centering is fine for one or two short lines. |
| PDT-02 | Button text is about half the button's height. | Before-demo: `.btn { padding: 24px 22px; }`; size text to roughly half the button height | If text feels cramped, add padding rather than shrinking text. |
| PDT-03 | Keep body text regular weight. "If everything is bold, nothing stands out." | `p { font-weight: 400; }` (the bad demo used 600) | Reserve bold for the few things that need it. |
| PDT-04 | Tint your grays blue. Pure gray looks dull. | Bad: `--gray-100: #f4f4f4` | Use a slight cool tint, for example a very low-saturation blue hue. |
| PDT-05 | Keep Delete far from Save. | `.delete { margin-right: auto; }` pushes it to the left of the dialog footer | Destructive actions should also use a distinct style. |
| PDT-06 | Headlines need a tighter line height than body. | Bad: `h1 { line-height: 1.5; }` | Around 1.1 to 1.25 for large headings is a common range. |
| PDT-07 | Layer your shadows. One big shadow can look fake. | Several small shadows stacked | Two or three layers with growing blur and low opacity. |
| PDT-08 | Use sentence case for labels, not title case. | "Save changes", not "Save Changes" | Keep proper nouns capitalized. |
| PDT-09 | Tint text on colored backgrounds instead of using black or gray. | `color: #92400e` on a yellow banner | Pick a dark shade of the same hue as the background. |
| PDT-10 | Align mixed text sizes on the baseline, not the center. | `.price { align-items: baseline; }` | Applies to "$24 /month" style pairs. |
| PDT-11 | Labels on top of fields, not placeholders. Placeholders disappear when you type. | Visible `<label>` above each input | Always connect with `for`/`id` for accessibility. |
| PDT-12 | Keep one hue across all shades of a color. | Bad demo mixed `hsl(196 ...)` and `hsl(252 ...)` blues | Vary lightness (and a little saturation), not hue. |
| PDT-13 | More padding on the sides than on top and bottom. | Bad: `.toast { padding: 12px; }` | A pattern like `12px 16px` or `10px 20px` reads better on pills and toasts. |
| PDT-14 | Say what buttons do. Don't label them "Submit". | "Pay $48.00" instead of "Submit" | Verb plus object: "Create account", "Send invite". |
| PDT-15 | More space above headings than below, so a heading groups with its content. | Bad: `h2 { margin: 24px 0; }` | Example: bigger top margin than bottom margin. |
| PDT-16 | In dark mode, tone down brand colors. | Bad: `--brand: #0000ff` fully saturated | Lower saturation and raise lightness a little on dark backgrounds. |
| PDT-17 | Right-align numbers in tables so digits line up. | `td.amount { text-align: right; }` | Pair with tabular numbers (see `design-vocabulary` DV-03). |
| PDT-18 | When you stack text, space it by the smaller text's height. | Bad: `.label { margin-top: 0; }` | Use the smaller text's line height as the gap. |
| PDT-19 | Add a CTA to every empty state. | "No projects found." plus a button | Say what to do next, not just that nothing exists. |
| PDT-20 | On landing pages, make the CTA way bigger than what feels normal. | Bad: `.cta { font-size: 20px; }` | Make it clearly the largest interactive element in the hero. |

## How to apply

1. Scan the screen for each element type: paragraph, button, form, table, heading, toast, empty state, palette.
2. Cite violations by ID.
3. Show the smallest CSS or copy change.

## Related

- Type sizes: `type-scale-ratios`
- Nested radius on cards and buttons: `concentric-radius`
- Generic "AI look" problems: `ui-anti-slop`
