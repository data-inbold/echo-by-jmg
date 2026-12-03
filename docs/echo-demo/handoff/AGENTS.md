# EchoByJMG: rules for this codebase

<!-- How to use: copy this file into the root of the EchoByJMG production codebase, as AGENTS.md (Codex, Cursor and
     most assistants) or CLAUDE.md (Claude Code), or append it to the one you have. Put the echo-demo repo next to
     your project, or inside it as echo-demo/. If it sits somewhere else, replace `echo-demo/` below with its path.
     Then every session in your project starts with these rules. -->

This is the EchoByJMG online shop (a Shopify store). Every page follows the **EchoByJMG design system**. Its rules hold whatever this codebase is built with (Liquid theme, Hydrogen, or another stack): build them with this codebase's own components.

## The reference: `echo-demo/`

`echo-demo/` is a working demo of four pages (Home, About, Collection, Product) built on the system, in Astro and Tailwind. **It is read-only: never edit it.** Read it, then build the same thing here in this codebase's own stack. Port what a part does (layout, spacing, type roles, behaviour), never its Astro or Tailwind syntax.

| Need                                                              | Read                                                                                                                                                |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| A part's colours, type, sizes and spacing (use the mobile values) | `echo-demo/design-system/DESIGN.md`, **Components** table                                                                                           |
| The patterns every page follows (27 rules, summarised below)      | `echo-demo/design-system/DESIGN.md`, **Mobile and UX rules**                                                                                        |
| How each rule is built, with notes for Liquid and Hydrogen        | `echo-demo/docs/patterns.md`                                                                                                                        |
| The tokens as code                                                | `echo-demo/design-system/base.css` (plain CSS) or `echo-demo/src/styles/base.tailwind.css` (Tailwind v4)                                            |
| How a page looks and behaves                                      | the page file: `echo-demo/src/pages/index.astro` (Home), `pages/about-us.astro`, `collections/blankets.astro`, `products/hills-valleys-throw.astro` |
| How to check a page                                               | `echo-demo/docs/checking.md`                                                                                                                        |

Before building a part of a page: read its Components row, the rules that apply, its section in `patterns.md`, and the demo's markup for it. Then build it here.

**The design system is read-only.** Don't change a token, a role or a rule to make one page work. If something needs a change, stop and tell the user what and why: it goes to the design system's owner.

## Context

- **Scope: mobile.** This hand-off is the mobile design: everything below 1280px (phones, then tablets from 768px). Desktop (1280px and up) is out of scope: leave this codebase's desktop as it is, don't redesign it or hold it to the demo. Desktop values in the Components table and the demo's desktop layout are information, not requirements.
- **The live mobile site is not a reference.** It was never designed and its UX is poor: never copy a mobile layout from it. Mobile follows the rules below and the demo.
- Light only. No dark theme.

## Code rules

Names are given in plain CSS, with the Tailwind form in brackets.

1. **Colours: semantic only.**
   - Use `--txt-*`, `--bg-*` and `--bd-*` (Tailwind: `text-fg-*`, `bg-surface-*` / `bg-brand*`, `border-line-*`).
   - Never a hex, rgb or hsl, and never a primitive (`--neutral-500`) in a component.
   - The only values outside the system:
     - the rating stars' `#E2CFA8`;
     - the shade on photos and behind sheets, `rgb(0 0 0 / .3)`;
     - the doodle threads' blue, kept inside their SVGs.
2. **Text colour by rank.**
   - `--txt-strong` for headings, `--txt-default` for body.
   - Then, less and less important: `--txt-secondary`, `--txt-muted`, `--txt-subtle`, `--txt-disabled`. `--txt-inactive` is for a step that isn't open.
   - `--txt-brand` is brand-coloured UI text: outline buttons, text links, the current tab.
   - On `--bg-brand`: `--txt-on-brand`. On `--bg-dark` or a photo: `--txt-white`.
   - A field's edge is `--bd-strong`; `--bd-default` is a divider.
3. **Type: the roles only.**
   - `h1`…`h6`, or the classes `.text-h1`…`.text-h6`, `.text-xl`, `.text-lg`, `.text-base` (14px body), `.text-sm`, `.text-xs`, `.text-label` (uppercase).
   - No other font size, no px sizes.
   - Literata for headings, Manrope for text.
   - Under 18px, weight 400 or more, never 300.
4. **Layout.**
   - Each section's content goes in `.site-container`, columns in `.site-grid` (4 / 8 / 12 columns).
   - Two breakpoints only: `min-width: 48rem` (tablet) and `80rem` (desktop). Mobile first.
   - Margin and gutter come from the grid: margin 20 / 40 / 80px, gutter 16 / 20 / 24px. No section sets its own side padding.
   - Product and category grids: 2 a row on mobile, 4 from tablet.
5. **Spacing.**
   - Steps `--space-1` … `--space-20` (4, 8, 12, 16, 20, 24, 28, 32, 40, 60, 80px).
   - A section is `--section-y` (40px) top and bottom; a section title sits 20px above its content.
6. **Shape.**
   - Square corners, no shadows.
   - Circles only for avatars, colour swatches, round arrows, dots, the cart badge and the stock meter.
   - One exception: the About page's story video cards (radius 12px on mobile, 24px on desktop, an olive frame).
