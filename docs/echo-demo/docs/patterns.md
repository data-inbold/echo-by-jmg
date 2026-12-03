# Patterns: the Mobile and UX rules in code

The design system's **Mobile and UX rules** (`design-system/DESIGN.md`, 27 rules) say what every page does. This file shows how the demo does each one, so you can read it, measure it and port it.

Each rule has:

- **Build**: what to build, in HTML, CSS and behaviour, for any stack.
- **Here**: the demo's code (Astro and Tailwind v4), with the files.
- **Port**: notes for another stack, where it isn't obvious.

The rule text in the system wins over this file. Numbers match the system's.

## Porting to another stack

The demo is Astro and Tailwind; the production site may be the Shopify Liquid theme, Hydrogen (React) or something else. What carries over:

| Demo                                                                                                                                                           | Liquid theme                                                                                             | Hydrogen / React                                                                                           |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Tokens: `src/styles/base.tailwind.css` (synced from the system)                                                                                                | `base.css` from the design system (plain CSS variables, `.text-<role>`, `.site-container`, `.site-grid`) | `base.tailwind.css` with Tailwind v4, or `base.css`                                                        |
| Site utilities in `src/styles/global.css` (`btn-*`, `text-link`, `round-arrow`, `icon-btn`, `snap-row`, `bleed`, `sheet`)                                      | Classes in the theme's CSS, same names and values                                                        | Tailwind `@utility` as here, or components                                                                 |
| Native elements: `popover` (menu, search, filters), `<details>` / `<details name>` (accordions, steps, menu sections)                                          | The same HTML in Liquid sections                                                                         | The same elements in JSX (`popover`, `popoverTarget` are React 19 props); no state needed to open or close |
| Small scripts, plain DOM: `src/scripts/slider.ts`, the header's hide-on-scroll and menu-close script (`Header.astro`), the search filter (`SearchSheet.astro`) | A theme JS file or a custom element per pattern                                                          | A hook or component state (`useEffect` on scroll; the slider as a component over the same markup)          |
| Content in `src/data/*.ts`                                                                                                                                     | Shopify objects, metafields, section settings                                                            | Storefront API queries                                                                                     |
| Search filters a local list                                                                                                                                    | Predictive Search API (`/search/suggest.json`)                                                           | Storefront API `predictiveSearch`                                                                          |

Browser support worth knowing: `popover` needs Safari / iOS 17+; `<details name>` (one open at a time) Safari 17.2+, elsewhere it degrades to independent sections; `overflow-x: clip` Safari 16+ (the fallback is in rule 5).

## Layout and spacing

### 1. One margin, one grid

- **Build**: each section's content in the container (max 1280px, side margin 20 / 40 / 80px); columns on the grid (4 / 8 / 12, gutter 16 / 20 / 24px). Product and category grids: 2 a row on mobile, 4 from tablet and on desktop.
- **Here**: `site-container` (or `<Container>`), `site-grid`; cards `col-span-2 desktop:col-span-3`. No `px-*` on a section.

### 2. Two breakpoints

- **Build**: mobile first; `min-width: 48rem` and `min-width: 80rem` only. Below-desktop-only rules use `max-width: calc(80rem - 1px)` (or `width < 80rem`).
- **Here**: `tablet:`, `desktop:`, and `max-desktop:` for the few things that exist below desktop only. Never `sm:`, `md:`, `lg:`.

### 3. Group by space

- **Build**: the gap inside a group is at most half the gap between groups.

| Part          | Inside                                    | Between        | Here                                                                                    |
| ------------- | ----------------------------------------- | -------------- | --------------------------------------------------------------------------------------- |
| Product card  | photo → name 12, lines 4 (desktop 20 / 8) | rows 40        | `ProductCard.astro`: `gap-3 desktop:gap-5`, text `gap-1 desktop:gap-2`; grid `gap-y-10` |
| Category tile | photo → name 12, name → price 4           | rows 40        | `index.astro`, "Shop by products": `mb-3`, `mt-1`, `gap-y-10`                           |
| Footer        | heading → links 4                         | groups 48      | `Footer.astro`: column `gap-1 desktop:gap-4`, grid `gap-y-12`                           |
| Cozy Club     | title → text 12                           | text → form 32 | `Footer.astro`: `gap-3`, form `mt-5` (12 + 20)                                          |

### 4. Space before lines

- **Build**: no two parallel lines with only space between them. When a block above already ends on a line, drop the next block's top line.
- **Here**: the collection tabs (`collections/blankets.astro`): `border-b desktop:border-t`. Below desktop the search field's underline sits above them.

### 5. Nothing scrolls sideways

- **Build**: `body { overflow-x: clip }`, with `@supports not (overflow-x: clip) { body { overflow-x: hidden } }` (body only, so sticky still works). A section whose doodle crosses its edge: `overflow-x: clip`. A doodle with no mobile place: hidden below desktop. A one-column grid holding wide content: `grid-template-columns: minmax(0, 1fr)`. Anything `position: absolute` inside a scroll row (visually hidden text too) needs a positioned parent inside the row.
- **Here**: `global.css` (body and the fallback); sections with `<Thread>` take `overflow-x-clip`; `Thread.astro` lists which threads have a mobile placement; `max-desktop:hidden` on the rest (the About "story" thread, the knit doodle in Reviews); `grid-cols-[minmax(0,1fr)]` on the Home hero and the product page.

