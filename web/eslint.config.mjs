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
    // Legacy static files copied in by scripts/sync-static.mjs
    "public/**",
    // Vendor + generated Oblo template files
    "oblo/**",
    "home/skull/three.min.js",
  ]),
]);

export default eslintConfig;
