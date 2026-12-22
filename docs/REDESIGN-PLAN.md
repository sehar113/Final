# Absolute Solutions — Website Structure (FINAL, Dec 2026)

Source: final navigation & page structure document supplied by the client (7 Dec 2026). Everything not in this structure has been removed and 301-redirected.

## Update, 8 Dec 2026: simplified structure

| Menu | Pages |
|---|---|
| Home | `/` |
| Cybersecurity Services | `/vapt` (complete VAPT page), `/soc-management` (complete SOC Management page) |
| Product | `/products/raptor-eye` (links to https://www.raptoreye.net/) |
| Industries | https://www.raptoreye.net/industry-… (external, unchanged) |
| About Us | `/about#history`, `/about#mission`, `/about#vision`, `/compliance-certificates` |
| Footer legal | `/privacy-policy`, `/terms-and-conditions`, `/disclaimer` |

The 8 assessment sub-pages, 7 SOC sub-pages, 6 cybersecurity services and 6 solutions pages were merged into
`/vapt` and `/soc-management` (301 redirects in `redirects.mjs`). WhatsApp floating button on every page.

## Navbar

Home · Security Assessment & Testing ▾ · SOC Services ▾ · Cybersecurity Services ▾ · Cybersecurity Solutions ▾ · Industries ▾ · Products ▾ · About Us ▾ · **[Request a Consultation]**

## Pages

| Section | URL | Pages |
|---|---|---|
| Security Assessment & Testing (VAPT) | `/security-assessment-testing` | Overview + Vulnerability Assessment, Penetration Testing, Web Application Security Testing, Network Security Testing, Cloud Security Assessment, Microsoft 365 Security Assessment, Mobile Application Security Testing*, API Security Testing* |
| SOC Services | `/soc-services` | SOC Overview + Managed SOC, 24/7 Security Monitoring, SIEM, XDR, Threat Detection & Response, Cyber Threat Intelligence, Security Incident Management |
| Cybersecurity Services | `/cybersecurity-services` | Managed Security Services, Cloud Security Services, GRC, DFIR, IAM, Security Awareness & Training |
| Cybersecurity Solutions | `/cybersecurity-solutions` | Enterprise Security, Application & API Security, Data Protection & Privacy, Cloud & Infrastructure Security, Cyber Resilience, IoT & OT Security |
| Industries | https://www.raptoreye.net/industry-… (external) | Banking & Financial Services, Healthcare & Life Sciences, Government & Public Sector, Energy & Utilities, Telecommunications, Manufacturing & Industrial, Technology & SaaS |
| Products | https://www.raptoreye.net/ (external) | Raptor Eye Cybersecurity Platform |
| About Us | `/about`, `/compliance-certificates` | Company Overview, Certifications & Accreditations (team section removed) |
| CTA | `/contact#quote` | Request a Consultation |

\* "Subject to confirmation" in the plan — built and live; to hide them, remove them from `ASSESSMENT.items` in `src/data/services.js` and `ASSESSMENT_PAGES` in `src/data/assessment.js`.

## Page layouts

- **Security Assessment & Testing hub** (plan section 3): Hero + CTA "Request a Security Assessment" · Assessment & Testing Scope (8) · Testing Methodologies (Black / Grey / White Box) · 7-step Security Assessment Process · Compliance & Regulatory Frameworks (NCA ECC, SAMA CSF, SBP, SECP, ISO/IEC 27001, PCI DSS) · Vulnerability Identification & Risk Assessment · Risk Prioritisation · Detailed Security Reporting (8 report items) · Remediation & Retesting · FAQ · form
- **Individual assessment pages** (plan section 4): Hero · Overview · Why it matters · Assessment Scope · Testing Methodology · focus areas (e.g. OWASP-based, Authentication & Authorization, Business Logic) · Vulnerability Identification · Exploitation & Validation · Risk Classification · Reporting & Recommendations · Remediation Support · Retesting & Validation · FAQs · Request an Assessment

## Removed (301-redirected, see `redirects.mjs`)

AI pages, Software Development pages, Guides (EN + AR), interim `/cybersecurity/*` and `/solutions/*` pages, country pages, old business-application / banking / healthcare / infrastructure / enterprise pages and old Arabic service pages.

## Still to do

- Run `npm run cleanup:old` once (deletes the retired files), then `npm run build`
- Arabic versions of the section pages (Arabic homepage and menu currently link to the English pages)