### 6. Words under the photo, not on it

- **Build**: copy over a photo on desktop moves under it on mobile.
- **Here**: the Home hero (`index.astro`, top): photo, then the copy on `bg-surface`; desktop puts the copy beside it, as live.

## Type

### 7. Roles only

- **Build**: every text a role (`h1`…`h6`, `xl`, `lg`, `base`, `sm`, `xs`, `label`). Under 18px, weight 400 or more. `h3` 400 below desktop. Fields 16px below desktop.
- **Here**: tags take their role; elsewhere `text-h4 font-heading`, `text-lg`… `h3` steps: `font-normal desktop:font-light`. Fields `text-lg`. No `text-[…]`, no px sizes.

### 8. Step down in narrow columns

- **Build**: a title in a 2-up tile is one role smaller until desktop; an arrow that would push it to two lines shows from tablet.
- **Here**: category tiles `text-h4 desktop:text-h3`, arrow `hidden tablet:block`. Stat figures (`Stats.astro`) take `text-h2` (30px on mobile).

### 9. No orphans, no broken terms

- **Build**: headings `text-wrap: pretty`. A term or phrase that must stay together goes in a `white-space: nowrap` span. `pretty` can't rebalance across such a span, so wrap whole phrases, then check every width from 320px.
- **Here**:
  - Announcement bar: `Danish address`.
  - Footer note: `Free 14-day returns`.
  - About title: `New vision <span>for a 80-year</span> <span>family legacy</span>`, with the spans `max-desktop:whitespace-nowrap`, so desktop wraps as live.
  - Base CSS gives `h1`–`h6` `text-pretty`; a heading role on another tag adds `text-pretty`. Never `text-balance`.

### 10. Figures that change are tabular

- **Here**: `tabular-nums` on the slider count (`SliderNav.astro`) and the story time chips.

## Controls

### 11. Real elements, real targets

- **Build**: `<a href>`, `<button>`, `<details>`, `popover` / `<dialog>`; a name on every icon-only control; 44 × 44px touch areas below desktop.
- **Here**: `icon-btn` (44px around a 24px icon), `btn` and `text-link` (`min-h-11`), `round-arrow` (48px).

### 12. One of each action on screen

- **Build**: never the same action twice in view; one filled (primary) button per view.
- **Here**: the product page has one Add to cart. A sticky Add to cart bar was built and removed (see Decided against).

### 13. A control that can't act is not shown

- **Build**: hide a pager when every card fits; hide extra arrows too, keeping the row's height; disable arrows at the ends.
- **Here**: `slider.ts` sets `hidden` on every `[data-slider-nav]` when there is one page. The About stories' desktop arrows are wrapped in `data-slider-nav` inside a `min-h-12` row (four cards, all in view). Arrows get `disabled` at the ends; `round-arrow` greys them.

### 14. Centre what you centre

- **Build**: in a centred block, the text link's arrow is `position: absolute; left: 100%` with a small margin, so the label is centred.
- **Here**: Cozy Club "Join the club" (`Footer.astro`): the button is `relative`, its icon `max-desktop:absolute max-desktop:left-full max-desktop:ml-1.5`.

### 15. Hover only where there is hover

- **Build**: plain CSS: `@media (hover: hover) { .btn-primary:hover { … } }`.
- **Here**: Tailwind v4's `hover:` variant already compiles under that query.

## Rows, lists and sections that open

### 16. Rows that swipe

- **Build**: a row with `display: flex; overflow-x: auto; scroll-snap-type: x mandatory`, children `scroll-snap-align: start`, scrollbar hidden. To reach the screen's edges while the first card still starts on the margin: negative side margins equal to the page edge, the same padding and `scroll-padding`. Under it, centred, the pager: a round arrow, the count ("1/4", fixed width so the arrows don't move), a round arrow. A page is as many cards as fit; an arrow scrolls one page (smooth unless reduced motion); the count follows the scroll.
- **Here**: `snap-row`, `bleed` (`global.css`); `src/scripts/slider.ts` (loaded once by `Base.astro`); `<SliderNav label total>`. Markup contract:

```html
<div data-slider>
  <ul class="bleed snap-row" data-slider-track>
    …cards…
  </ul>
  <!-- SliderNav: [data-slider-nav] > [data-slider-prev], [data-slider-current] / [data-slider-total], [data-slider-next] -->
</div>
```

Also `[data-slider-dots]` (a list whose current child gets `aria-current="true"`) and `[data-slider-to="n"]` (slide to card n). Used by: Home hero (photos swipe; the names are stacked and the current one shows), Latest designs, About photos, stories and journals.

