name: tech-stack
description: Enforces the project's actual React 19 / Next.js 16 / Framer Motion patterns.
instruction: |
  Current stack (verify against package.json before relying on this):
  Next.js 16.2.6 (App Router), React 19.2.6, Tailwind CSS v4, Framer Motion 12,
  TypeScript 5, Supabase, Playwright + axe-core.

  1. **React:** Server Components by default. `'use client'` only on interactive leaves.
  2. **Motion:** import from `@/lib/motion` (the project's wrapper), not directly from
     `framer-motion`. `AnimatePresence` for exit animations.
  3. **Icons:** `lucide-react` only, one size and one stroke width per surface.
  4. **Tailwind:** use the `cn()` utility (clsx + tailwind-merge) for dynamic classes.
     Never build a class name by interpolation — Tailwind cannot see `bg-${c}-100` and
     will purge it. Use a static lookup object.
  5. **Images:** `next/image` only. No raw `<img>`.
  6. **Fonts:** `next/font` only, to avoid CLS. Keep the family count low.
  7. **Clean code:** no inline styles, no `console.log`, strictly typed exports.
  8. **Windows note:** run the dev server as
     `node node_modules/next/dist/bin/next dev` — `npm.cmd` fails in this environment.
