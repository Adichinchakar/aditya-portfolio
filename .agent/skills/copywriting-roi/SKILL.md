name: copywriting-roi
description: RETIRED — do not apply. Replaced by evidence rules in CLAUDE.md.
instruction: |
  RETIRED (Nov 2026). Do not apply the rules this file used to contain.

  It instructed "Metric-First: always prioritize the numbers from the resume" and
  hardcoded figures such as "42% faster dev cycles [cite: 28]" — where the citation
  was a resume line number, not a source. Following it produced metrics attributed to
  two different employers, four incompatible derivations of one percentage, and
  statistic-shaped sentences with the statistic scrubbed out ("materially faster",
  "step-change in adoption").

  Replacement rule, non-negotiable:
    Every number on the site must carry a named source OR a stated method, or it does
    not ship. One metric, one owner, one value, one method. If a figure cannot be
    sourced, delete it — do not soften it into vague-outcome language.

  Good examples already in this repo, copy these:
    - src/components/case-studies/infosys/content.tsx:106 — volunteers its own small n
    - src/components/case-studies/infosys/content.tsx:22  — refuses to invent a number
    - src/components/case-studies/simplifai/bento-impact.tsx:45 — "their number, not mine"

  The "No Fluff" rule from the old file still stands: never "passionate",
  "enthusiastic", "cutting-edge". Add to it: no "not just X — Y" constructions
  (the site had 22), no hollow adverbs (truly, deeply, rigorously, fundamentally).