7. **Fonts:** Literata (300–500, italic 300) and Manrope (300–700). The CSS reads them as `--font-literata` and `--font-manrope`, falling back to the family names.
8. **The old theme's styles** (`echo.css`, `echo-tone.css`, `echo-dev.css`) are replaced by the system. Their colour names mislead: `--wine`, `--olive` and `--gold` are all plum. Map colours from the system's colour table, never from those names.

## Mobile and UX rules

These apply to every page and part, including ones the demo doesn't have. The full text is in `echo-demo/design-system/DESIGN.md`, and it wins over this summary.

**Layout and spacing**

1. **One margin, one grid.** Content sits on the grid margin. Only backgrounds, photos and rows that swipe reach the screen's edges.
2. **Two breakpoints**, 48rem and 80rem, nothing between.
3. **Group by space.** Inside a group, spacing is at most half the gap between groups.
   - Cards: 12px from photo to name, 4px between lines, 40px between rows.
   - Footer: a heading 4px above its links, 48px between groups.
4. **Space before lines.** Never two parallel lines with only space between them: the second block drops its line.
5. **Nothing scrolls sideways**, at any width from 320px or at 200% zoom.
   - A section whose doodle crosses its edge gets `overflow-x: clip`.
   - A one-column grid that holds wide content uses `minmax(0, 1fr)`.
6. **Words under the photo, not on it**, on mobile.

**Type**

7. **Roles only.** Weight 400 or more under 18px. Form fields are 16px below desktop, so iOS doesn't zoom.
8. **Step down in narrow columns.** A title in a 2-up tile is one role smaller until desktop. An arrow that would push it onto two lines shows from tablet.
9. **No orphans, no broken terms.**
   - Headings use `text-wrap: pretty`.
   - Words that belong together ("14-day returns", "80-year") go in a `white-space: nowrap` span. Wrap whole phrases, because `pretty` can't rebalance across a span. Check every width.
   - Paragraphs wrap normally, never `balance`.
10. **Figures that change use tabular numbers:** counts, prices, times.

**Controls**

11. **Real elements, real targets.**
    - `<a href>` for links, `<button>` for actions, `<details>` for sections that open, `popover` or `<dialog>` for sheets.
    - Every icon-only control has a name.
    - Touch areas are at least 44 × 44px below desktop.
12. **One of each action on screen.** For example, no sticky Add to cart bar under the buy box's own button.
13. **A control that can't act is not shown.**
    - A slider's pager hides when every card fits.
    - Arrows are disabled at the ends of a row.
14. **Centre what you centre.** A centred text link's arrow hangs outside its label.
15. **Hover only where there is hover:** use `@media (hover: hover)`.

**Rows, lists and sections that open**

16. **Rows that swipe.**
    - A scroll-snap row, with the next card peeking at the screen's edge.
    - Under it, the same pager everywhere: a round arrow, the count ("1/4"), a round arrow.
    - An arrow moves one page.
17. **Two never swipe:** two cards stack.
18. **Galleries take thumbnails:** a row of 68px thumbnails, the current one framed.
19. **Cards in a row end on one line.**
    - The card is full height, with its link at the bottom.
    - A photo above a card stretches the card, not the gap.
20. **One line for tabs and breadcrumbs.**
    - Tabs scroll with a faded edge below tablet.
    - The last crumb ends in an ellipsis.
21. **Short link lists in two columns** on mobile, with no separators.
22. **Lists in copy are `<ul>`s.** A value with parts (a fibre blend) puts each part on its own line on mobile.
23. **Sections that open show their state.**
    - - / −, a chevron that turns, or ×.
    - One open at a time with `<details name>`.
    - Only the first accordion starts open on mobile.

**Header, sheets and search**

24. **The header steps aside.** Below desktop it sticks, hides on scroll down and comes back on scroll up.
25. **Bars needed while scrolling stick under the header**, and move to the top while it's away (the Filters & sort bar).
26. **Sheets.**
    - The menu and search are full pages; the filters are a bottom sheet.
    - The page behind is locked.
    - A full-page sheet repeats the header's row, with × in place of the menu button.
    - Following a link closes the sheet.
27. **One search field everywhere.**
    - 58px tall, a bottom line, a hidden label.
    - The icon sits on the left when empty and becomes the submit button on the right once typed.
    - The line turns 2px on focus.
    - Search opens on popular products, filters as you type, and offers Shop all when nothing matches.

**Decided against.** Don't add these back:

- a sticky Add to cart bar;
- popular-search chips;
- `text-wrap: balance`;
- a larger "lead" size for intros;
- dots as a mobile pager;
- anything copied from the live mobile site.

## Before you finish a page

Check it the way `echo-demo/docs/checking.md` describes:

- **Widths:** 320, 375, 390 and 768px, and 1024px for tablet landscape; 200% zoom.
- **Overflow:** nothing scrolls sideways.
- **Type:** every text is a role.
- **Spacing:** groups are spaced by rule 3.
- **Orphans:** no heading ends on one word.
- **Desktop** is not checked: it is out of scope.
