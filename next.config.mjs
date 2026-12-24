import { REDIRECTS } from './redirects.mjs';

// www.ab-sol.com serves the same site, so send it to the one address used in canonicals and the sitemap.
// The Search Console verification file is left out so a www property stays verified.
const WWW_TO_MAIN = {
  source: '/:path((?!google[a-z0-9]+\\.html$).*)',
  has: [{ type: 'host', value: 'www\\.ab-sol\\.com' }],
  destination: 'https://ab-sol.com/:path',
  permanent: true,
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    caseSensitiveRoutes: true,
    globalNotFound: true, // src/app/global-not-found.jsx: the site has two root layouts (en, ar)
  },
  async redirects() {
    // All 301s for the Dec 2026 redesign live in redirects.mjs (one hop, no chains).
    // Domain-level ab-sol.net -> ab-sol.com redirects are in ab-sol-net-redirects.csv.
    return [WWW_TO_MAIN, ...REDIRECTS];
  },
};

export default nextConfig;
