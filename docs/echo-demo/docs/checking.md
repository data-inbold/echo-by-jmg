# Checking a page

How the demo is checked, and how to check a page you build from it, in any stack.

## Widths

Every page at **320, 375, 390 and 768px**, at **1024px** (tablet landscape, still the mobile and tablet layout) and at **200% zoom**. The hand-off is mobile: desktop (1280px and up) is not checked.

Headless Chrome won't size a window under about 500px: a `--window-size=375,…` screenshot shows a cropped 500px layout. Emulate the width over the DevTools protocol instead: `Emulation.setDeviceMetricsOverride` with `{ width, height, deviceScaleFactor: 1, mobile: true }`, then navigate.

## What to check

| Check                    | How                                                                                                                                                                                                                           | Rule              |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Nothing scrolls sideways | `document.documentElement.scrollWidth === innerWidth`. Again with `body { overflow-x: visible }` set, to find what the clip hides, and inside each open sheet (`scrollWidth` of the popover)                                  | 5                 |
| Roles only               | the computed `font-size` of every text element is one of the roles at that width; under 18px the weight is 400 or more                                                                                                        | 7                 |
| On the margin            | no text starts left of the container's padding, except in a bleed row, a sheet or the header and footer                                                                                                                       | 1                 |
| Spacing on the scale     | margins, paddings and gaps are 4px steps (1px borders and % image insets excepted)                                                                                                                                            | 3                 |
| No orphans               | for each heading, the text on its last line (read through `Range.getClientRects()` per character) is more than one word, at every width                                                                                       | 9                 |
| Grouping                 | in screenshots: gaps inside a card or column are at most half the gaps between them; no two parallel lines with only space between                                                                                            | 3, 4              |
| Behaviour                | every slider paged to the end and back (count, arrows, hidden when it fits); the header and the sticky bar on scroll down and up; the menu (sections open, a link closes it); search (empty, results, no results); thumbnails | 13, 16, 18, 24–27 |

Scroll each page through before measuring (lazy images, sliders measuring themselves), then back to the top.

## Results (Dec 2026)

- No sideways scroll on any page at any width, with the clip on or off, and in every sheet. The old-browser fallback (no `overflow-x: clip`) also holds.
- Not checked yet: real devices (Chrome's device emulation only), a keyboard walk, screen readers. Accessibility is the next pass.
