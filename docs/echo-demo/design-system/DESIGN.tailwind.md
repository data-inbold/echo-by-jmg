---
name: EchoByJMG design system
description: EchoByJMG, the site's own colours and type sizes named as a system, with its grid, spacing and components. Light only.
colors:
  "fg-strong": "#380f1c"
  "fg": "#332c2a"
  "fg-muted": "#7c7e64"
  "fg-brand": "#380f1c"
  "on-brand": "#f0dfd8"
  "fg-white": "#ffffff"
  "fg-disabled": "#d7d5cb"
  "surface": "#f6f5f1"
  "surface-raised": "#ffffff"
  "primary": "#380f1c"
  "brand-subtle": "#f0dfd8"
  "brand-strong": "#631930"
  "surface-muted": "#e9e2da"
  "surface-dark": "#332c2a"
  "line": "#e2e0db"
  "line-strong": "#a8a99b"
  "line-brand": "#380f1c"
  "line-white": "#ffffff"
  "fg-secondary": "#61686a"
  "fg-subtle": "#a8a99b"
  "fg-inactive": "#9d837c"
  "surface-media": "#e7e6de"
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
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.fg-white}"
    typography: "{typography.xs}"
  "button-primary":
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-brand}"
    typography: "{typography.label}"
    rounded: 0px
    height: 43px
    padding: 0 24px
  "button-primary-hover":
    backgroundColor: "{colors.brand-strong}"
    textColor: "{colors.on-brand}"
  "button-outline":
    textColor: "{colors.fg-brand}"
    typography: "{typography.label}"
    rounded: 0px
    height: 43px
    padding: 0 24px
  "text-link":
    textColor: "{colors.fg-brand}"
    typography: "{typography.label}"
  "card":
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.fg}"
    rounded: 0px
    padding: 20px
  "product-photo":
    backgroundColor: "{colors.surface-media}"
    rounded: 0px
  "product-name":
    textColor: "{colors.fg-muted}"
    typography: "{typography.lg}"
  "product-edition":
    textColor: "{colors.fg-subtle}"
    typography: "{typography.base}"
  "stats-band":
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.fg-strong}"
    padding: 40px
  "quote-panel":
    backgroundColor: "{colors.brand-subtle}"
    textColor: "{colors.fg-strong}"
    padding: 40px
  "gift-panel":
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-brand}"
    padding: 40px
  "footer":
    backgroundColor: "{colors.brand-subtle}"
    textColor: "{colors.fg}"
    padding: 40px
  "divider":
    backgroundColor: "{colors.line}"
  "field-border":
    backgroundColor: "{colors.line-strong}"
  "focus-ring":
    backgroundColor: "{colors.line-brand}"
---

# EchoByJMG design system

## Overview

This file describes the design system of this project. Read it before writing UI code, and follow it instead of inventing values.

