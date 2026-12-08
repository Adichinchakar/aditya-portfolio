import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Root-level scratch scripts and AI-tool / report output folders.
    "*.js",
    ".agents/**",
    ".agent/**",
    ".qoder/**",
    ".claude/**",
    "unslop/**",
    "graphify-out/**",
    "legacy_nextjs/**",
    "dist/**",
    "playwright-report/**",
    "test-results/**",
    ".playwright-mcp/**",
    "backup_hero_mockups/**",
    "hero-mockups/**",
    "screens/**",
  ]),
  {
    rules: {
      "react/no-unescaped-entities": "off",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-explicit-any": "warn",
      "react/jsx-no-comment-textnodes": "off"
    }
  }
]);

export default eslintConfig;
