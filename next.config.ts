import type { NextConfig } from 'next';

/* GitHub Pages serves this repo from /Elec_site, so the static export needs that prefix.
   `npm run build:pages` writes the export into ./docs (the folder Pages is configured to publish). */
const isPages = process.env.GITHUB_PAGES === '1' || process.env.npm_lifecycle_event === 'build:pages';
const basePath = isPages ? '/Elec_site' : '';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isPages
    ? { output: 'export' as const, basePath, assetPrefix: basePath, trailingSlash: true, images: { unoptimized: true } }
    : {}),
};

export default nextConfig;
