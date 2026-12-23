# Absolute Solutions website

Next.js (App Router) + Tailwind CSS v4. Cybersecurity company website — final structure (Dec 2026).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run check   # with the site running: opens every page and follows every link
```

## Navbar

Home · Cyber Services · Platform · Services · Solutions (including By Industry) · Resources · About Us · **Request a Consultation**

Every menu link has its own page. Raptor Eye, the industries and all other items stay on this site.

Footer legal links: Privacy Policy · Terms & Conditions · Disclaimer. WhatsApp floating button on every page.

## Where things live

| What | File |
|---|---|
| Menu (all dropdowns, CTA, WhatsApp number) | `src/data/services.js` |
| VAPT page `/vapt` (8 testing services listed on it) | `src/data/assessment.js` |
| SOC Management page `/soc-management` (7 SOC services listed on it) | `src/data/soc.js` |
| Raptor Eye product page `/services/raptor-eye` | `src/data/raptor-eye.js` |
| Cyber Services hub and pages `/cybersecurity-services/...` | `src/data/cyber-services.js` |
| Platform overview `/platform` | `src/data/platform/index.js` |
| Platform pages `/platform/<slug>` (16, one file each: text, FAQs, metadata, illustration labels) | `src/data/platform/<slug>.js` |
| Page layout and illustrations (Platform, Services, Solutions) | `src/components/platform/`, `src/components/content/` |
| Services overview `/services` | `src/data/service-pages/index.js` |
| Service pages `/services/<slug>` (9) | `src/data/service-pages/<slug>.js` |
| Solutions overview `/solutions` | `src/data/solution-pages/index.js` |
| Solution pages `/solutions/<slug>` (10) | `src/data/solution-pages/<slug>.js` |
| Industry pages `/solutions/<slug>` (13) | `src/data/industry-pages/<slug>.js` |
| Blog `/blogs` and articles `/blogs/<slug>` (8) | `src/data/blog/` (how to add one: `index.js`) |
| Mission, Vision, Company History | `src/data/company.js` |
| Share images (1200 x 630) | `public/images/og/` |
| "Page not found" (404) page | `src/components/ui/NotFoundPage.jsx`, Arabic: `src/app/(ar)/ar/not-found.jsx` |
| Thank-you pages (after the contact form) | `src/app/(en)/thank-you/`, Arabic: `src/app/(ar)/ar/thank-you/` |
| Terms & Conditions, Disclaimer | `src/data/legal.js` |
| Homepage text | `src/data/homepage.js`, `src/data/home.js` |
| About page text (history, mission, vision, ISO) | `src/data/about.js` |
| Arabic homepage text | `src/data/arabic.js` |
| Contact details, offices, logos | `src/data/site.js` |
| Every indexable page (sitemap, llms.txt, llms-full.txt) | `src/data/pages.js` |
| 301 redirects | `redirects.mjs` |
| Brand colours (#85130A) | `src/app/globals.css` |

## Contact form email

The form sends over SMTP. Copy `.env.example` to `.env.local` and fill it in; on the live site, add the same names at your host. Without them the form tells visitors to use their email app or WhatsApp.

Needs Node.js 20.9 or newer.

## Adding a page

Add an object to the matching data file — its route, menu link, metadata, canonical and schema are generated automatically. Then add it to `src/data/pages.js` for the sitemap and llms files (section pages are picked up automatically).

## SEO / AI search

- Every page has a canonical URL, Open Graph tags and JSON-LD (Organization, Service, BreadcrumbList, FAQPage).
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` and `/llms-full.txt` are generated from `src/data/pages.js`.
- Old URLs redirect (301, one hop) via `redirects.mjs`; ab-sol.net domain redirects are in `ab-sol-net-redirects.csv`.

## One-time cleanup

`npm run cleanup:old` deletes the old pages, components and data the redesign replaced (see `scripts/cleanup-old-site.mjs`).
