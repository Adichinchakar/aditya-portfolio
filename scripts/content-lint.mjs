// Content lint: blocks prose that CLAUDE.md bans and job-search signals the employer could read.
// Runs before every build (npm "prebuild"). Usage: node scripts/content-lint.mjs
import fs from "node:fs";
import path from "node:path";

const RULES = [
  // JSX writes the apostrophe as &apos; — match that spelling too, or the rule misses most source.
  [/\bnot just\b|\b(doesn|isn|wasn|aren)(['’]|&apos;)t just\b/i, "'not just X' construction"],
  [/\b(truly|deeply|rigorously|fundamentally|materially|meaningfully)\b/i, "hollow adverb"],
  [/step-change|actually ship/i, "banned phrase"],
  [/open to (opportunities|new roles|roles|work)|immediate availability|available for (hire|work|roles)|looking for (a role|my next)|InStock/i, "job-search signal"],
];

const files = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.posix.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(tsx?|mdx?)$/.test(e.name)) files.push(p);
  }
};
walk("src");

let hits = 0;
for (const f of files) {
  fs.readFileSync(f, "utf8").split(/\r?\n/).forEach((line, i) => {
    for (const [re, why] of RULES) {
      const m = line.match(re);
      if (m) { hits++; console.log(`${f}:${i + 1}  ${why}: "${m[0]}"`); }
    }
  });
}
if (hits) { console.error(`\ncontent-lint: ${hits} problem(s)`); process.exit(1); }
console.log(`content-lint: ${files.length} files clean`);
