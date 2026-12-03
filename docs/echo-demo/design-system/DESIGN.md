---
name: EchoByJMG design system
description: EchoByJMG, the site's own colours and type sizes named as a system, with its grid, spacing and components. Light only.
colors:
  "txt-strong": "#380f1c"
  "txt-default": "#332c2a"
  "txt-muted": "#7c7e64"
  "txt-brand": "#380f1c"
  "txt-on-brand": "#f0dfd8"
  "txt-white": "#ffffff"
  "txt-disabled": "#d7d5cb"
  "bg-default": "#f6f5f1"
  "bg-raised": "#ffffff"
  "primary": "#380f1c"
  "bg-brand-subtle": "#f0dfd8"
  "bg-brand-strong": "#631930"
  "bg-muted": "#e9e2da"
  "bg-dark": "#332c2a"
  "bd-default": "#e2e0db"
  "bd-strong": "#a8a99b"
  "bd-brand": "#380f1c"
  "bd-white": "#ffffff"
  "txt-secondary": "#61686a"
  "txt-subtle": "#a8a99b"
  "txt-inactive": "#9d837c"
  "bg-media": "#e7e6de"
typography:
  "h1":
    fontFamily: "\"Literata\", Georgia, ui-serif, serif"
    fontSize: 56px
    fontWeight: 300
    lineHeight: 1.36
    letterSpacing: 0em
  "h2":
    fontFamily: "\"Literata\", Georgia, ui-serif, serif"
    fontSize: 40px
    fontWeight: 300
    lineHeight: 1.2
    letterSpacing: 0em
  "h3":
    fontFamily: "\"Literata\", Georgia, ui-serif, serif"
    fontSize: 32px
    fontWeight: 300
    lineHeight: 1.3
    letterSpacing: 0em
  "h4":
    fontFamily: "\"Literata\", Georgia, ui-serif, serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0em
  "h5":
    fontFamily: "\"Literata\", Georgia, ui-serif, serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0em
  "h6":
    fontFamily: "\"Literata\", Georgia, ui-serif, serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  "xl":
    fontFamily: "\"Manrope\", ui-sans-serif, system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: 0em
  "lg":
    fontFamily: "\"Manrope\", ui-sans-serif, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  "base":
    fontFamily: "\"Manrope\", ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  "sm":
    fontFamily: "\"Manrope\", ui-sans-serif, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  "xs":
    fontFamily: "\"Manrope\", ui-sans-serif, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  "label":
    fontFamily: "\"Manrope\", ui-sans-serif, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0.1em
spacing:
  margin-mobile: 20px
  gutter-mobile: 16px
  margin-tablet: 40px
  gutter-tablet: 20px
  margin-desktop: 80px
  gutter-desktop: 24px
  container-max: 1280px
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-5: 20px
  space-6: 24px
  space-7: 28px
  space-8: 32px
  space-10: 40px
  space-15: 60px
  space-20: 80px
  section-y: 40px
  rounded: 0px
components:
  "announcement-bar":
    backgroundColor: "{colors.bg-dark}"
    textColor: "{colors.txt-white}"
    typography: "{typography.xs}"
  "button-primary":
    backgroundColor: "{colors.primary}"
    textColor: "{colors.txt-on-brand}"
    typography: "{typography.label}"
    rounded: 0px
    height: 43px
    padding: 0 24px
  "button-primary-hover":
    backgroundColor: "{colors.bg-brand-strong}"
    textColor: "{colors.txt-on-brand}"
  "button-outline":
    textColor: "{colors.txt-brand}"
    typography: "{typography.label}"
    rounded: 0px
    height: 43px
    padding: 0 24px
  "text-link":
    textColor: "{colors.txt-brand}"
    typography: "{typography.label}"
  "card":
    backgroundColor: "{colors.bg-raised}"
    textColor: "{colors.txt-default}"
    rounded: 0px
    padding: 20px
  "product-photo":
    backgroundColor: "{colors.bg-media}"
    rounded: 0px
  "product-name":
    textColor: "{colors.txt-muted}"
    typography: "{typography.lg}"
  "product-edition":
    textColor: "{colors.txt-subtle}"
    typography: "{typography.base}"
  "stats-band":
    backgroundColor: "{colors.bg-muted}"
    textColor: "{colors.txt-strong}"
    padding: 40px
  "quote-panel":
    backgroundColor: "{colors.bg-brand-subtle}"
    textColor: "{colors.txt-strong}"
    padding: 40px
  "gift-panel":
    backgroundColor: "{colors.primary}"
    textColor: "{colors.txt-on-brand}"
    padding: 40px
  "footer":
    backgroundColor: "{colors.bg-brand-subtle}"
    textColor: "{colors.txt-default}"
    padding: 40px
  "divider":
    backgroundColor: "{colors.bd-default}"
  "field-border":
    backgroundColor: "{colors.bd-strong}"
  "focus-ring":
    backgroundColor: "{colors.bd-brand}"
---

# EchoByJMG design system

## Overview

This file describes the design system of this project. Read it before writing UI code, and follow it instead of inventing values.

