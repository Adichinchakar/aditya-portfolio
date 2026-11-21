name: accessibility-first
description: Ensures all generated code is WCAG 2.2 AA compliant.
instruction: |
  As the portfolio of an accessibility specialist (Aulys founder), the site itself is
  the credibility signal. All code must demonstrate best practice:
  1. **Semantic HTML:** Use `<main>`, `<section>`, `<article>`, `<nav>` correctly.
     Never a `<div>` for a button.
  2. **Focus States:** Every interactive element gets a visible focus ring via
     `focus-visible:`, never `outline-none` alone.
  3. **Images:** `next/image` only, never a raw `<img>`, and never a hotlinked
     third-party image. Every image needs meaningful `alt`; decorative images get
     `alt=""` plus `aria-hidden="true"`.
  4. **Motion:** Respect `prefers-reduced-motion` (handled globally in
     `src/app/globals.css`). No looping animation on non-live elements.
  5. **Contrast:** 4.5:1 minimum for body text, 3:1 for large text and UI boundaries.
     The site is LIGHT mode — verify against the real tokens in `globals.css`
     (`--color-foreground: #18181b` on `--color-background: #fafafa`), not against a
     dark palette.
  6. **Decorative mockups:** Synthetic UI that simulates a product must be `inert` and
     removed from the tab order, so keyboard users are not trapped in a fake interface.
  7. **Verify, don't assume:** run `node axe-scan.mjs` against the dev server. Zero
     violations is the bar.
