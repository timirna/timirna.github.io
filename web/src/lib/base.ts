/**
 * Prefix for files that ship with the Tank-style upgrade (showreel, stills).
 * Empty on the live site; "/new" while the preview is served from timirna.github.io/new/.
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE}${path}`;