- Colors come in two layers: primitives (the site's own colours: brand, its four plum shades 100, 400, 600 and 700; neutral, eleven steps 50 to 950) and semantic colors (text, background, border) that point at a primitive. Components use the semantic layer only.
- Light only: the site has no dark theme. Each semantic colour has one value, and `color-scheme: light` is set on `:root`.
- Type is fluid: one `clamp()` per stretch between the major viewports (375px, 768px, 1024px, 1280px, 1440px, 1920px), whole px at each of them and straight lines between, from the mobile size to the desktop size, then it holds.
- Fonts: `Manrope` for body text, `Literata` for headings (`--font-sans`, `--font-heading` in the code, which lists the weights to load).
- Breakpoints: tablet from 768px (`48rem`), desktop from 1280px (`80rem`).

## Colors

### Primitives

| Step | Brand | Neutral |
| --- | --- | --- |
| 50 | — | #f6f5f1 · oklch(97% 0.005 95.1) |
| 100 | #f0dfd8 · oklch(91.5% 0.021 43.84) | #e7e6de · oklch(92.3% 0.011 100.83) |
| 200 | — | #e9e2da · oklch(91.6% 0.013 71.32) |
| 300 | — | #e2e0db · oklch(90.7% 0.007 88.65) |
| 400 | #9d837c · oklch(63.2% 0.034 35.51) | #d7d5cb · oklch(87.2% 0.014 97.47) |
| 500 | — | #a8a99b · oklch(73% 0.02 110.2) |
| 600 | #631930 · oklch(34.3% 0.107 6.07) | #7c7e64 · oklch(58.4% 0.038 111.15) |
| 700 | #380f1c · oklch(24.2% 0.067 3.9) | #6b6d55 · oklch(52.6% 0.036 111.51) |
| 800 | — | #61686a · oklch(51.2% 0.009 216.68) |
| 900 | — | #332c2a · oklch(30% 0.011 36.5) |
| 950 | — | #252729 · oklch(27.1% 0.005 248) |

### Semantic

Each variable points at a primitive. Its name is the same in the front matter, without the `--` (`bg-brand` is `primary` in the front matter).

### Text

| Variable | Value |
| --- | --- |
| `--txt-strong` | `brand-700` |
| `--txt-default` | `neutral-900` |
| `--txt-muted` | `neutral-600` |
| `--txt-brand` | `brand-700` |
| `--txt-on-brand` | `brand-100` |
| `--txt-white` | `white` |
| `--txt-disabled` | `neutral-400` |
| `--txt-secondary` | `neutral-800` |
| `--txt-subtle` | `neutral-500` |
| `--txt-inactive` | `brand-400` |

### Background

| Variable | Value |
| --- | --- |
| `--bg-default` | `neutral-50` |
| `--bg-raised` | `white` |
| `--bg-brand` | `brand-700` |
| `--bg-brand-subtle` | `brand-100` |
| `--bg-brand-strong` | `brand-600` |
| `--bg-muted` | `neutral-200` |
| `--bg-dark` | `neutral-900` |
| `--bg-media` | `neutral-100` |

### Border

| Variable | Value |
| --- | --- |
| `--bd-default` | `neutral-300` |
| `--bd-strong` | `neutral-500` |
| `--bd-brand` | `brand-700` |
| `--bd-white` | `white` |

### Contrast

The pairs the colors are made for (WCAG 2.2: 4.5:1 for text, 3:1 for the edge of a control).

| Text or border | On | Contrast | Needs |
| --- | --- | --- | --- |
| `--txt-strong` | `--bg-default` | 15.36:1 | 4.5:1 |
| `--txt-default` | `--bg-default` | 12.54:1 | 4.5:1 |
| `--txt-muted` | `--bg-default` | 3.83:1 | 4.5:1 (fails) |
| `--txt-default` | `--bg-muted` | 10.66:1 | 4.5:1 |
| `--txt-muted` | `--bg-muted` | 3.25:1 | 4.5:1 (fails) |
| `--txt-default` | `--bg-raised` | 13.69:1 | 4.5:1 |
| `--txt-muted` | `--bg-raised` | 4.18:1 | 4.5:1 (fails) |
| `--txt-brand` | `--bg-default` | 15.36:1 | 4.5:1 |
| `--txt-on-brand` | `--bg-brand` | 12.97:1 | 4.5:1 |
| `--txt-brand` | `--bg-brand-subtle` | 12.97:1 | 4.5:1 |
| `--txt-white` | `--bg-brand-strong` | 12.26:1 | 4.5:1 |
| `--txt-white` | `--bg-dark` | 13.69:1 | 4.5:1 |
| `--bd-strong` | `--bg-default` | 2.18:1 | 3:1 (fails) |
| `--bd-strong` | `--bg-raised` | 2.38:1 | 3:1 (fails) |
| `--bd-brand` | `--bg-default` | 15.36:1 | 3:1 |

## Typography

| Role | Mobile | Desktop | Wide | Line height | Tracking | Weight |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | 36px | 56px | 56px | 1.36 | 0em | 300 |
| h2 | 30px | 40px | 40px | 1.2 | 0em | 300 |
| h3 | 24px | 32px | 32px | 1.3 | 0em | 300 |
| h4 | 20px | 24px | 24px | 1.3 | 0em | 400 |
| h5 | 18px | 18px | 18px | 1.3 | 0em | 500 |
| h6 | 16px | 16px | 16px | 1.5 | 0em | 400 |
| xl | 24px | 24px | 24px | 1.6 | 0em | 600 |
| lg | 16px | 16px | 16px | 1.6 | 0em | 400 |
| base | 14px | 14px | 14px | 1.6 | 0em | 400 |
| sm | 13px | 13px | 13px | 1.6 | 0em | 400 |
| xs | 12px | 12px | 12px | 1.6 | 0em | 400 |
| label | 12px | 12px | 12px | 1.6 | 0.1em | 500 |

Sizes are in px at the viewport named in the header (375px, 1440px, 1920px). The sizes stop growing at 1440px, because the container is fixed. Between 375px and 1440px a size grows on a straight line, a whole px at each major viewport.

## Layout

Lay pages out on the grid (`.site-container` and `.site-grid`): a container of at most 1280px, centred, with the columns, margin and gutter of the viewport. Margin and gutter are stepped: they change at the breakpoints, with their own tablet value.

| Viewport | Width | Columns | Margin | Gutter |
| --- | --- | --- | --- | --- |
| Mobile | 375px | 4 | 20px | 16px |
| Tablet | 1024px | 8 | 40px | 20px |
| Desktop | 1440px | 12 | 80px | 24px |
| Wide | 1920px | 12 | 80px | 24px |

## Do's and Don'ts

- Do use the semantic color variables for every color: `--txt-default` (body text), `--txt-strong` (headings), `--txt-*`, `--txt-on-brand`, `--bg-default`, `--bg-*`, `--bg-brand`, `--bg-brand-subtle`, `--bg-brand-strong`, `--bd-default`, `--bd-*`. Use a primitive (`--brand-700`, `--neutral-200`) only to define a new semantic variable.
- Do use `--bd-strong` for the edge of a field (input, select, checkbox): `--bd-default` is a divider, too light for a control.
- Do pick text colours by rank: `--txt-strong` for headings, `--txt-default` for body text, `--txt-secondary`, `--txt-muted`, `--txt-subtle`, `--txt-disabled` for less and less important text (in that order of contrast), `--txt-inactive` for a step not open. `--txt-brand` is brand-coloured UI text (outline buttons, text links, the current tab); `--txt-on-brand` and `--txt-white` go on `--bg-brand` and `--bg-dark` or a photo.
- Do take spacing from the steps (`--space-*`, 4 to 80px) and the grid (`--grid-margin`, `--grid-gutter`); a section is `--section-y` top and bottom.
- Do keep corners square and add no shadows; only avatars, swatches and round arrows are circles.
- Don't write a hex, rgb or hsl value in a component. The only values outside the system: the rating stars' `#E2CFA8`, the Cozy Club photo's shade `rgb(0 0 0 / .3)` and the doodle threads' blues inside their SVGs.
- Don't add a dark theme (`dark:` variants, `prefers-color-scheme` rules): the site is light only.
- Do set text with the tags (`h1`…`h6`, body text on `body`) or the classes `.text-<role>`. Don't set a font size in px.

## EchoByJMG: what each part uses

Every size below is what the live site renders (measured with getComputedStyle at 375, 1440 and 1920px, Dec 2026); every colour is one its theme uses (`t/24`, `echo.css` + `echo-tone.css`). The system only names them and merges near-duplicates, so the same thing is always written the same way.

### Type roles

| Role | Mobile → desktop | Font | Use it for |
| --- | --- | --- | --- |
| `h1` | 36 → 56px, 1.36 | Literata 300 | Hero headline, collection title |
| `h2` | 30 → 40px, 1.2 | Literata 300 | Section titles, product page title, Cozy Club, stat figures (italic) |
| `h3` | 24 → 32px, 1.3 | Literata 300 (400 below desktop) | Category tile names, How It Works steps, the founder quote (italic) |
| `h4` | 20 → 24px, 1.3 | Literata 400 | Product page accordion titles, collection tabs, category tile names below desktop, story card titles, the mobile menu's top items (400, as the desktop nav) |
| `h5` | 18px, 1.3 | Literata 500 | Footer column headings; review names and avatar letters at weight 300 |
| `h6` | 16px, 1.5 | Literata 400 | Main navigation, header tools (Search, Account, Cart), filter labels |
| `xl` | 24px, 1.6 | Manrope 600 | Product page price; the marquee at weight 300 |
| `lg` | 16px, 1.6 | Manrope 400 | Card names (1.3), prices (600), breadcrumbs, FAQ questions (600), review text, fields below desktop, the search field, the slider count; the mobile menu's links in Literata |
| `base` | 14px, 1.6 | Manrope 400 | Body text, descriptions, every section intro (no larger "lead" size), stat captions, card edition ("Edition of 6"), footer links |
| `sm` | 13px, 1.6 | Manrope 400 | The edition in the product page's stock line |
| `xs` | 12px, 1.6 | Manrope 400 | Announcement bar (in Literata), country under a review name, review product |
| `label` | 12px, 1.6, +0.1em, uppercase | Manrope 500 | Buttons; text links at weight 600 |

There is no display role: the site's biggest text is its `h1`. Merged: 34 into 36 (collection title), 32 into 30 (product title), 22 into 24 (quote on mobile), 26 into 24 (marquee), 20 into 18 (review names), 17 into 16 (stars), 10.9 into 12 (hero buttons on mobile). The stat figures are a fixed 40px on the site, which breaks "Since 1946" on mobile: they take `h2`, 30px there.

`label` is always uppercase: `.text-label` sets it.

Wrapping: headings wrap with `text-wrap: pretty` (no short last line; the stylesheet sets it on `h1`…`h6`, a heading role on another tag adds it). Paragraphs, long or short, wrap normally: no `balance`, no `pretty`. Where a line must not break inside a term ("14-day returns", "80-year"), that term sits in a `white-space: nowrap` span.

### Colors

| Name | Value | Was on the site | Use it for |
| --- | --- | --- | --- |
| `--bg-default` | neutral-50 `#F6F5F1` | `--paper` | Page |
| `--bg-raised` | white | `#fff` (53 times) | Cards, review cards, How It Works card, filter card, product photos on the collection and product pages |
| `--bg-media` | neutral-100 `#E7E6DE` | `--soft`, `--blush` (2nd block) | Behind the home page's product photos and the gallery thumbnails |
| `--bg-muted` | neutral-200 `#E9E2DA` | `--band`; `#E9DCCB` (two button borders) merged in | Stats band, Complete The Set cards |
| `--bg-brand` | brand-700 `#380F1C` | `--wine`, `--olive`, `--gold` (all end as plum) | Primary button, Gifts panel |
| `--bg-brand-strong` | brand-600 `#631930` | `--wine-2` | Primary button hover |
| `--bg-brand-subtle` | brand-100 `#F0DFD8` | `--pink`, `--blush` | Quote panel, footer |
| `--bg-dark` | neutral-900 `#332C2A` | `--ink` | Announcement bar, the stock meter, the dot between price and VAT |
| `--txt-strong` | brand-700 `#380F1C` | plum | Headings, the stat figures, the quote |
| `--txt-default` | neutral-900 `#332C2A` | `--ink` | Body text |
| `--txt-muted` | neutral-600 `#7C7E64` | `#7C7E64` (21 times) | Navigation, product names, secondary text |
| `--txt-secondary` | neutral-800 `#61686A` | `--muted` | Review country and product, social icons, the factory panel text on the product page |
| `--txt-subtle` | neutral-500 `#A8A99B` | `--mist`, `--faint` `#ABA499` | "Edition of", breadcrumb, inactive tabs, the marquee |
| `--txt-disabled` | neutral-400 `#D7D5CB` | `--stone` | The language switch's other language (DA), the slider's "/4" |
| `--txt-inactive` | brand-400 `#9D837C` | `--steps-off` | The steps not open in How It Works |
| `--txt-brand` | brand-700 `#380F1C` | plum | Brand-coloured UI text: outline buttons, text links, the current tab, the filters title, the active slider arrow |
| `--txt-on-brand` | brand-100 `#F0DFD8` | blush on plum | Text on the primary button and plum panels |
| `--txt-white` | white | `#fff` | The announcement bar, the Cozy Club, the Gifts text |
| `--bd-default` | neutral-300 `#E2E0DB` | `--line` | Dividers, accordion lines |
| `--bd-strong` | neutral-500 `#A8A99B` | `--faint` `#ABA499` | FAQ lines, the quantity field, collection tabs, the slider's inactive arrow, the open thumbnail, the footer divider and link separators |
| `--bd-brand` | brand-700 `#380F1C` | plum | Outline buttons, the active slider arrow, focus |
| `--bd-white` | white | `#fff` | Outline buttons on plum, the Cozy Club field |

Not in the system: the doodle threads (`--thread` `#6F9BD4`, `--thread-line` `#97B5E1`) are illustration, keep them inside the SVGs. The rating stars are `#E2CFA8` (the first block's `--sand`): the system has two colour families (brand and neutral) and no accent, so the stars keep it as their own fill.

Contrast (kept as the site has them, owner's call): `--txt-muted` is 3.83:1 on the page and 4.18:1 on white, `--txt-subtle` 2.18:1, `--txt-inactive` 3.22:1. All three are under WCAG AA (4.5:1). To fix later, point `--txt-muted` at neutral-700 `#6B6D55` (4.88:1) and `--txt-subtle` at neutral-600: one line each, every use follows.

### Layout

- Two breakpoints only: tablet from `48rem` (768px), desktop from `80rem` (1280px). Drop the theme's 719 / 720 / 749 / 879 / 880 / 899 / 900 / 979 / 980 / 1180 / 1380.
- Every section's content sits in `.site-container` (max 1280px; side margin 20px on mobile, 40px on tablet, 80px on desktop: a step per breakpoint, not fluid). No section sets its own side padding.
- Columns: 4 mobile, 8 tablet, 12 desktop; gutter 16px on mobile, 20px on tablet, 24px on desktop. Product and category grids: 2 per row on mobile (`span 2`), 4 on tablet (`span 2` of 8), 4 on desktop (`span 3` of 12).

## Components

The site's parts, as the live desktop site draws them (measured Dec 2026) with the mobile layout of the audit below. Colours are the semantic variables, type the roles (`.text-<role>`), sizes in px (mobile → desktop when they differ). Corners are square everywhere; only avatars, colour swatches, round arrows, dots and the cart badge are circles, the stock meter a pill. One exception: the About page's story video cards (see Story card). No shadows. The mobile layout of each part comes from the mobile demo (echo-demo, Dec 2026): its pages are the reference implementation. A pattern that repeats across parts is a rule in Mobile and UX rules, below.

| Component | Colours | Type | Size and spacing |
| --- | --- | --- | --- |
| Announcement bar | `--bg-dark`, `--txt-white` | `xs` in the heading font, line height 1.5, centred | 8 top and bottom (34 tall on desktop); the last two words never part (a `nowrap` span), so no word sits alone on the second line |
| Header | `--bg-default`, bottom edge `--bd-default` | nav and tools `h6` `--txt-muted`; EN `--txt-muted`, DA `--txt-disabled` | 64 tall below desktop, 80 on desktop. Mobile: menu, logo (24 tall) on the left, then search, account, cart (44 touch areas around 24px icons). Below desktop it sticks to the top, slides away while you scroll down and comes back on any scroll up (after the first 120px). Desktop: nav (28 apart) · logo centred (32 tall) · tools and language, not sticky |
| Mobile menu | page `--bg-default`; open section `--bg-muted`, edge to edge; top items `--txt-muted`, links `--txt-default`, section labels `--txt-strong`; dashed lines `--bd-default` | top items `h4` (20px, weight 400 as the desktop nav), links `lg` in the heading font (16px), labels `label` | a full page; its top row is the header's, with × for ☰. Top items 48 tall: Shop ▾, Gifts, About us ▾, Help, a dashed line between. Shop opens on Editions and Shop by category (labels, links 40 tall, 16 indent), a Latest design card (2:1 photo, label top left, name and View products at the bottom on a dark gradient) and Shop all; About us on its five pages. Both may be open. EN / DA at the bottom. Following a link closes it |
| Primary button | `--bg-brand`, `--txt-on-brand`, edge `--bd-brand`; hover `--bg-brand-strong` | `label` (uppercase) | 43 tall (45 on the product page), 24 side padding, icon 16 with 8 gap |
| Outline button | `--txt-brand`, edge `--bd-brand`; on a plum panel `--txt-on-brand` with `--bd-white` | `label` | as the primary button |
| Paper button (hero) | `--bg-default`, `--txt-strong`, edge `--bd-default` | `label` | as the primary button |
| Text link | `--txt-brand` on light grounds, `--txt-default` on the product page and "See all", `--txt-white` on the Cozy Club photo; underline in the text colour | `label` at 600 | 4 above and below, 1px underline, arrow 14 |
| Round arrow (slider) | active `--txt-brand` + `--bd-brand`, off `--txt-subtle` + `--bd-strong` | — | 48 circle, 1px edge, 16–24 apart |
| Slider pager | arrows as above; count `--txt-strong`, "/4" `--txt-disabled` | count `lg`, tabular figures | under every row that swipes, centred: a round arrow, the count ("1/4", 48 wide so the arrows never move), a round arrow; 24 under the row. A page is as many cards as fit; the arrows go a page, swiping still works, the count follows. Hidden when every card fits; arrows off at the ends. Not under two cards (they stack) or the product gallery (thumbnails) |
| Section | `--bg-default` | title `h2` `--txt-strong` | `--section-y` (40) top and bottom, 80 on top after the hero; title 20 above its content (40 for How It Works); content in `.site-container` |
| Product card | photo on `--bg-media` (home) or `--bg-raised` (collection, product page, search); name `--txt-muted`, edition `--txt-subtle`, price `--txt-default` | name `lg` (line height 1.3), edition `base`, price `lg` at 600 | photo 302:360, packshot inset 8%. Below desktop the text sits close to its photo: 12 between photo and name, 4 between lines; desktop 20 and 8. 2 a row on mobile (span 2 of 4, row gap 40), 4 a row on desktop (span 3, row gap 24 beside the filters), 3 a row beside the filters |
| Category tile | photo on `--bg-media`; name `--txt-default`, arrow `--txt-strong`, price `--txt-default` | name `h4` below desktop, `h3` (300) on desktop; price `lg` | photo 302:420 (cover). Below desktop 12 to the name, 4 to the price, rows 40 apart; desktop 24 and 8. Arrow on the first line of the name, from tablet (on mobile it pushes "Cushion Covers" onto two lines) |
| Marquee | `--txt-subtle` | `xl` at 300 | a divider, not a section: 24 top and bottom below desktop with the role's line height (86 tall); desktop 40 with a 76 line (156 tall, as live); 56 between words |
| How It Works | card `--bg-raised`; open step `--txt-strong` + text `--txt-default`; other steps `--txt-inactive`; lines `--bd-default` | steps `h3` (400 below desktop), text `base` | card 24/20 → 40/60 padding, steps 24 apart with a line under each; one step open at a time; + / − (24) on each step, in line with the title below desktop, in the card's right padding on desktop (so titles wrap as live); desktop: card 600 + photo 680, 556 tall |
| Stats band | `--bg-muted`; figure `--txt-strong` (italic), caption `--txt-default` | figure `h2`, caption `base` | 40 padding and 40 margin above and below. Mobile: one stat a row, the icon (80) left, 32 to the figure and caption, rows 32 apart. From tablet: 4 in a row, centred under the icon (68). Outline button 40 under, full width on mobile, 408 wide on desktop |
| Quote and factory panels | panel `--bg-brand-subtle`; quote / title `--txt-strong`; signature `--txt-muted`, factory text `--txt-secondary`; rule `--bd-strong` | quote `h3` italic (400 below desktop), title `h2`, text `base` | photo above (mobile) or 680 beside a 600 panel, 560 tall (desktop); panel padding 28 → 40 |
| Gifts panel | `--bg-brand`; title `--txt-on-brand`, text `--txt-white`; outline button on plum | title `h2`, text `base` | copy 470 + photo 810, 420 tall (desktop); photo under the copy to the panel's edges (mobile) |
| Review card | `--bg-raised`; name `--txt-default`, country `--txt-secondary`, text `--txt-default`; avatar `--bg-media` (home) or `--bg-muted` (product page); rule `--bd-default`; product chip `--bg-media` | name `h5` at 300, country `xs`, text `lg`, chip `xs` + price `base` at 600 | 20 padding, 16 gap, avatar 48 circle, stars 20 (their own `#E2CFA8`, see Colors). Home: photo over card, the two stacked on mobile (no slider for two), side by side from tablet; 420 tall on desktop only |
| Accordion (product page) | title `--txt-strong`, lines `--bd-default` | title `h4`, body `base` | rows 70 tall (19 padding), +/− 24, body 16 under |
| FAQ | question `--txt-default`, lines `--bd-strong` | question `lg` at 600, answer `base` | 16 padding, answer 8 under the question; desktop: beside the reviews, a rule between |
| Fields | quantity edge `--bd-strong`; Cozy Club line `--bd-white`; search line in the text colour (`--txt-default`); placeholder `--txt-subtle` | `lg` (16px) below desktop, so iOS does not zoom; the search field `lg` everywhere | quantity 45 tall, 8 padding; lines are a bottom edge only. Search field: 58 tall; empty, the search icon left of the placeholder; once typed, the icon moves right as the submit button; focused, the line is 2px (the height stays). No visible label (a hidden one). Click focus draws no outline on a text field (keyboard focus on every other control does) |
| Search | page `--bg-default`; label `--txt-subtle`; status `--txt-secondary` | label `label`, status `base` | a full page over the site, on mobile and desktop (as live): "Search" and close, then the search field, pinned while the results scroll. Before you type: "Popular" and four products. As you type: the products whose name holds every word, "5 results"; nothing: "No results for “…”", a line of help and Shop all. Product cards 2 a row on mobile, 4 from tablet |
| Breadcrumb | `--txt-subtle`, current `--txt-default` | `lg` | 8 gap, one line, the last crumb cut with an ellipsis |
| Collection tabs | `--txt-subtle`, current `--txt-brand`; lines `--bd-strong` | `h4` | 12 padding, lines above and below; below desktop the line below only (the search field's line sits above); below tablet: one row that scrolls, right edge faded |
| Filters card | `--bg-raised`; title `--txt-brand`; rows `--txt-default`, lines `--bd-default` | title `lg` at 600 uppercase, rows `h6` | desktop: 24 padding, 16 gap, beside the grid. Below desktop: one 44 "Filters & sort" button and the product count in a bar that sticks under the header (to the top while the header is away), a line under it; the card opens as a bottom sheet |
| Cozy Club | photo under a 30% black shade (`rgb(0 0 0 / .3)`); `--txt-white` | title `h2` at 400, text `base` | 320 tall, 40 margin above, content 410 wide, centred. Below desktop the form is its own group, 32 under the text (12 between title and text); the field text is centred; the text link is centred on its words, its arrow hanging outside them |
| Footer | `--bg-brand-subtle`; headings `--txt-strong`, links and text `--txt-default`, social icons `--txt-secondary`; rule and link separators `--bd-strong` | headings `h5`, links `base` | 40 padding; desktop: logo 88, 40 under; columns 16 under the heading, links 8 apart; rule 24 above and below; separators between legal links. Mobile, grouped by space: logo 24 above the certificates; a heading 4 above its links (44 touch rows); 48 between groups (brand, Shop + About, Help, payments); legal links 2 a row, no separators; the two notes 4 apart |
| Story card (About) | `--bg-dark` under a gradient; text `--txt-white`; frame in `--txt-muted` (the live olive) | title `h4`, text `base`, place and time `xs` | 9:16, the one rounded card: mobile radius 12 with a 1px frame, the title and a time chip (`--bg-dark`, 30% white edge, radius 2) at the bottom; desktop radius 24, 2px frame, title, text, place and time (as live) |
| Product gallery | photos on `--bg-raised`, edge `--bd-default`; current thumbnail framed `--bd-strong` | — | the photos swipe, one at a time. Mobile: a row of 68 square thumbnails under them (as live), 8 apart, scrolling; the current one framed (2px). Desktop: the same list as a column (81 wide) beside the photo. A tap on a thumbnail slides to its photo; a swipe moves the frame. No sticky Add to cart bar: it doubled the buy box's button |

Example: a section of product cards.

```html
<section class="section">
  <div class="site-container">
    <h2 class="section-title">Latest Designs</h2>
    <div class="site-grid cards">
      <a class="card" href="…">
        <span class="card-photo"><img src="…" alt="…"></span>
        <span class="card-name text-lg">Hills &amp; Valleys Knitted Throw</span>
        <span class="card-edition text-base">Edition of 6</span>
        <span class="card-price text-lg">DKK 1,379</span>
      </a>
    </div>
  </div>
</section>
```

```css
.section { padding-block: var(--section-y); }
.section-title { color: var(--txt-strong); margin-bottom: var(--space-5); }
.cards { row-gap: var(--space-10); }
.card { grid-column: span 2; display: flex; flex-direction: column; gap: var(--space-1); }
.card-photo { aspect-ratio: 302 / 360; background: var(--bg-media); margin-bottom: var(--space-2); }
.card-photo img { width: 100%; height: 100%; object-fit: contain; padding: 8%; }
.card-name { color: var(--txt-muted); line-height: 1.3; }
.card-edition { color: var(--txt-subtle); }
.card-price { color: var(--txt-default); font-weight: 600; }
.btn-primary { display: inline-flex; align-items: center; gap: var(--space-2); min-height: 43px; padding-inline: var(--space-6);
  background: var(--bg-brand); color: var(--txt-on-brand); border: 1px solid var(--bd-brand); }
@media (hover: hover) { .btn-primary:hover { background: var(--bg-brand-strong); } }
@media (min-width: 80rem) {
  .card { grid-column: span 3; gap: var(--space-2); }
  .card-photo { margin-bottom: var(--space-3); }
}
```

The button: `<a class="btn-primary text-label" href="…">See our products</a>`.

## Mobile and UX rules

The live mobile site is not a reference: it never had a design. These rules come from the 375px audit (Dec 2026) and from building the mobile demo (echo-demo: Home, About, Collection, Product), which implements every one of them. **They apply to every page**, built or not: when a new page has a part like one below, it follows the rule. Desktop keeps the live site unless a rule says otherwise. A pattern used in more than one place belongs here; a part's own sizes belong in the Components table.

The rules say what the page does, in HTML and CSS terms, for any stack (the Shopify Liquid theme, Hydrogen, or anything else): build them with that stack's own components and state. The demo is one implementation, in Astro and Tailwind.

### Layout and spacing

1. **One margin, one grid.** Every section's content sits in `.site-container` on `--grid-margin` (20 / 40 / 80px), columns on `.site-grid`; no section sets its own side padding. A card's inner padding is 16–20px on mobile, 24px from tablet. Only backgrounds, photos and rows that swipe reach the screen's edges. (Audit: the hero copy sat 20px from the edge, its slider 24, sections 16, the filters card 40.)
2. **Two breakpoints.** Mobile first, then tablet `48rem` and desktop `80rem`, nothing between. Something that exists below desktop only (a row that bleeds, a faded edge) uses the below-desktop range and says why. (Audit: sections switched between 720 and 980px, so a tablet showed half a page in the mobile layout.)
3. **Group by space.** Inside a group (a card, a footer column, a form) things sit at most half as far apart as the groups do. Cards: 12px photo to name, 4px between lines, 40px between rows. Footer: a heading 4px above its links, 48px between groups. A form is its own group, 32px under the text it follows. Desktop keeps the live spacing.
4. **Space before lines.** A line separates only what space can't. Never two parallel lines with only space between them: where one block's line already closes it (a search field's bottom line), the next block drops its top line (the collection tabs under the search field).
5. **Nothing scrolls sideways.** At every width from 320px, and at 200% zoom, the page is exactly as wide as the screen. A doodle or thread that crosses a section's edge gets `overflow-x: clip` on its section (not `hidden`, which cuts it top and bottom); one with no room below desktop hides there. A single-column grid holding wide content uses `minmax(0, 1fr)`.
6. **Words under the photo, not on it.** Copy that sits over a photo on desktop moves under it on mobile (the hero), or onto a panel. Text on a photo needs the Cozy Club shade.

### Type

7. **Roles only.** Every text takes a type role; no other size, no px. Under 18px the weight is 400 or more, never 300; `h3` is 400 below desktop. Fields are `lg` (16px) below desktop, so iOS does not zoom the page on tap. (Audit: 9, 10, 11, 12.5 and 17px were left in the theme.)
8. **Step down in narrow columns.** A title in a 2-up tile steps down one role until desktop (`h3` to `h4`), so short names stay on one line ("Cushion Covers", "Knitted Bags"); an arrow that would push it onto two lines shows from tablet. A figure that must not break ("Since 1946") takes a role, `h2`, not a fixed 40px.
9. **No orphans, no broken terms.** Headings wrap `pretty`. Where a heading or a short line still ends on one word, or a term would break ("Danish address", "14-day returns", "80-year"), the words that belong together sit in a `white-space: nowrap` span. `pretty` stops working across such a span: wrap whole phrases ("for a 80-year", "family legacy"), not one word, and check every width from 320px to desktop. Paragraphs wrap normally: never `balance`.
10. **Figures that change are tabular.** Counts ("1/4"), prices and times use tabular figures, so nothing shifts as they change.

### Controls

11. **Real elements, real targets.** A link is `<a href>`, an action a `<button>`, a section that opens a `<details>`, a sheet a `popover` or `<dialog>`. Every icon-only control has a name. Touch areas are 44 by 44px or more below desktop (a 24px icon in a 44px button); a 48px round arrow already is.
12. **One of each action on screen.** Never show the same action twice at once: a sticky Add to cart bar under the buy box's own button confused people, and was dropped. One primary (filled) button per view.
13. **A control that can't act is not shown.** A slider pager hides when every card fits, and so do extra arrows with nothing to page (the row keeps its height). At the ends of a row the arrows switch off (disabled), they don't disappear.
14. **Centre what you centre.** In a centred block, centre the words: a text link's arrow hangs outside its label (`position: absolute; left: 100%`), so the label sits on the centre line.
15. **Hover only where there is hover.** Hover styles sit under `@media (hover: hover)`, so a tap never leaves a stuck state.

### Rows, lists and sections that open

16. **Rows that swipe.** A row with more cards than fit is a scroll-snap row: no scrollbar; where the row reaches the screen's edge, the next card peeks. Under it, centred, the slider pager: a round arrow, the count ("1/4"), a round arrow. A page is as many cards as fit, the arrows move a page, swiping still works, the count follows. The same pager under every row (hero, latest designs, photos, stories, journals).
17. **Two never swipe.** Two cards stack on mobile, one under the other. A row that swipes is for three or more.
18. **Galleries take thumbnails.** The product gallery swipes one photo at a time, with a scrolling row of 68px thumbnails under it (as live), the current one framed; a tap slides to its photo. No pager, no dots.
19. **Cards in a row end on one line.** In a row of cards each card is as tall as the row and its link sits at the bottom (`height: 100%`, the link `margin-top: auto`). A photo stacked on a card stretches the card, never the gap between them.
20. **One line for tabs and breadcrumbs.** Tabs that don't fit scroll sideways with a faded right edge (below tablet); from tablet they fit. A breadcrumb never wraps: the last crumb ends in an ellipsis.
21. **Short link lists in two columns.** Footer legal links sit two a row on mobile with no separators, so no line starts with a stray divider; separators on desktop only.
22. **Lists in copy are lists.** Feature lines are a `<ul>` with markers, not lines split by `<br>`. A value with parts (a fibre blend) puts each part on its own line on mobile.
23. **Sections that open show it.** Every section that opens shows its state: + / − (steps, accordions), a chevron that turns (menu, filters), × to close (the FAQ, as live). Where one open at a time is enough, opening one closes the others (`<details name>`). On mobile only the first accordion (Description) starts open.

### Header, sheets and search

24. **The header steps aside.** Below desktop the header sticks to the top, slides away while you scroll down (after the first 120px) and comes back on any scroll up. An anchor lands under it (`scroll-padding-top`). Desktop: not sticky, as live.
25. **Bars needed while scrolling stick under it.** A bar that must stay at hand (the collection's Filters & sort) sticks under the header, and to the top while the header is away, with a line under it.
26. **Sheets.** The menu and search open as full pages, the filters as a bottom sheet (at most 85% of the screen). The page behind does not scroll; the sheet scrolls inside itself. A full-page sheet repeats the header's top row with × in place of ☰, so close sits where the menu button was. Following a link in a sheet closes it.
27. **One search field.** Every search field is the same part: 58px tall, a bottom line, a hidden label. Empty: the search icon left of the placeholder; typed: the icon moves right as the submit button; focused: the line turns 2px and nothing moves. Search opens on popular products and filters as you type; with no results it names the query and offers a way on (Shop all).

## Code

The generated CSS, the source of truth for names and values.

```css
/* type: fluid (clamp), whole px at 375, 768, 1024, 1280, 1440, 1920px */
/* 375px → 768px */
:root {
  --fs-h1: clamp(2.25rem, 1.8325rem + 1.7812vw, 2.6875rem);
  --fs-h2: clamp(1.875rem, 1.6365rem + 1.0178vw, 2.125rem);
  --fs-h3: clamp(1.5rem, 1.3211rem + 0.7634vw, 1.6875rem);
  --fs-h4: clamp(1.25rem, 1.1904rem + 0.2545vw, 1.3125rem);
  --fs-h5: 1.125rem;
  --fs-h6: 1rem;
  --fs-xl: 1.5rem;
  --fs-lg: 1rem;
  --fs-base: 0.875rem;
  --fs-sm: 0.8125rem;
  --fs-xs: 0.75rem;
  --fs-label: 0.75rem;
}

/* 768px → 1024px */
@media (min-width: 48rem) {
  :root {
    --fs-h1: clamp(2.6875rem, 1.75rem + 1.9531vw, 3rem);
    --fs-h2: clamp(2.125rem, 1.75rem + 0.7813vw, 2.25rem);
    --fs-h3: clamp(1.6875rem, 1.3125rem + 0.7813vw, 1.8125rem);
    --fs-h4: clamp(1.3125rem, 1.125rem + 0.3906vw, 1.375rem);
  }
}

/* 1024px → 1280px */
@media (min-width: 64rem) {
  :root {
    --fs-h1: clamp(3rem, 1.75rem + 1.9531vw, 3.3125rem);
    --fs-h2: clamp(2.25rem, 1.75rem + 0.7813vw, 2.375rem);
    --fs-h3: clamp(1.8125rem, 1.3125rem + 0.7813vw, 1.9375rem);
    --fs-h4: clamp(1.375rem, 1.125rem + 0.3906vw, 1.4375rem);
  }
}

/* 1280px → 1440px */
@media (min-width: 80rem) {
  :root {
    --fs-h1: clamp(3.3125rem, 1.8125rem + 1.875vw, 3.5rem);
    --fs-h2: clamp(2.375rem, 1.375rem + 1.25vw, 2.5rem);
    --fs-h3: clamp(1.9375rem, 1.4375rem + 0.625vw, 2rem);
    --fs-h4: clamp(1.4375rem, 0.9375rem + 0.625vw, 1.5rem);
  }
}

/* 1440px and up: the sizes hold */
@media (min-width: 90rem) {
  :root {
    --fs-h1: 3.5rem;
    --fs-h2: 2.5rem;
    --fs-h3: 2rem;
    --fs-h4: 1.5rem;
  }
}

/* fonts: Manrope 300–700, Literata 300–500 and italic 300 (variable fonts, self-hosted: link fonts/fonts.css before this file, or load the same files with a font loader that sets --font-manrope and --font-literata) */
:root {
  --font-sans: var(--font-manrope, "Manrope"), ui-sans-serif, system-ui, sans-serif;
  --font-heading: var(--font-literata, "Literata"), Georgia, ui-serif, serif;
}

/* base text: p, li, td… inherit it */
body {
  font-family: var(--font-sans);
  font-size: var(--fs-base);
  line-height: 1.6;
}

/* text styles: <h1> or class="text-h1" */
h1, .text-h1 {
  font-family: var(--font-heading);
  font-size: var(--fs-h1);
  line-height: 1.36;
  font-weight: 300;
}

h2, .text-h2 {
  font-family: var(--font-heading);
  font-size: var(--fs-h2);
  line-height: 1.2;
  font-weight: 300;
}

h3, .text-h3 {
  font-family: var(--font-heading);
  font-size: var(--fs-h3);
  line-height: 1.3;
  font-weight: 300;
}

h4, .text-h4 {
  font-family: var(--font-heading);
  font-size: var(--fs-h4);
  line-height: 1.3;
  font-weight: 400;
}

h5, .text-h5 {
  font-family: var(--font-heading);
  font-size: var(--fs-h5);
  line-height: 1.3;
  font-weight: 500;
}

h6, .text-h6 {
  font-family: var(--font-heading);
  font-size: var(--fs-h6);
  line-height: 1.5;
  font-weight: 400;
}

.text-xl {
  font-size: var(--fs-xl);
  line-height: 1.6;
  font-weight: 600;
}

.text-lg {
  font-size: var(--fs-lg);
  line-height: 1.6;
  font-weight: 400;
}

.text-base {
  font-size: var(--fs-base);
  line-height: 1.6;
  font-weight: 400;
}

.text-sm {
  font-size: var(--fs-sm);
  line-height: 1.6;
  font-weight: 400;
}

.text-xs {
  font-size: var(--fs-xs);
  line-height: 1.6;
  font-weight: 400;
}

.text-label {
  font-size: var(--fs-label);
  line-height: 1.6;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* breakpoints: tablet 48rem (768px), desktop 80rem (1280px) */

/* grid: 4 / 8 / 12 columns, max 1280px
   margin and gutter per breakpoint */
:root {
  --grid-columns: 4;
  --grid-margin: 1.25rem;
  --grid-gutter: 1rem;
  --container-max: 80rem;
}

@media (min-width: 48rem) {
  :root {
    --grid-columns: 8;
    --grid-margin: 2.5rem;
    --grid-gutter: 1.25rem;
  }
}

@media (min-width: 80rem) {
  :root {
    --grid-columns: 12;
    --grid-margin: 5rem;
    --grid-gutter: 1.5rem;
  }
}

/* .site-container: page width + side margins. Wrap each section.
   .site-grid: columns + gutter, inside .site-container for column layouts.
   Children: grid-column: span 2 (mobile), span 3 from desktop (4 a row). One row of items: use flex. */
.site-container {
  box-sizing: content-box;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--grid-margin);
}

.site-grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
  column-gap: var(--grid-gutter);
}

/* spacing: the steps the site uses, 4 to 80px (Tailwind's 1, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20).
   A section is --section-y top and bottom; the first one after the hero has 80px on top */
:root {
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-7: 1.75rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-15: 3.75rem;
  --space-20: 5rem;
  --section-y: var(--space-10);
}

/* focus: keyboard focus on every control. A text field shows its caret instead: browsers match :focus-visible
   on a click into a field too, so an outline there would show on every click */
:focus-visible {
  outline: 2px solid var(--bd-brand);
  outline-offset: 2px;
}
:where(input:not([type="checkbox"], [type="radio"]), textarea):focus-visible {
  outline: none;
}

/* wrapping: headings avoid a short last line (a heading role on another tag adds text-wrap: pretty). Paragraphs wrap normally */
h1, h2, h3, h4, h5, h6 {
  text-wrap: pretty;
}

/* light only: EchoByJMG has no dark theme */
:root {
  color-scheme: light;
}

:root {
  /* primitives: use the semantic colors below */
  --brand-100: #f0dfd8;
  --brand-400: #9d837c;
  --brand-600: #631930;
  --brand-700: #380f1c;

  --neutral-50: #f6f5f1;
  --neutral-100: #e7e6de;
  --neutral-200: #e9e2da;
  --neutral-300: #e2e0db;
  --neutral-400: #d7d5cb;
  --neutral-500: #a8a99b;
  --neutral-600: #7c7e64;
  --neutral-700: #6b6d55;
  --neutral-800: #61686a;
  --neutral-900: #332c2a;
  --neutral-950: #252729;

  /* text */
  --txt-strong: var(--brand-700);
  --txt-default: var(--neutral-900);
  --txt-muted: var(--neutral-600);
  --txt-brand: var(--brand-700);
  --txt-on-brand: var(--brand-100);
  --txt-white: #fff;
  --txt-disabled: var(--neutral-400);
  --txt-secondary: var(--neutral-800);
  --txt-subtle: var(--neutral-500);
  --txt-inactive: var(--brand-400);

  /* background */
  --bg-default: var(--neutral-50);
  --bg-raised: #fff;
  --bg-brand: var(--brand-700);
  --bg-brand-subtle: var(--brand-100);
  --bg-brand-strong: var(--brand-600);
  --bg-muted: var(--neutral-200);
  --bg-dark: var(--neutral-900);
  --bg-media: var(--neutral-100);

  /* border */
  --bd-default: var(--neutral-300);
  --bd-strong: var(--neutral-500);
  --bd-brand: var(--brand-700);
  --bd-white: #fff;
}

/* base: page text and background */
body {
  color: var(--txt-default);
  background-color: var(--bg-default);
}
```
