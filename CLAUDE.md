# EchoByJMG Shopify theme: notes for every session

This repository is the **EchoByJMG Shopify theme** (Liquid). It is the live store's theme: Shopify syncs it from GitHub.

## Standard to follow: the EchoByJMG design system (mobile)

The design system hand-off lives in `docs/echo-demo/` (read-only reference, Shopify ignores that folder). The user decided: **follow the guideline and use it as the standard** for mobile (everything below 1280px). Where the guideline and an older Figma or an earlier choice disagree on mobile, the guideline wins; say so when it happens.

Read before building a part:
1. `docs/echo-demo/handoff/AGENTS.md`: the rules for this codebase (colours, type roles, grid, spacing, shape, the 27 Mobile and UX rules).
2. `docs/echo-demo/design-system/DESIGN.md`: the Components table (use the mobile values) and the Mobile and UX rules; `base.css` has the tokens.
3. `docs/echo-demo/docs/patterns.md`: how each rule is built, with Liquid notes. `docs/echo-demo/docs/checking.md`: how to check a page.
4. `docs/echo-demo/src/pages/*.astro` and `src/components/`: the markup of the four demo pages (Home, About, Collection, Product), at 375px first.

Key points:
- **Mobile only** (below 1280px). Desktop (1280px and up) stays as it is: don't redesign it, don't break it.
- Two breakpoints only: `48rem` (tablet) and `80rem` (desktop). Colours, type sizes and spacing only from the system's tokens (`--txt-*`, `--bg-*`, `--bd-*`, `--space-*`, `.text-<role>`, `.site-container`, `.site-grid`), no loose hex or px sizes.
- The design system files are read-only: if a page needs a change to a token or rule, tell the user.
- The old theme's `--wine`, `--olive`, `--gold` names mislead (all plum). Map colours from the system's table.
- The live mobile site is not a reference. Never copy a mobile layout from it.

The system's tokens are loaded by `assets/echo-ds.css` (copy of `docs/echo-demo/design-system/base.css`, mobile scoped where it would change desktop).

## Branches and the live store

- The saved version is `20261110-storeopt2-dec02-leave` (keep it intact).
- Work happens on `20261110-storeopt2-dec02-leave-mobile`. To review on the live store, also push the same commit to `20261110-storeopt2`, which the live theme "echo-by-jmg/20261110-storeopt2" syncs from.
- Always `git pull` first: the Shopify editor commits to `20261110-storeopt2` ("Update from Shopify…").
- After pushing, check on Shopify (GraphQL `theme.files` size and updatedAt) that each changed file arrived. Push sections and assets before templates, and wait about a minute between them. Shopify sometimes skips a quick second push of the same file.
- To go back to the saved version: undo the newer commits on `20261110-storeopt2` (revert, no history rewrite).
- Do not change store data (menus, pages, products, payments) without the user's OK.

## Working notes

- Test with the mocks and theme-check in the session scratchpad if present; `python3 scripts/translations.py check` for locale keys.
- Section names in schemas are limited to 25 characters. `url` settings reject `echo:` shortcuts (use `text`). Rich text settings reject `echo:` links.

## Design system rollout: status (3 Dec 2026)

Everything lives in `assets/echo-ds.css` and `assets/echo-ds.js` (below 1280px only, loaded after `echo-tone.css`), plus small markup changes in `sections/echo-header.liquid`, `echo-main-collection.liquid`, `echo-gift-list.liquid`.

Done: tokens, type roles, grid and spacing steps; page margin (rule 1); header (64px, sticky, hides on scroll, 44px targets) and the full-page menu; announcement bar; buttons and text links; breadcrumb; fields at 16px; product cards and grids (2 a row, 4 from tablet, 12/4/40 spacing); footer grouped by space; Collection and Gifts (search field, one-line tabs, sticky Filters bar, filters bottom sheet); product page (one column, 68px thumbnails row, swipe, accordions h4/70px with only the first open, type roles); category tiles, How It Works, marquee.

Not done yet (next): slider pager under every swipe row (rule 16: arrow, "1/4", arrow; the old arrows still sit above the rows in the stories clips and the "Latest designs" row); search sheet restyle (rule 27: icon moves right when typed, 58px field); Home hero stacking (words under the photo, rule 6); Stats band, Review cards, Gifts panel, Quote and factory panels, Cozy Club band, Story cards; About page parts (journals row, batches); tracker table; Yarn Passport and Care pages; checking all pages at 320, 375, 390, 768, 1024 and 200% zoom (docs/echo-demo/docs/checking.md). Desktop (1280px and up) must stay as it is.