- Colors come in two layers: primitives (the site's own colours: brand, its four plum shades 100, 400, 600 and 700; neutral, eleven steps 50 to 950) and semantic colors (text, background, border) that point at a primitive. Components use the semantic layer only.
- Light only: the site has no dark theme. Each semantic colour has one value, and `color-scheme: light` is set on `:root`.
- Type is fluid: one `clamp()` per stretch between the major viewports (375px, 768px, 1024px, 1280px, 1440px, 1920px), whole px at each of them and straight lines between, from the mobile size to the desktop size, then it holds.
- Fonts: `Manrope` for body text, `Literata` for headings (`--font-sans`, `--font-heading` in the code, which lists the weights to load).
- Breakpoints: tablet from 768px (`48rem`), desktop from 1280px (`80rem`), the variants `tablet:` and `desktop:`.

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

Each color points at a primitive. Its name is the same in the front matter (`brand` is `primary` in the front matter).

### Text

| Color | Value |
| --- | --- |
| `text-fg-strong` | `brand-700` |
| `text-fg` | `neutral-900` |
| `text-fg-muted` | `neutral-600` |
| `text-fg-brand` | `brand-700` |
| `text-on-brand` | `brand-100` |
| `text-fg-white` | `white` |
| `text-fg-disabled` | `neutral-400` |
| `text-fg-secondary` | `neutral-800` |
| `text-fg-subtle` | `neutral-500` |
| `text-fg-inactive` | `brand-400` |

### Background

| Color | Value |
| --- | --- |
| `bg-surface` | `neutral-50` |
| `bg-surface-raised` | `white` |
| `bg-brand` | `brand-700` |
| `bg-brand-subtle` | `brand-100` |
| `bg-brand-strong` | `brand-600` |
| `bg-surface-muted` | `neutral-200` |
| `bg-surface-dark` | `neutral-900` |
| `bg-surface-media` | `neutral-100` |

### Border

| Color | Value |
| --- | --- |
| `border-line` | `neutral-300` |
| `border-line-strong` | `neutral-500` |
| `border-line-brand` | `brand-700` |
| `border-line-white` | `white` |

### Contrast

The pairs the colors are made for (WCAG 2.2: 4.5:1 for text, 3:1 for the edge of a control).

| Text or border | On | Contrast | Needs |
| --- | --- | --- | --- |
| `text-fg-strong` | `bg-surface` | 15.36:1 | 4.5:1 |
| `text-fg` | `bg-surface` | 12.54:1 | 4.5:1 |
| `text-fg-muted` | `bg-surface` | 3.83:1 | 4.5:1 (fails) |
| `text-fg` | `bg-surface-muted` | 10.66:1 | 4.5:1 |
| `text-fg-muted` | `bg-surface-muted` | 3.25:1 | 4.5:1 (fails) |
| `text-fg` | `bg-surface-raised` | 13.69:1 | 4.5:1 |
| `text-fg-muted` | `bg-surface-raised` | 4.18:1 | 4.5:1 (fails) |
| `text-fg-brand` | `bg-surface` | 15.36:1 | 4.5:1 |
| `text-on-brand` | `bg-brand` | 12.97:1 | 4.5:1 |
| `text-fg-brand` | `bg-brand-subtle` | 12.97:1 | 4.5:1 |
| `text-fg-white` | `bg-brand-strong` | 12.26:1 | 4.5:1 |
| `text-fg-white` | `bg-surface-dark` | 13.69:1 | 4.5:1 |
| `border-line-strong` | `bg-surface` | 2.18:1 | 3:1 (fails) |
| `border-line-strong` | `bg-surface-raised` | 2.38:1 | 3:1 (fails) |
| `border-line-brand` | `bg-surface` | 15.36:1 | 3:1 |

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

Lay pages out on the grid (`site-container` and `site-grid`): a container of at most 1280px, centred, with the columns, margin and gutter of the viewport. Margin and gutter are stepped: they change at the breakpoints, with their own tablet value.

| Viewport | Width | Columns | Margin | Gutter |
| --- | --- | --- | --- | --- |
| Mobile | 375px | 4 | 20px | 16px |
| Tablet | 1024px | 8 | 40px | 20px |
| Desktop | 1440px | 12 | 80px | 24px |
| Wide | 1920px | 12 | 80px | 24px |

## Do's and Don'ts

- Do use the semantic color utilities for every color: `text-fg` (body text), `text-fg-strong` (headings), `text-fg-*`, `text-on-brand`, `bg-surface`, `bg-surface-*`, `bg-brand`, `bg-brand-subtle`, `bg-brand-strong`, `border-line`, `border-line-*` (the Color column below). A semantic color exists only as a utility: there is no CSS variable for it.
- Do use a primitive (`var(--brand-700)`, `var(--neutral-200)`: plain variables, not utilities) only to define a new semantic color in `@theme inline`.
- Do use `border-line-strong` for the edge of a field (input, select, checkbox): `border-line` is a divider, too light for a control.
- Do pick text colours by rank: `text-fg-strong` for headings, `text-fg` for body text, `text-fg-secondary`, `text-fg-muted`, `text-fg-subtle`, `text-fg-disabled` for less and less important text (in that order of contrast), `text-fg-inactive` for a step not open. `text-fg-brand` is brand-coloured UI text (outline buttons, text links, the current tab); `text-on-brand` and `text-fg-white` go on `bg-brand` and `bg-surface-dark` or a photo.
- Do take spacing from the steps (Tailwind's 4px scale: 1, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20) and the grid (`site-container`, `site-grid`); a section is `py-10`.
- Do keep corners square and add no shadows; only avatars, swatches and round arrows are circles.
- Tailwind's own palette is off (`--color-*: initial`): `bg-red-500`, `text-white` or `bg-neutral-500` do not exist, every colour is a semantic one.
- Don't use Tailwind's `md:` / `lg:` for the system's breakpoints: they are `tablet:` and `desktop:`.
- Don't write a hex, rgb or hsl value in a component. The only values outside the system: the rating stars' `#E2CFA8`, the Cozy Club photo's shade `rgb(0 0 0 / .3)` and the doodle threads' blues inside their SVGs.
- Don't add a dark theme (`dark:` variants, `prefers-color-scheme` rules): the site is light only.
- Do set text with the utilities `text-<role>` (one per role below; `h1`…`h6` and `body` take theirs in `@layer base`). Don't set a font size in px.

## EchoByJMG: what each part uses

The tables below use the CSS variable names. In Tailwind they are utilities: `--txt-X` is `text-fg-X` (`--txt-default` is `text-fg`, `--txt-on-brand` is `text-on-brand`), `--bg-X` is `bg-surface-X` (`--bg-default` is `bg-surface`, `--bg-brand*` is `bg-brand*`), `--bd-X` is `border-line-X` (`--bd-default` is `border-line`).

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
| Announcement bar | `bg-surface-dark`, `text-fg-white` | `xs` in the heading font, line height 1.5, centred | 8 top and bottom (34 tall on desktop); the last two words never part (a `nowrap` span), so no word sits alone on the second line |
| Header | `bg-surface`, bottom edge `border-line` | nav and tools `h6` `text-fg-muted`; EN `text-fg-muted`, DA `text-fg-disabled` | 64 tall below desktop, 80 on desktop. Mobile: menu, logo (24 tall) on the left, then search, account, cart (44 touch areas around 24px icons). Below desktop it sticks to the top, slides away while you scroll down and comes back on any scroll up (after the first 120px). Desktop: nav (28 apart) · logo centred (32 tall) · tools and language, not sticky |
| Mobile menu | page `bg-surface`; open section `bg-surface-muted`, edge to edge; top items `text-fg-muted`, links `text-fg`, section labels `text-fg-strong`; dashed lines `border-line` | top items `h4` (20px, weight 400 as the desktop nav), links `lg` in the heading font (16px), labels `label` | a full page; its top row is the header's, with × for ☰. Top items 48 tall: Shop ▾, Gifts, About us ▾, Help, a dashed line between. Shop opens on Editions and Shop by category (labels, links 40 tall, 16 indent), a Latest design card (2:1 photo, label top left, name and View products at the bottom on a dark gradient) and Shop all; About us on its five pages. Both may be open. EN / DA at the bottom. Following a link closes it |
| Primary button | `bg-brand`, `text-on-brand`, edge `border-line-brand`; hover `bg-brand-strong` | `label` (uppercase) | 43 tall (45 on the product page), 24 side padding, icon 16 with 8 gap |
| Outline button | `text-fg-brand`, edge `border-line-brand`; on a plum panel `text-on-brand` with `border-line-white` | `label` | as the primary button |
| Paper button (hero) | `bg-surface`, `text-fg-strong`, edge `border-line` | `label` | as the primary button |
| Text link | `text-fg-brand` on light grounds, `text-fg` on the product page and "See all", `text-fg-white` on the Cozy Club photo; underline in the text colour | `label` at 600 | 4 above and below, 1px underline, arrow 14 |
| Round arrow (slider) | active `text-fg-brand` + `border-line-brand`, off `text-fg-subtle` + `border-line-strong` | — | 48 circle, 1px edge, 16–24 apart |
| Slider pager | arrows as above; count `text-fg-strong`, "/4" `text-fg-disabled` | count `lg`, tabular figures | under every row that swipes, centred: a round arrow, the count ("1/4", 48 wide so the arrows never move), a round arrow; 24 under the row. A page is as many cards as fit; the arrows go a page, swiping still works, the count follows. Hidden when every card fits; arrows off at the ends. Not under two cards (they stack) or the product gallery (thumbnails) |
| Section | `bg-surface` | title `h2` `text-fg-strong` | `--section-y` (40) top and bottom, 80 on top after the hero; title 20 above its content (40 for How It Works); content in `.site-container` |
| Product card | photo on `bg-surface-media` (home) or `bg-surface-raised` (collection, product page, search); name `text-fg-muted`, edition `text-fg-subtle`, price `text-fg` | name `lg` (line height 1.3), edition `base`, price `lg` at 600 | photo 302:360, packshot inset 8%. Below desktop the text sits close to its photo: 12 between photo and name, 4 between lines; desktop 20 and 8. 2 a row on mobile (span 2 of 4, row gap 40), 4 a row on desktop (span 3, row gap 24 beside the filters), 3 a row beside the filters |
| Category tile | photo on `bg-surface-media`; name `text-fg`, arrow `text-fg-strong`, price `text-fg` | name `h4` below desktop, `h3` (300) on desktop; price `lg` | photo 302:420 (cover). Below desktop 12 to the name, 4 to the price, rows 40 apart; desktop 24 and 8. Arrow on the first line of the name, from tablet (on mobile it pushes "Cushion Covers" onto two lines) |
| Marquee | `text-fg-subtle` | `xl` at 300 | a divider, not a section: 24 top and bottom below desktop with the role's line height (86 tall); desktop 40 with a 76 line (156 tall, as live); 56 between words |
| How It Works | card `bg-surface-raised`; open step `text-fg-strong` + text `text-fg`; other steps `text-fg-inactive`; lines `border-line` | steps `h3` (400 below desktop), text `base` | card 24/20 → 40/60 padding, steps 24 apart with a line under each; one step open at a time; + / − (24) on each step, in line with the title below desktop, in the card's right padding on desktop (so titles wrap as live); desktop: card 600 + photo 680, 556 tall |
| Stats band | `bg-surface-muted`; figure `text-fg-strong` (italic), caption `text-fg` | figure `h2`, caption `base` | 40 padding and 40 margin above and below. Mobile: one stat a row, the icon (80) left, 32 to the figure and caption, rows 32 apart. From tablet: 4 in a row, centred under the icon (68). Outline button 40 under, full width on mobile, 408 wide on desktop |
| Quote and factory panels | panel `bg-brand-subtle`; quote / title `text-fg-strong`; signature `text-fg-muted`, factory text `text-fg-secondary`; rule `border-line-strong` | quote `h3` italic (400 below desktop), title `h2`, text `base` | photo above (mobile) or 680 beside a 600 panel, 560 tall (desktop); panel padding 28 → 40 |
| Gifts panel | `bg-brand`; title `text-on-brand`, text `text-fg-white`; outline button on plum | title `h2`, text `base` | copy 470 + photo 810, 420 tall (desktop); photo under the copy to the panel's edges (mobile) |
| Review card | `bg-surface-raised`; name `text-fg`, country `text-fg-secondary`, text `text-fg`; avatar `bg-surface-media` (home) or `bg-surface-muted` (product page); rule `border-line`; product chip `bg-surface-media` | name `h5` at 300, country `xs`, text `lg`, chip `xs` + price `base` at 600 | 20 padding, 16 gap, avatar 48 circle, stars 20 (their own `#E2CFA8`, see Colors). Home: photo over card, the two stacked on mobile (no slider for two), side by side from tablet; 420 tall on desktop only |
| Accordion (product page) | title `text-fg-strong`, lines `border-line` | title `h4`, body `base` | rows 70 tall (19 padding), +/− 24, body 16 under |
| FAQ | question `text-fg`, lines `border-line-strong` | question `lg` at 600, answer `base` | 16 padding, answer 8 under the question; desktop: beside the reviews, a rule between |
| Fields | quantity edge `border-line-strong`; Cozy Club line `border-line-white`; search line in the text colour (`text-fg`); placeholder `text-fg-subtle` | `lg` (16px) below desktop, so iOS does not zoom; the search field `lg` everywhere | quantity 45 tall, 8 padding; lines are a bottom edge only. Search field: 58 tall; empty, the search icon left of the placeholder; once typed, the icon moves right as the submit button; focused, the line is 2px (the height stays). No visible label (a hidden one). Click focus draws no outline on a text field (keyboard focus on every other control does) |
| Search | page `bg-surface`; label `text-fg-subtle`; status `text-fg-secondary` | label `label`, status `base` | a full page over the site, on mobile and desktop (as live): "Search" and close, then the search field, pinned while the results scroll. Before you type: "Popular" and four products. As you type: the products whose name holds every word, "5 results"; nothing: "No results for “…”", a line of help and Shop all. Product cards 2 a row on mobile, 4 from tablet |
| Breadcrumb | `text-fg-subtle`, current `text-fg` | `lg` | 8 gap, one line, the last crumb cut with an ellipsis |
| Collection tabs | `text-fg-subtle`, current `text-fg-brand`; lines `border-line-strong` | `h4` | 12 padding, lines above and below; below desktop the line below only (the search field's line sits above); below tablet: one row that scrolls, right edge faded |
| Filters card | `bg-surface-raised`; title `text-fg-brand`; rows `text-fg`, lines `border-line` | title `lg` at 600 uppercase, rows `h6` | desktop: 24 padding, 16 gap, beside the grid. Below desktop: one 44 "Filters & sort" button and the product count in a bar that sticks under the header (to the top while the header is away), a line under it; the card opens as a bottom sheet |
| Cozy Club | photo under a 30% black shade (`rgb(0 0 0 / .3)`); `text-fg-white` | title `h2` at 400, text `base` | 320 tall, 40 margin above, content 410 wide, centred. Below desktop the form is its own group, 32 under the text (12 between title and text); the field text is centred; the text link is centred on its words, its arrow hanging outside them |
| Footer | `bg-brand-subtle`; headings `text-fg-strong`, links and text `text-fg`, social icons `text-fg-secondary`; rule and link separators `border-line-strong` | headings `h5`, links `base` | 40 padding; desktop: logo 88, 40 under; columns 16 under the heading, links 8 apart; rule 24 above and below; separators between legal links. Mobile, grouped by space: logo 24 above the certificates; a heading 4 above its links (44 touch rows); 48 between groups (brand, Shop + About, Help, payments); legal links 2 a row, no separators; the two notes 4 apart |
| Story card (About) | `bg-surface-dark` under a gradient; text `text-fg-white`; frame in `text-fg-muted` (the live olive) | title `h4`, text `base`, place and time `xs` | 9:16, the one rounded card: mobile radius 12 with a 1px frame, the title and a time chip (`bg-surface-dark`, 30% white edge, radius 2) at the bottom; desktop radius 24, 2px frame, title, text, place and time (as live) |
| Product gallery | photos on `bg-surface-raised`, edge `border-line`; current thumbnail framed `border-line-strong` | — | the photos swipe, one at a time. Mobile: a row of 68 square thumbnails under them (as live), 8 apart, scrolling; the current one framed (2px). Desktop: the same list as a column (81 wide) beside the photo. A tap on a thumbnail slides to its photo; a swipe moves the frame. No sticky Add to cart bar: it doubled the buy box's button |


Example: a section of product cards, and the primary button.

```html
<section class="py-10">
  <div class="site-container">
    <h2 class="text-fg-strong mb-5">Latest Designs</h2>
    <div class="site-grid gap-y-10">
      <a class="col-span-2 desktop:col-span-3 flex flex-col gap-1 desktop:gap-2" href="…">
        <span class="mb-2 aspect-[302/360] bg-surface-media desktop:mb-3"><img class="size-full object-contain p-[8%]" src="…" alt="…"></span>
        <span class="text-lg leading-[1.3] text-fg-muted">Hills &amp; Valleys Knitted Throw</span>
        <span class="text-base text-fg-subtle">Edition of 6</span>
        <span class="text-lg font-semibold text-fg">DKK 1,379</span>
      </a>
    </div>
  </div>
</section>

<a class="inline-flex min-h-[43px] items-center gap-2 border border-line-brand bg-brand px-6 text-label uppercase text-on-brand hover:bg-brand-strong" href="…">See our products</a>
```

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

The generated Tailwind v4 CSS (`@import "tailwindcss";` then this file), the source of truth for names and values.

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
@theme {
  --font-sans: var(--font-manrope, "Manrope"), ui-sans-serif, system-ui, sans-serif;
  --font-heading: var(--font-literata, "Literata"), Georgia, ui-serif, serif;
}

/* use: class="text-h1" … "text-label"
   (a heading on another tag: add font-heading; text-label is always uppercase: class="text-label uppercase") */
@theme inline {
  --text-h1: var(--fs-h1);
  --text-h1--line-height: 1.36;
  --text-h1--font-weight: 300;
  --text-h2: var(--fs-h2);
  --text-h2--line-height: 1.2;
  --text-h2--font-weight: 300;
  --text-h3: var(--fs-h3);
  --text-h3--line-height: 1.3;
  --text-h3--font-weight: 300;
  --text-h4: var(--fs-h4);
  --text-h4--line-height: 1.3;
  --text-h4--font-weight: 400;
  --text-h5: var(--fs-h5);
  --text-h5--line-height: 1.3;
  --text-h5--font-weight: 500;
  --text-h6: var(--fs-h6);
  --text-h6--line-height: 1.5;
  --text-h6--font-weight: 400;
  --text-xl: var(--fs-xl);
  --text-xl--line-height: 1.6;
  --text-xl--font-weight: 600;
  --text-lg: var(--fs-lg);
  --text-lg--line-height: 1.6;
  --text-lg--font-weight: 400;
  --text-base: var(--fs-base);
  --text-base--line-height: 1.6;
  --text-base--font-weight: 400;
  --text-sm: var(--fs-sm);
  --text-sm--line-height: 1.6;
  --text-sm--font-weight: 400;
  --text-xs: var(--fs-xs);
  --text-xs--line-height: 1.6;
  --text-xs--font-weight: 400;
  --text-label: var(--fs-label);
  --text-label--line-height: 1.6;
  --text-label--font-weight: 500;
  --text-label--letter-spacing: 0.1em;
}

/* base: body text and h1–h6 */
@layer base {
  body {
    @apply text-base;
  }
  h1 {
    @apply font-heading text-h1;
  }
  h2 {
    @apply font-heading text-h2;
  }
  h3 {
    @apply font-heading text-h3;
  }
  h4 {
    @apply font-heading text-h4;
  }
  h5 {
    @apply font-heading text-h5;
  }
  h6 {
    @apply font-heading text-h6;
  }
}

/* breakpoints: tablet 48rem (768px), desktop 80rem (1280px)
   as tablet: and desktop: (sm: … 2xl: still work) */
@theme {
  --breakpoint-tablet: 48rem;
  --breakpoint-desktop: 80rem;
}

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

/* site-container: page width + side margins. Wrap each section.
   site-grid: columns + gutter, inside site-container for column layouts.
   Children: col-span-2 desktop:col-span-3 (4 a row). One row of items: use flex.
   (Tailwind's container is untouched) */
@utility site-container {
  box-sizing: content-box;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--grid-margin);
}

@utility site-grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-columns), minmax(0, 1fr));
  column-gap: var(--grid-gutter);
}

