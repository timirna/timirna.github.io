import type { NextConfig } from "next";

// Static export for GitHub Pages (timirna.github.io is a user site, so no basePath).
// NEXT_PUBLIC_BASE_PATH is only set for the /new preview build.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
