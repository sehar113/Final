# Absolute Solutions — SEO, LLMO, GEO & AEO content plan

Domain: **https://ab-sol.com** (canonical for every page). Scope: 29 pages — Home, About, 3 hand-built product pages and 24 solution pages.

## 1. Goals per page (the checklist every page must pass)

| Item | Target | Where it lives |
|---|---|---|
| Focus keyword | 1 per page, no two pages share one (avoids cannibalisation) | `src/data/seo.js` |
| Meta title | ≤ 55 characters, focus keyword near the start, brand at the end | `src/data/seo.js` |
| Meta description | ≤ 155 characters, contains the exact focus keyword and a benefit | `src/data/seo.js` |
| Slug | short, lowercase, keyword-led; old live URLs kept or 301-redirected | `src/app/*`, `next.config.mjs` |
| Canonical | absolute `https://ab-sol.com/<slug>` on every page | route `metadata` / `generateMetadata` |
| On-page content | ≥ 1800 words of original copy ("Guide" section) | `src/data/articles/*` |
| Internal links in body copy | ≥ 10 contextual links to other pages | inside the article copy |
| Links on the page in total | 100+ (navigation, body, related, solutions directory, footer) | layout + article |
| External links | 3–6 to authoritative sources (SAMA, ZATCA, NCA, HL7, ISO, OWASP…) | inside the article copy |
| FAQs | 12 organic questions per page + `FAQPage` schema | solution data / page components |
| Schema | Organization + WebSite (site-wide), Service/Product/SoftwareApplication, BreadcrumbList, FAQPage | layout + route |
| Sitemap / robots | `/sitemap.xml` lists all 29 URLs; `/robots.txt` points to it | `src/app/sitemap.js`, `src/app/robots.js` |
| LLM discovery | `/llms.txt` summarising the company and every page | `src/app/llms.txt/route.js` |

## 2. How each 1800-word guide is written (SEO + AEO + GEO + LLMO)

1. **Answer first (AEO).** The first paragraph defines the topic in 40–60 words ("X is …"), so it can be lifted as a featured snippet or AI answer.
2. **Question-style H2s.** "What is…", "How does … work", "Who needs…", "How to choose…", "Cost and timeline", "Why Absolute Solutions" — matching how people ask Google and AI assistants.
3. **Entities and facts (GEO / LLMO).** Name the standards, regulators, technologies and places precisely (SAMA, ZATCA, NCA ECC, HL7 FHIR, Riyadh, Vision 2030) and state concrete facts from the product (numbers, modules, SLAs). Generative engines quote specific, verifiable statements.
4. **Key takeaways box.** 4–5 one-line facts at the top of the guide — easy for LLMs to summarise.
5. **Contextual links.** 10+ internal links with descriptive anchor text, and 3–6 external links to the official source of each standard or regulation.
6. **Organic FAQs.** 12 questions people really search (cost, timelines, Arabic support, integration, compliance, on-premise vs cloud) with direct 2–4 sentence answers, mirrored in `FAQPage` schema.
7. **Trust signals (E-E-A-T).** Founded 2003, ISO 27001:2022 and ISO 9001:2015, offices in Riyadh, USA, Australia and Pakistan, named deployments only where the company already publishes them.
8. **No invented claims.** Figures come from the company's own published pages; anything that needs confirmation is flagged in the code.

## 3. Technical work

- Lenis smooth scrolling (respects "reduce motion"; anchor links scroll smoothly).
- Cookie consent banner in the new design, wired to Google Consent Mode v2 (analytics stays off until the visitor accepts) — supports Saudi PDPL expectations.
- Navigation restyled to match the reference (compact rounded bar, rounded buttons).
- Permanent (301) redirects from old live URLs: `/IPO`, `/Smartonco`, `/Time-Attendance`, `/about-us`, `/compliance-certificates`, `/dms`, `/inventory-management-system`, …
- Domain move: when ab-sol.com goes live, redirect **every** `ab-sol.net/<path>` to `ab-sol.com/<path>` (301) at the hosting/DNS level, then submit the new sitemap in Google Search Console and use its "Change of address" tool.
- Animated SVG visuals for sections that had none (solution hero visuals by category, animated process connectors, benefit icons).

## 4. Delivery order

1. Plan + keyword/meta map (this file) ✔
2. Technical SEO + Lenis + cookie banner + nav + redirects + sitemap/robots/llms.txt
3. Visuals
4. Content in batches: Banking (8) → Business apps (6) → Health (3) → Infra (3) → Other (4) → Home, About, DMS, Inventory, Time & Attendance
5. Automated checks: word count ≥ 1800, ≥ 10 internal links, external links, 12 FAQs, title ≤ 55, description ≤ 155, total links ≥ 100 — then copy to the project.

