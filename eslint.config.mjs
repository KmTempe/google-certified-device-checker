import { defineConfig, globalIgnores } from "eslint/config";
import { fixupConfigRules } from "@eslint/compat";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  // Next's bundled plugins still use context methods removed in ESLint 10.
  ...fixupConfigRules([...nextVitals, ...nextTs]),
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",

    // Vercel build output (generated):
    ".vercel/**",

    // Not part of the Next.js app (kept for reference only):
    "legacy/**",

    // Repo-cleaner artifacts:
    ".bfg/**",
    "..bfg-report/**",
  ]),
]);

export default eslintConfig;
