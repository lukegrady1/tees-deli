import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages.
 *
 * GitHub Pages serves a project repo under a sub-path (https://<user>.github.io/<repo>/),
 * so the build needs a matching basePath. The Pages workflow passes it in via
 * PAGES_BASE_PATH (from actions/configure-pages); locally it's empty so `npm run dev`
 * and a plain build serve from root.
 */
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  // Pages has no Next.js image optimizer — serve images as-is.
  images: { unoptimized: true },
  // Export each route as <route>/index.html so Pages resolves clean URLs.
  trailingSlash: true,
};

export default nextConfig;
