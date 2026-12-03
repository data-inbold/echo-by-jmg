# EchoByJMG mobile demo: reference guide

A reference implementation of the EchoByJMG mobile redesign, on the EchoByJMG design system. Four pages, built in Astro and Tailwind v4, on the live site's URLs.

| Page       | File                                           |
| ---------- | ---------------------------------------------- |
| Home       | `src/pages/index.astro`                        |
| About      | `src/pages/pages/about-us.astro`               |
| Collection | `src/pages/collections/blankets.astro`         |
| Product    | `src/pages/products/hills-valleys-throw.astro` |

## What this repo is, and isn't

- **It is a reference.** It shows how every part of the four key pages looks and behaves on mobile, tablet and desktop, built only from the design system's tokens. Use it to see a pattern working, read its markup and measure it.
- **It is not the production codebase, and the system is not tied to Astro.** The production site may be the Shopify Liquid theme, Hydrogen or another stack. The design system is guidelines and tokens written in CSS and HTML terms. Port what a pattern _does_ (layout, spacing, type roles, behaviour), not the Astro or Tailwind syntax. `docs/patterns.md` has porting notes for Liquid and Hydrogen.
- **The hand-off is mobile.** Everything below 1280px: phones, then tablets from 768px. The live mobile site was never designed and is not a reference: never copy a mobile layout from it. The demo also has a desktop layout (it follows the live site), but desktop is out of scope: it is there for context, not to be enforced.
- **Layout is done; behaviour partly.**
  - Built: the sliders, the full-page search (filters as you type), the mobile menu, the header that hides on scroll down, the product gallery thumbnails.
  - Not built (real elements, no script): quantity, sorting, filtering, the forms, the cart.
- **Accessibility is the next pass.** Real elements, accessible names and 44px touch targets are in. A keyboard and screen-reader walk has not been done.
- Light only. No dark theme.

## Read in this order

1. **`design-system/DESIGN.md`** (plain CSS names) or **`DESIGN.tailwind.md`** (Tailwind names): the system, and the source of truth. It covers:
   - colours, type roles, grid and spacing;
   - the **Components** table: every part's colours, type and sizes, mobile → desktop;
   - the **Mobile and UX rules**: 27 patterns every page follows, built yet or not.
2. **`docs/patterns.md`**: each of the 27 rules in code, with what to build in any stack, where the demo does it, porting notes, and what was decided against.
3. **The page files** (table above): the markup. Each section starts with a `<!-- ===== name: what it does on mobile / desktop ===== -->` comment.
4. **`docs/checking.md`**: how a page is checked (widths, overflow, roles, orphans).
5. **`AGENTS.md`**: the rules for code _in this repo_ (Astro and Tailwind), and the 27 rules in short.

`design-system/` holds the design system's files, read-only; `design-system/README.md` says what each is. To use this repo's rules in your own codebase, see "Using it in your codebase" below.

## Using it in your codebase

**`handoff/AGENTS.md`** is a ready rules file for the production codebase. It has the context, the code rules, the 27 Mobile and UX rules in short, and where to look in this repo for each thing.

1. Put this repo next to your project, or inside it as `echo-demo/`. If it sits elsewhere, replace `echo-demo/` in the file with its path.
2. Copy `handoff/AGENTS.md` into your project's root:
   - as `AGENTS.md` for Codex, Cursor and most assistants;
   - as `CLAUDE.md` for Claude Code;
   - or append it to the file you already have.

Every AI session in your project then starts with the rules, and treats this repo as a read-only reference.

The design system is read-only for you too. If a page needs a change to it (a token, a role, a rule), send the change to the design system's owner rather than patching one page.

## The foundations

|             | Value                                                                                                                                                                                                  | Where                              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| Breakpoints | two only: tablet `48rem` (768px), desktop `80rem` (1280px). Mobile first                                                                                                                               | rule 2                             |
| Container   | max 1280px; side margin **20 / 40 / 80px** (mobile / tablet / desktop), a step, not fluid                                                                                                              | `.site-container`, rule 1          |
| Grid        | **4 / 8 / 12** columns; gutter **16 / 20 / 24px**                                                                                                                                                      | `.site-grid`                       |
| Spacing     | 4px steps: 4, 8, 12, 16, 20, 24, 28, 32, 40, 60, 80. A section is 40px top and bottom; a section title 20px above its content. Inside a group at most half the gap between groups                      | `--space-*`, `--section-y`, rule 3 |
| Type        | roles only: `h1`…`h6`, `xl`, `lg`, `base` (14px body), `sm`, `xs`, `label`. Literata for headings, Manrope for text. Under 18px never weight 300. Fields 16px (`lg`) below desktop so iOS doesn't zoom | DESIGN.md, "Type roles"; rule 7    |
| Colour      | semantic only: `--txt-*`, `--bg-*`, `--bd-*`. Never a hex in a component. Exceptions: the rating stars `#E2CFA8`, the Cozy Club shade `rgb(0 0 0 / .3)`, the doodle threads' blue                      | DESIGN.md, "Colors"                |
| Shape       | square corners, no shadows. Circles for avatars, swatches, round arrows, dots, the cart badge. One rounded card: the About story cards                                                                 | Components                         |
| Wrapping    | headings `text-wrap: pretty`; paragraphs wrap normally (never `balance`). Phrases that must not part sit in a `white-space: nowrap` span                                                               | rule 9                             |
| Focus       | `:focus-visible` outline 2px `--bd-brand`, except text fields (a click into a field counts as `:focus-visible`; the caret shows focus)                                                                 | `base.css`, "focus"                |

## Where each pattern lives

| Pattern                                               | Rule       | Demo code                                                                                |
| ----------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------- |
| Spacing hierarchy (cards, footer, Cozy Club)          | 3          | `ProductCard.astro`, `Footer.astro`, Home "Shop by products"                             |
| Header that hides on scroll, bars that stick under it | 24, 25     | `Header.astro`, `global.css` (`nav-hidden`, `--nav-h`), the collection's filter bar      |
| Sheets: menu, search, filters                         | 26         | `Header.astro` (`#menu`), `SearchSheet.astro`, `collections/blankets.astro` (`#filters`) |
| Search field                                          | 27         | `SearchField.astro`                                                                      |
| Sliders and the pager                                 | 13, 16, 17 | `src/scripts/slider.ts`, `SliderNav.astro`, `snap-row` and `bleed` in `global.css`       |
| Product gallery thumbnails                            | 18         | `products/hills-valleys-throw.astro`                                                     |
| Sections that open (accordions, steps, FAQ, menu)     | 23         | `Accordion.astro`, `HowItWorks.astro`                                                    |
| No sideways scroll, doodle threads                    | 5          | `global.css`, `Thread.astro`                                                             |

The details, and the things decided against, are in `docs/patterns.md`.

## Working in this repo

```sh
pnpm install
pnpm dev                 # http://localhost:4321
pnpm build               # static site in dist/
pnpm fmt && pnpm lint    # oxfmt (sorts Tailwind classes), oxlint
```

Code rules for this repo (class names, file layout, style) are in `AGENTS.md`.
