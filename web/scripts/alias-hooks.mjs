// Lets plain Node (with type stripping) import the site's TS data files that use the "@/..." alias.
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
const src = fileURLToPath(new URL("../src/", import.meta.url));
export async function resolve(specifier, context, next) {
  if (specifier.startsWith("@/")) {
    const base = src + specifier.slice(2);
    for (const ext of [".ts", ".tsx", "/index.ts"]) if (existsSync(base + ext)) return next(pathToFileURL(base + ext).href, context);
  }
  return next(specifier, context);
}