## 5. Page map — focus keywords and meta

| # | URL (slug) | Focus keyword | Meta title (chars) | Meta description (chars) |
|---|---|---|---|---|
| 1 | `/` | IT company in Riyadh | IT Company in Riyadh: Software, AI & Cyber | AbSol (50) | Absolute Solutions, an IT company in Riyadh since 2003: custom software, AI agents, cloud and NCA-aligned cybersecurity for banks, health and government. (153) |
| 2 | `/about` | software company in Saudi Arabia | About Us: Software Company in Saudi Arabia | AbSol (50) | Absolute Solutions is a software company in Saudi Arabia since 2003, ISO 27001 and ISO 9001 certified, serving banks, healthcare and government in KSA. (151) |
| 3 | `/document-management-system` | document management system Saudi Arabia | Document Management System in Saudi Arabia | AbSol (50) | Our document management system Saudi Arabia teams trust: Arabic & English OCR, approval workflows, version control and NCA ECC-ready security. (142) |
| 4 | `/best-inventory` | inventory management system Saudi Arabia | Inventory Management System in Saudi Arabia | AbSol (51) | An inventory management system Saudi Arabia businesses rely on: multi-warehouse stock, barcode & RFID, batch and expiry tracking and ERP integration. (149) |
| 5 | `/time-attendance` | time and attendance system Saudi Arabia | Time & Attendance System in Saudi Arabia | AbSol (48) | A time and attendance system Saudi Arabia employers trust: face, fingerprint and GPS clock-in, shifts, overtime, Ramadan hours and payroll reports. (147) |
| 6 | `/procurement-automation` | procurement automation software | Procurement Automation Software | Absolute Solutions (52) | Procurement automation software for Saudi organisations: auto purchase orders, vendor portal, 3-way invoice matching, spend analytics and SAP integration. (154) |
| 7 | `/ai-development-outsourcing` | AI development outsourcing | AI Development Outsourcing | Absolute Solutions (47) | AI development outsourcing and staff augmentation: ML, NLP and LLM, computer vision and MLOps engineers, deployed in two weeks. AI PoC in 4–6 weeks. (148) |
| 8 | `/maximo-outsourcing` | IBM Maximo managed services | IBM Maximo Managed Services | Absolute Solutions (48) | IBM Maximo managed services: implementation, 24/7 AMS with 1-hour P1 response, MAS 8 migration on OpenShift, SAP and Oracle integration, and training. (150) |
| 9 | `/healthcare-services-outsourcing` | healthcare outsourcing services | Healthcare Outsourcing Services | Absolute Solutions (52) | Healthcare outsourcing services: HIS and EMR IT staffing, ICD-10 coding with a 98%+ accuracy SLA, medical billing, BPO and JCI accreditation help. (146) |
| 10 | `/quality-assurance-testing-services` | software testing services | Software Testing & QA Services | Absolute Solutions (51) | Software testing services: functional, automation, performance, security and WCAG accessibility testing by dedicated QA teams aligned to your sprints. (150) |
| 11 | `/ibm-solutions` | IBM Message Broker outsourcing | IBM MQ & Message Broker Experts | Absolute Solutions (52) | IBM Message Broker outsourcing: IBM MQ support, E-SQL coding, message flow development and 24/7 on-call production support for banks and telecoms. (146) |
| 12 | `/anti-money` | AML software Saudi Arabia | AML Software in Saudi Arabia | Absolute Solutions (49) | AML software Saudi Arabia banks can rely on: real-time transaction monitoring, KYC and EDD, sanctions and PEP screening, SAR reports. SAMA-aligned. (147) |
| 13 | `/auction-bidding` | online auction software | Online Auction & Bidding Software | Absolute Solutions (54) | Online auction software with real-time and proxy bidding, English, Dutch and sealed-bid auctions, KYC-verified bidders, escrow payments and analytics. (150) |
| 14 | `/billing` | ZATCA e-invoicing software | ZATCA Billing & VAT Software | Absolute Solutions (49) | ZATCA e-invoicing software for banks: T24 billing bridge, VAT deduction rules, QR-coded invoices sent to ZATCA, multi-level reconciliation and tax reports. (155) |
| 15 | `/cash-in-transit` | cash in transit tracking system | Cash-in-Transit Tracking System | Absolute Solutions (52) | Cash in transit tracking system for banks: live GPS every 30 seconds, biometric driver checks, geofencing, panic button, tamper alerts, AES-256 encryption. (155) |
| 16 | `/federal-reporting` | SAMA regulatory reporting | SAMA Regulatory Reporting Tool | Absolute Solutions (51) | Automate SAMA regulatory reporting: import Oracle GL or SAP data, map jurisdictions and generate SFF TAB 3 and TAB 4 files with validation and audit trail. (155) |
| 17 | `/ipo` | IPO management system | IPO Management System for Banks | Absolute Solutions (52) | IPO management system for banks: SMART-IMPORT from T24 and FMS files, one-click response files, rejection tracking, reconciliation and simulation mode. (151) |
| 18 | `/mci-link` | Ministry of Commerce integration | Ministry of Commerce Integration | Absolute Solutions (53) | MCI Link automates Ministry of Commerce integration in Saudi Arabia: CR verification and renewals, license tracking, entity data and compliance reporting. (154) |
| 19 | `/customer-account-master-data` | customer master data management for banks | Bank Customer Master Data (CAMD) | Absolute Solutions (53) | Customer master data management for banks: corporate KYC records, signatories, board and shareholders, CR and ID expiry alerts and a full audit trail. (150) |
| 20 | `/smartonco` | oncology management software | SmartOnco Oncology Software | Absolute Solutions (48) | SmartOnco oncology management software: FHIR records, NCCN/ESMO protocols, chemotherapy safety, MDT, genomics, clinical trials and pharma sales analytics. (154) |
| 21 | `/medical-registry` | disease registry software | Disease Registry Software | Absolute Solutions (46) | Disease registry software for health authorities and hospitals: registry portal, iOS and Android survey app, pivot analytics and community engagement. (150) |
| 22 | `/medical-healthcare-industries-solutions` | hospital information system Saudi Arabia | Hospital Information System in KSA | Absolute Solutions (55) | A hospital information system Saudi Arabia providers can grow with: HIS, EMR, LIS, RIS/PACS, insurance and TPA, built on HL7 FHIR, DICOM and ICD-10. (148) |
| 23 | `/servers` | enterprise servers Saudi Arabia | Enterprise Servers in Saudi Arabia | Absolute Solutions (55) | Enterprise servers Saudi Arabia teams trust, from HPE, Dell, IBM and Lenovo: rack, tower, blade and GPU servers with sizing, setup and on-site support. (151) |
| 24 | `/storages` | NAS storage Saudi Arabia | Enterprise NAS Storage in KSA | Absolute Solutions (50) | NAS storage Saudi Arabia businesses can scale: Lenovo EMC PX12-450R with up to 48 TB, RAID 0/1/5/6/10, iSCSI, snapshots and Amazon S3 cloud backup. (147) |
| 25 | `/network` | network infrastructure services Saudi Arabia | Network Infrastructure in KSA | Absolute Solutions (50) | Network infrastructure services Saudi Arabia firms rely on: design, firewalls, structured cabling, Wi-Fi 6, hybrid cloud and 24/7 monitoring. (141) |
| 26 | `/case-management-system` | case management software | Case Management Software | Absolute Solutions (45) | Case management software for legal, HR, complaints and compliance teams: case tracking, documents, calendar, billing, eDiscovery and a client portal. (149) |
| 27 | `/legal-case-management-system` | legal case management software | Legal Case Management Software | Absolute Solutions (51) | Cloud legal case management software for law firms: matters, client and staff portals, documents, time billing, trust accounts, Outlook sync and reports. (153) |
| 28 | `/raptor-eye` | cybersecurity platform Saudi Arabia | Raptor Eye Cybersecurity Platform | Absolute Solutions (54) | Raptor Eye, the cybersecurity platform Saudi Arabia organisations trust: SIEM, SOAR, threat intel, XDR, IAM, PAM and NAC. NCA ECC approved, ISO 27001. (150) |
| 29 | `/visage-erp` | ERP software Saudi Arabia | Visage ERP Software in KSA | Absolute Solutions (47) | Visage is ERP software Saudi Arabia organisations use to run finance, procurement, inventory, HR and reporting on one platform, with workflow automation. (153) |

## 6. After launch

- Submit `https://ab-sol.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Check Core Web Vitals; convert the large JPG/PNG photos to WebP (several are 2–6 MB).
- Add new pages for the Cyber Security (7) and IT Services (5) menus with the same template.
- Refresh each guide every 6–12 months (regulations such as ZATCA phases and NCA controls change).