/* primitives: plain variables, not utilities. Use the semantic colours below; a primitive only defines a new one */
:root {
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
}

@theme inline {
  /* Tailwind's own palette is off (bg-red-500, text-white… do not exist): these are the only colours */
  --color-*: initial;

  /* text: text-* */
  --color-fg-strong: var(--brand-700);
  --color-fg: var(--neutral-900);
  --color-fg-muted: var(--neutral-600);
  --color-fg-brand: var(--brand-700);
  --color-on-brand: var(--brand-100);
  --color-fg-white: #fff;
  --color-fg-disabled: var(--neutral-400);
  --color-fg-secondary: var(--neutral-800);
  --color-fg-subtle: var(--neutral-500);
  --color-fg-inactive: var(--brand-400);

  /* background: bg-* */
  --color-surface: var(--neutral-50);
  --color-surface-raised: #fff;
  --color-brand: var(--brand-700);
  --color-brand-subtle: var(--brand-100);
  --color-brand-strong: var(--brand-600);
  --color-surface-muted: var(--neutral-200);
  --color-surface-dark: var(--neutral-900);
  --color-surface-media: var(--neutral-100);

  /* border: border-* */
  --color-line: var(--neutral-300);
  --color-line-strong: var(--neutral-500);
  --color-line-brand: var(--brand-700);
  --color-line-white: #fff;
}

/* spacing: Tailwind's 4px scale. The site uses 1, 2, 3, 4, 5, 6, 7, 8, 10, 15, 20 (4 to 80px): p-5, gap-6, py-10…
   A section is py-10 (40px); the first one after the hero pt-20 (80px) */

/* focus: keyboard focus on every control. A text field shows its caret instead: browsers match :focus-visible
   on a click into a field too, so an outline there would show on every click */
@layer base {
  :focus-visible {
    @apply outline-2 outline-offset-2 outline-line-brand;
  }
  :where(input:not([type="checkbox"], [type="radio"]), textarea):focus-visible {
    @apply outline-none;
  }
}

/* wrapping: headings avoid a short last line (a heading role on another tag: add text-pretty).
   Paragraphs wrap normally: no text-balance, no text-pretty */
@layer base {
  h1, h2, h3, h4, h5, h6 {
    @apply text-pretty;
  }
}

/* light only: EchoByJMG has no dark theme */
:root {
  color-scheme: light;
}

/* base: page text and background */
@layer base {
  body {
    @apply bg-surface text-fg;
  }
}
```
