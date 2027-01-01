import type { NextConfig } from "next";
import { getPagesUrl } from "./scripts/pages-url.mjs";

const { basePath, siteUrl } = getPagesUrl();

const nextConfig: NextConfig = {
  // Static HTML in /out. No server is needed at runtime.
  output: "export",
  // /about/index.html instead of /about.html, so deep links and refreshes work on GitHub Pages.
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  // Inlined at build time and read by src/lib/site.ts.
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
};

export default nextConfig;