- **Port**: the script is plain DOM: a custom element in Liquid, a component with a ref in React. Keep the contract.

### 17. Two never swipe

- **Here**: Home reviews (`index.astro`): `site-grid gap-y-10`, each review `col-span-full tablet:col-span-4`.

### 18. Galleries take thumbnails

- **Here**: product page gallery. The thumbnails are a `<ul data-slider-dots>` of `<button data-slider-to={i}>`. The current `li` gets `aria-current` and a 2px `border-line-strong` frame. Below desktop it's a row; on desktop the same list is a column.

### 19. Cards in a row end on one line

- **Build**: each card fills the row's height and its link takes `margin-top: auto`. A photo above a card: `grid-template-rows: auto 1fr`, so the card stretches, not the gap.
- **Here**: About journals (`article h-full`, link `mt-auto`); Home reviews (`grid-rows-[auto_1fr]`).

### 20. One line for tabs and breadcrumbs

- **Here**:
  - Collection tabs: `overflow-x-auto max-desktop:bleed max-tablet:mask-r-from-90%`, with `tablet:px-5` so all five fit from 768px.
  - `Breadcrumb.astro`: `whitespace-nowrap`, and the last crumb `truncate`.

### 21. Short link lists in two columns

- **Here**: footer legal links: `grid grid-cols-2 gap-x-4 tablet:flex`, separators from desktop only.

### 22. Lists in copy are lists

- **Here**:
  - Product description: `pdp.description = { intro, features[] }`, shown as a `<p>` and a `<ul class="list-disc …">`.
  - About batches: the fibre is an array, one span per part, stacked below desktop.

### 23. Sections that open show it

- **Build**: `<details>` with a summary showing its state; `<details name="x">` for one open at a time.
- **Here**:
  - Product page accordions (`Accordion.astro`): + / −. Below desktop only Description starts open; on desktop the four live opens are set by an inline script before paint.
  - How It Works (`HowItWorks.astro`): `name="how"`, + / −.
  - FAQ: ×.
  - Menu sections and filters: a chevron with `group-open:rotate-180`.

## Header, sheets and search

### 24. The header steps aside

- **Build**: below desktop, `position: sticky; top: 0`. A script marks the root while scrolling down (past 120px, ignoring moves under 6px) and clears it on any scroll up. CSS moves the header with `translateY(-100%)` over 300ms. Anchors use `scroll-padding-top: <header height>`.
- **Here**:
  - `Header.astro`: classes `max-desktop:sticky max-desktop:top-0 max-desktop:nav-hidden:-translate-y-full`, and the script at the bottom (`<html data-nav="hidden">`).
  - `global.css`: the `nav-hidden` variant, `--nav-h` (64px + 1px border) and `scroll-padding-top`.

### 25. Bars needed while scrolling stick under it

- **Here**: the collection's Filters & sort bar: `sticky top-(--nav-h) nav-hidden:top-0 transition-[top] duration-300 border-b border-line bg-surface`.

### 26. Sheets

- **Build**:
  - A `popover` opened by a `popovertarget` button. Escape and the close button work natively.
  - `html:has(:popover-open) { overflow: hidden }`.
  - The sheet scrolls itself with `overscroll-behavior: contain`, and its backdrop is the Cozy Club shade.
  - **Trap**: never put `display: flex` on the popover element itself. It overrides the closed state's `display: none`, so the sheet shows while closed. Lay out an inner box instead.
- **Here**:
  - `sheet` utility (`global.css`).
  - Menu (`Header.astro`, `#menu`): a full page, its top row the header's with ×; a script closes it when a link is followed.
  - Search (`SearchSheet.astro`, `#search`): a full page.
  - Filters (`collections/blankets.astro`, `#filters`): a bottom sheet below desktop (`max-h-[85dvh]`), and the card beside the grid on desktop. Same element.

### 27. One search field

- **Build**: one field part with three CSS-only states. Empty (`:placeholder-shown`): the icon shows on the left. Typed: the icon moves right as submit. Focused (`:focus-within`): a 2px line, with padding taken off so the height stays 58px. It has a hidden label, and the native clear button is hidden.
- **Here**: `SearchField.astro` (collection page and search sheet). `SearchSheet.astro` filters as you type: every word must be in the name, and a trailing "s" is dropped. Before typing it shows "Popular" and four products. With nothing found: "No results for “…”", a line of help and Shop all. **Port**: wire the same UI to Shopify's predictive search.

## Decided against (don't add them back)

- **A sticky Add to cart bar** on the product page: it doubled the buy box's button and confused people (rule 12).
- **Popular-search chips** in the search sheet: search opens straight on the popular products.
- **`text-wrap: balance`** anywhere, and `pretty` on paragraphs: headings `pretty`, paragraphs normal (rule 9).
- **A larger "lead" size** for section intros: every intro is `base` (14px).
- **Dots as a mobile pager**: below desktop every row that swipes has the same pager (rule 16), the gallery has thumbnails (rule 18). The Home hero keeps the live dots on desktop only.
- **Copying the live mobile layout**: never.
