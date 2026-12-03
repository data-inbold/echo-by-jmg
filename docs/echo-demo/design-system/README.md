# Design system

The EchoByJMG design system: guidelines and tokens, not a framework. Colours, type roles, grid, spacing, every part's sizes and the Mobile and UX rules, written in CSS and HTML terms for any stack (the Shopify Liquid theme, Hydrogen, or this Astro demo).

**Read-only.** These files come from the design system's owner. Never edit them: if a page needs a change to the system (a token, a role, a rule), describe it and send it to the owner.

| File | What it is |
| --- | --- |
| `DESIGN.md` | The whole system in plain CSS names (`--txt-*`, `--bg-*`, `--bd-*`, `.text-<role>`, `.site-container`, `.site-grid`): colours, type roles, grid, spacing, what each part of the site uses, the **Components** table (every part's tokens and sizes, mobile and desktop), the **Mobile and UX rules** (27 patterns every page follows), and the CSS |
| `DESIGN.tailwind.md` | The same system with Tailwind v4 names (`text-fg`, `bg-surface`, `border-line`…) |
| `base.css` | The code in plain CSS: the variables, type roles, grid and spacing. Copy it into a codebase without Tailwind |
| `VERSION` | Which version of the system these files are |

The same code in Tailwind v4 is `src/styles/base.tailwind.css` (`@import "tailwindcss";` then that file). The site's images, icons and SVGs are in `public/assets/`.

**Fonts:** Literata (300–500, italic 300) for headings and Manrope (300–700) for text, both free (OFL). Load them any way your stack does. The CSS uses `var(--font-literata, "Literata")` and `var(--font-manrope, "Manrope")`: load them under those family names, or set the two variables to the names your font loader gives them. This demo loads them from Fontsource through Astro's Fonts API (`astro.config.mjs`).
