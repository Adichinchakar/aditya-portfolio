name: motion-physics
description: RETIRED — do not apply. Superseded by the portfolio design direction.
instruction: |
  RETIRED (Nov 2026). Do not apply the rules this file used to contain.

  It mandated spring physics on every `motion.div`, `whileHover={{ scale: 1.02 }}` on
  all hover states, and staggered entrances for every list. That produced
  `transition-all` x121, `hover:scale` x25, and 42 looping `animate-pulse`/`animate-ping`
  on elements that are not live.

  Current rules: motion must explain a state change, not decorate.
    - Name the properties you transition (`transition-colors`, `transition-[transform,opacity]`).
      Never `transition-all`.
    - Never animate width, height, top, left, margin, or large blurs.
    - No looping animation on anything that is not genuinely live.
    - At most one entrance per page load: a short fade and rise on the main content.
    - One easing curve, a few durations.
    - Respect `prefers-reduced-motion` (already handled in globals.css).
