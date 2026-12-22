# Absolute Solutions website

Next.js (App Router) + Tailwind CSS v4. Cybersecurity company website — final structure (Dec 2026).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Navbar

Home · Cybersecurity Services (VAPT, SOC Management) · Product (Raptor Eye) · Industries · About Us · **Request a Consultation**

Footer legal links: Privacy Policy · Terms & Conditions · Disclaimer. WhatsApp floating button on every page.

## Where things live

| What | File |
|---|---|
| Menu (all dropdowns, CTA, WhatsApp number) | `src/data/services.js` |
| VAPT page `/vapt` (8 testing services listed on it) | `src/data/assessment.js` |
| SOC Management page `/soc-management` (7 SOC services listed on it) | `src/data/soc.js` |
| Raptor Eye product page `/products/raptor-eye` | `src/data/products.js` |
| Industries (menu links to raptoreye.net) | `src/data/services.js` |
| Terms & Conditions, Disclaimer | `src/data/legal.js` |
| Homepage text | `src/data/homepage.js`, `src/data/home.js` |
| About page text (history, mission, vision, ISO) | `src/data/about.js` |
| Arabic homepage text | `src/data/arabic.js` |
| Contact details, offices, logos | `src/data/site.js` |
| Every indexable page (sitemap, llms.txt, llms-full.txt) | `src/data/pages.js` |
| 301 redirects | `redirects.mjs` |
| Brand colours (#85130A) | `src/app/globals.css` |

## Adding a page

Add an object to the matching data file — its route, menu link, metadata, canonical and schema are generated automatically. Then add it to `src/data/pages.js` for the sitemap and llms files (section pages are picked up automatically).

## SEO / AI search

- Every page has a canonical URL, Open Graph tags and JSON-LD (Organization, Service, BreadcrumbList, FAQPage).
- `/sitemap.xml`, `/robots.txt`, `/llms.txt` and `/llms-full.txt` are generated from `src/data/pages.js`.
- Old URLs redirect (301, one hop) via `redirects.mjs`; ab-sol.net domain redirects are in `ab-sol-net-redirects.csv`.

## One-time cleanup

`npm run cleanup:old` deletes the old pages, components and data the redesign replaced (see `scripts/cleanup-old-site.mjs`).
