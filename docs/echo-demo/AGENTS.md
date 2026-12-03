## Start here

If you are building the EchoByJMG production site (any stack) and were given this repo as a reference:

1. **`handoff/AGENTS.md`**: the rules for your codebase. Copy it into your project's root (as `AGENTS.md`, or `CLAUDE.md` for Claude Code) so every session starts with them.
2. **`design-system/DESIGN.md`**: for each part, its row in the **Components** table (use the mobile values), and the **Mobile and UX rules** (27).
3. **`docs/patterns.md`**: how each rule is built, with notes for Liquid and Hydrogen.
4. **The page files** in `src/pages/` (Home `index.astro`, `pages/about-us.astro`, `collections/blankets.astro`, `products/hills-valleys-throw.astro`): the markup, at 375px first. Run `pnpm install && pnpm dev` to see them at http://localhost:4321.
5. **`docs/checking.md`**: how to check a page when it's built.

This repo is read-only for you: don't edit it, build in your own codebase. The rest of this file is for working on this repo itself.

## Project

A mobile redesign demo for EchoByJMG (the live site is a Shopify theme), built in Astro and Tailwind v4 on the EchoByJMG design system.

- **This repo is a reference, not the production codebase.** Other developers (often with an AI assistant) read it to build the production site, which may be the Shopify Liquid theme, Hydrogen or another stack. Keep it readable: every pattern written out where it is used, and documented.
- **The design system is guidelines, not Astro.** Its tokens and rules are written in CSS and HTML terms for any stack. This repo is one implementation of them.
- **Mobile is the point.** The hand-off is the mobile design, below 1280px. The desktop layout here follows the live site (the system's sizes and colours were measured from it, Dec 2026) for context only: it is out of scope for the hand-off and not enforced.
- **The live mobile site is not a reference.** It never had a mobile design and its UX is poor: inconsistent margins, too many text sizes, tiny tap targets, layouts that break. Never copy a mobile layout from it.
- Four pages: Home, About, Collection, Product. Built: layout at every width, the sliders, the full-page search (filters as you type), the mobile menu, the header that hides on scroll down, the product gallery thumbnails. Not built yet (real elements, no script): quantity, sorting, filtering, forms, cart. Accessibility (keyboard, screen reader) is the next pass.
- Light only. The site has no dark theme.

## Read first

1. `design-system/DESIGN.tailwind.md`: the whole system in Tailwind names. Colours, type roles, grid, spacing, the **Components** table, the **Mobile and UX rules** (27) and the CSS. `DESIGN.md` is the same in plain CSS names.
2. `docs/patterns.md`: each Mobile and UX rule in this repo's code (files, classes, scripts), with porting notes and what was decided against.
3. `docs/checking.md`: how a page is checked.
4. `README.md`: the hand-off guide for people.

`design-system/` and the system's code copies (`src/styles/base.tailwind.css`, `public/assets/`) come from the design system's owner. **They are read-only here**: never edit them. If a page needs a change to the system (a token, a role, a rule), describe it and send it to the design system owner; don't patch it in one page. A new pattern used in more than one place is a proposed Mobile and UX rule, sent the same way.

## Rules for code

1. **Colours: semantic utilities only.**
   - Text: `text-fg-strong`, `text-fg`, `text-fg-*`, `text-on-brand`.
   - Background: `bg-surface`, `bg-surface-*`, `bg-brand`, `bg-brand-subtle`, `bg-brand-strong`.
   - Border: `border-line`, `border-line-*`.

   Tailwind's own palette is off: `text-white` and `bg-red-500` do not exist. Never a hex, rgb or hsl, never a primitive (`var(--neutral-500)`) in a component.

   The only values outside the system:
   - the rating stars' `#E2CFA8`;
   - the Cozy Club photo shade `rgb(0 0 0 / .3)`, also the sheets' backdrop;
   - the doodle threads' blue (`--thread-blue`, named once in `global.css`).

2. **Text colour by rank.**
   - `text-fg-strong` for headings, `text-fg` for body, then `text-fg-secondary`, `text-fg-muted`, `text-fg-subtle`, `text-fg-disabled` for less and less important text.
   - `text-fg-inactive` for a step not open.
   - `text-fg-brand` for brand-coloured UI text: outline buttons, text links, the current tab.
   - On `bg-brand`: `text-on-brand`. On `bg-surface-dark` or a photo: `text-fg-white`.
   - A field's edge is `border-line-strong`; `border-line` is a divider.
3. **Type: the roles only.**
   - `h1`…`h6` take their role. Elsewhere use `text-h1`…`text-h6` (with `font-heading`), `text-xl`, `text-lg`, `text-base`, `text-sm`, `text-xs`, or `text-label` (always with `uppercase`).
   - No px font size, no `text-[…]`.
   - Weight variants only where the Components table says so. Under 18px weight 400, never 300. `h3` is `font-normal desktop:font-light`.
4. **Layout.**
   - Each section's content in `site-container` (or `<Container>`), columns in `site-grid` (4 / 8 / 12).
   - Breakpoints: no prefix for mobile, then `tablet:` (48rem) and `desktop:` (80rem). `max-desktop:` only for what exists below desktop alone. Never `sm:`, `md:`, `lg:`.
   - No section sets its own side padding.
   - Product and category grids: `col-span-2 desktop:col-span-3`.
5. **Spacing.**
   - Tailwind steps 1, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20 (4 to 80px).
   - A section is `section` (`py-10`); a section title is `section-title` (20px above its content).
6. **Shape.**
   - Square corners, no shadows.
   - Circles (`rounded-full`) only for avatars, colour swatches, round arrows, dots, the cart badge and the stock meter.
   - One exception: the About story video cards and their time chip (12px radius and a 1px frame on mobile, 24px and 2px on desktop).
7. **Fonts:** Manrope and Literata from Astro's Fonts API (`astro.config.mjs`), loaded by `Base.astro` as `--font-manrope` and `--font-literata`.
8. **No dark theme:** no `dark:` variants, no `prefers-color-scheme`.
9. **Mobile follows the system and the rules below; desktop is out of scope.** Don't spend work on desktop, and don't break it while working on mobile.
10. Map colours from the system's colour table, never from the old theme's names. In `echo.css` / `echo-tone.css`, `--wine`, `--olive` and `--gold` all end up plum.
11. **Code style:**
    - utilities in the markup, content in `src/data/`;
    - `type Props` in components, and a `class` prop merged with `twMerge` from `src/utils/twMerge.ts`, never from `tailwind-merge` (that one drops `text-h4` next to `text-fg-strong`);
    - `<!-- ===== section: what it does on mobile / desktop ===== -->` markers;
    - write a thing out where it is used, and make a component only for markup that repeats across pages.

    Run `pnpm fmt` (oxfmt, sorts classes) and `pnpm lint` before you finish.

## Mobile and UX rules

These apply to every page and every part, built yet or not. The full text is in `design-system/DESIGN.tailwind.md` ("Mobile and UX rules"), and it wins. The code for each rule is in `docs/patterns.md`. Code comments cite them as "mobile rule N".

Layout and spacing

1. **One margin, one grid**: content on the grid margin; only backgrounds, photos and swiping rows reach the edges.
2. **Two breakpoints**: 48rem, 80rem, nothing between.
3. **Group by space**: inside a group at most half the gap between groups (cards `gap-3` / `gap-1` below desktop, rows `gap-y-10`; footer heading `gap-1`, groups `gap-y-12`).
4. **Space before lines**: never two parallel lines with only space between; the second block drops its line.
5. **Nothing scrolls sideways** at any width or at 200% zoom.
   - A section holding a doodle thread takes `overflow-x-clip`; `thread-host` only positions it.
   - A doodle with no mobile place: `max-desktop:hidden`.
   - Wide content in one column: `grid-cols-[minmax(0,1fr)]`.
   - Anything `absolute` (including `sr-only`) inside a scroll row needs a positioned parent inside the row.
6. **Words under the photo, not on it**, on mobile.

Type 7. **Roles only**; under 18px weight ≥ 400; fields `text-lg` (16px) below desktop. 8. **Step down in narrow columns**: 2-up tile titles `text-h4 desktop:text-h3`; an arrow that would wrap the title shows from tablet. 9. **No orphans, no broken terms.**

- Headings `text-pretty`; a heading role on another tag adds it.
- A term or phrase that must stay together goes in a `whitespace-nowrap` span (`max-desktop:` if desktop must wrap as live). Wrap whole phrases, because `pretty` can't rebalance across a span.
- Check 320 to 1440px.
- Paragraphs wrap normally, never `text-balance`. Long text caps at `max-w-prose`.

10. **Changing figures are `tabular-nums`.**

Controls 11. **Real elements, real targets**: `<button>`, `<a href>`, `<details>`, `popover`; an accessible name on every icon-only control; 44px touch areas (`icon-btn`, `min-h-11`). 12. **One of each action on screen**: no repeated buttons (no sticky Add to cart). 13. **A control that can't act is not shown**: pagers and extra arrows carry `data-slider-nav` (hidden when everything fits); arrows go `disabled` at the ends. 14. **Centre what you centre**: a centred text link's arrow is `absolute left-full`. 15. **Hover only where there is hover**: Tailwind's `hover:` does it; plain CSS needs `@media (hover: hover)`.

Rows, lists and sections that open 16. **Rows that swipe**: a `snap-row` (with `bleed` to reach the edges) inside a `data-slider`, the row `data-slider-track`, a `<SliderNav>` under it. One pager design everywhere. 17. **Two never swipe**: they stack. 18. **Galleries take thumbnails**: `data-slider-dots` + `data-slider-to`. 19. **Cards in a row end on one line**: `h-full` card, `mt-auto` link; photo above a card: `grid-rows-[auto_1fr]`. 20. **One line for tabs and breadcrumbs**: tabs scroll with a faded edge below tablet and fit from tablet; the last crumb `truncate`s. 21. **Short link lists in two columns**, separators on desktop only. 22. **Lists in copy are lists** (`<ul>`); a value with parts puts each on its own line on mobile. 23. **Sections that open show it**: + / −, a turning chevron, or ×. `<details name>` for one at a time. Only the first accordion is open on mobile.

Header, sheets and search 24. **The header steps aside**: sticky below desktop, hides on scroll down, back on scroll up. 25. **Bars needed while scrolling stick under it**: `sticky top-(--nav-h) nav-hidden:top-0`. 26. **Sheets** are `popover`s: - menu and search as full pages, filters as a bottom sheet; - the page behind is locked; - a full-page sheet repeats the header row with ×; - a link closes the sheet; - never `flex` on the popover itself: put it on an inner box. 27. **One search field**: every search field is `<SearchField>`.

## Where things are

- `src/styles/global.css`:
  - `@import "tailwindcss"`, then the system's `base.tailwind.css`;
  - the site's shared utilities (`btn-primary`, `btn-outline`, `btn-on-brand`, `btn-paper`, `text-link`, `round-arrow`, `icon-btn`, `section`, `section-title`, `snap-row`, `bleed`, `scrollbar-none`, `knit`, `sheet`). They are `@utility`, not `@layer components`, so `@apply` can use them;
  - the `nav-hidden:` variant, `--nav-h`, the sheet scroll lock, and the doodle threads (`.thread`, `.thread-host`).
- `src/layouts/Base.astro`: fonts, `global.css`, the header, the page, then the sofa illustration, Cozy Club and footer. It loads `src/scripts/slider.ts` once. Every page uses it.
- `src/components/`:
  - chrome: `Header` (the mobile menu and the hide-on-scroll script), `SearchSheet`, `SearchField`, `Footer`, `Breadcrumb`, `Container`;
  - sliders: `SliderNav`;
  - page parts: `ProductCard`, `HowItWorks`, `Stats`, `Accordion`, `Marquee`;
  - small pieces: `Thread`, `Stars`, `Icon`.
- `src/scripts/slider.ts`: every slider's behaviour. Its data attributes are listed at the top.
- `src/data/shop.ts`: products (each once, in `products`; lists pick from it), the menus, search. `src/data/about.ts`: About content and photos. `src/data/home.ts`: the hero slides.
- `src/pages/`: `index.astro`, `pages/about-us.astro`, `collections/blankets.astro`, `products/hills-valleys-throw.astro`, on the live site's URLs.
- Images:
  - the system's are in `public/assets/` (plain `<img>`);
  - About's and the hero's are in `src/assets/` (`<Image>` from `astro:assets`);
  - the About factory videos stream from the live site's CDN.
- `docs/`: `patterns.md` (the rules in code) and `checking.md` (how to check).

## Checking

Check each page at 320, 375, 390, 768 and 1024px and at 200% zoom. Desktop is out of scope. The method is in `docs/checking.md`.

Headless Chrome won't size a window under about 500px. Emulate the width over the DevTools protocol (`Emulation.setDeviceMetricsOverride`) instead, then compare `document.documentElement.scrollWidth` with `innerWidth`.

When a pattern changes, update `docs/patterns.md` (and `README.md` if people need to know) in the same change.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
