import { REDIRECTS } from './redirects.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    caseSensitiveRoutes: true,
  },
  async redirects() {
    // All 301s for the Dec 2026 redesign live in redirects.mjs (one hop, no chains).
    // Domain-level ab-sol.net -> ab-sol.com redirects are in ab-sol-net-redirects.csv.
    return REDIRECTS;
  },
};

export default nextConfig;
