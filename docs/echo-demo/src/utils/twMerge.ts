// tailwind-merge, taught the design system's names. Out of the box it reads every text-* it does not know as one group,
// so "text-h4 text-fg-strong" would lose text-h4. Here the type roles are font sizes and the semantic names are colours.
// Use this twMerge in components that take a `class` prop.
import { extendTailwindMerge } from "tailwind-merge";

const typeRoles = ["h1", "h2", "h3", "h4", "h5", "h6", "xl", "lg", "base", "sm", "xs", "label"];

const colours = [
  "fg-strong",
  "fg",
  "fg-muted",
  "fg-brand",
  "on-brand",
  "fg-white",
  "fg-disabled",
  "fg-secondary",
  "fg-subtle",
  "fg-inactive",
  "surface",
  "surface-raised",
  "surface-muted",
  "surface-dark",
  "surface-media",
  "brand",
  "brand-subtle",
  "brand-strong",
  "line",
  "line-strong",
  "line-brand",
  "line-white",
];

export const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: typeRoles,
      color: colours,
    },
  },
});
