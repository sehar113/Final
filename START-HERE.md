# Absolute Solutions website: final version

## Open it

Use a **new, empty folder**. Do not copy these files over an older version.

Unzip `absolute-solutions-website.zip`. It is the complete website and replaces every earlier zip.

Then:

1. In VS Code choose File > Open Folder and pick `absolute-solutions-website` (the folder that contains `package.json`).
2. In the terminal run `npm install`, then `npm run dev` (Node.js 20.9 or newer).
3. Open the address shown in the terminal, normally http://localhost:3000
4. Optional: in a second terminal run `npm run check`. It opens every page, follows every internal link and reports anything missing.

If you see a "coming soon" page, the browser is showing an older copy. Stop every other `npm run dev` window and start this one again.

## Before you deploy: contact form email

The form needs your mail server. Add these at your host (Vercel: Settings > Environment Variables), then redeploy. For local tests, copy `.env.example` to `.env.local`.

| Name | Value |
|---|---|
| `SMTP_HOST` | Mail server address from your email provider |
| `SMTP_PORT` | `465` (SSL) or `587` (STARTTLS) |
| `SMTP_USER` | Mailbox that sends the enquiries |
| `SMTP_PASS` | Password or app password of that mailbox |
| `CONTACT_FROM` | Optional. Sender address, default is `SMTP_USER` |
| `CONTACT_TO` | Optional. One inbox for all enquiries. Without it, each region uses its own sales address |

After deploying, send one test enquiry from the Contact page and check that it arrives.

## Google and social links

| What | Where in the code |
|---|---|
| Search Console verification file | `public/googlee26150a1448acfed.html`. Keep the name and content unchanged |
| Tag Manager ID (`GTM-T5NRXK4X`) | `GTM_ID` in `src/data/site.js`. The code is in `src/components/ui/GoogleTagManager.jsx` and loads on every page, English and Arabic |
| Social links in the footer | `SOCIAL_LINKS` in `src/data/site.js` |

After deploying:

1. Open https://ab-sol.com/googlee26150a1448acfed.html and check that it shows one line of text, then press Verify in Search Console.
2. In Tag Manager, check that the container has a Google Analytics tag with your `G-` measurement ID and that it is published. Without it, Analytics records nothing.
3. Analytics cookies stay off until a visitor presses Accept on the cookie banner.

## New pages

### Services

| Page | Address | Text |
|---|---|---|
| Services overview | http://localhost:3000/services | `src/data/service-pages/index.js` |
| Raptor Eye | http://localhost:3000/services/raptor-eye | `src/data/raptor-eye.js` |
| Frontier AI Readiness and Resilience Service | http://localhost:3000/services/frontier-ai-readiness-resilience | `src/data/service-pages/frontier-ai-readiness-resilience.js` |
| Shadow AI Visibility Service | http://localhost:3000/services/shadow-ai-visibility | `src/data/service-pages/shadow-ai-visibility.js` |
| AI Security Services | http://localhost:3000/services/ai-security-services | `src/data/service-pages/ai-security-services.js` |
| AI Vulnerability Remediation Program | http://localhost:3000/services/ai-vulnerability-remediation | `src/data/service-pages/ai-vulnerability-remediation.js` |
| Incident Response | http://localhost:3000/services/incident-response | `src/data/service-pages/incident-response.js` |
| Cybersecurity Consulting | http://localhost:3000/services/cybersecurity-consulting | `src/data/service-pages/cybersecurity-consulting.js` |
| Platform Services | http://localhost:3000/services/platform-services | `src/data/service-pages/platform-services.js` |
| Insider Risk Services | http://localhost:3000/services/insider-risk | `src/data/service-pages/insider-risk.js` |
| Services Retainer | http://localhost:3000/services/retainer | `src/data/service-pages/retainer.js` |

### Solutions

| Page | Address | Text |
|---|---|---|
| Solutions overview | http://localhost:3000/solutions | `src/data/solution-pages/index.js` |
| AI Detection & Response | http://localhost:3000/solutions/ai-detection-response | `src/data/solution-pages/ai-detection-response.js` |
| Agent Security | http://localhost:3000/solutions/agent-security | `src/data/solution-pages/agent-security.js` |
| Supply Chain Security | http://localhost:3000/solutions/supply-chain-security | `src/data/solution-pages/supply-chain-security.js` |
| Automated AI Security Testing | http://localhost:3000/solutions/automated-ai-security-testing | `src/data/solution-pages/automated-ai-security-testing.js` |
| Agentic SOC Transformation | http://localhost:3000/solutions/agentic-soc-transformation | `src/data/solution-pages/agentic-soc-transformation.js` |
| Frontier AI Readiness & Resilience | http://localhost:3000/solutions/frontier-ai-readiness-resilience | `src/data/solution-pages/frontier-ai-readiness-resilience.js` |
| Agentic Adversary Emulation | http://localhost:3000/solutions/agentic-adversary-emulation | `src/data/solution-pages/agentic-adversary-emulation.js` |
| Cross-Domain Attack Protection | http://localhost:3000/solutions/cross-domain-attack-protection | `src/data/solution-pages/cross-domain-attack-protection.js` |
| Ransomware Protection | http://localhost:3000/solutions/ransomware-protection | `src/data/solution-pages/ransomware-protection.js` |
| Defender Environment Protection | http://localhost:3000/solutions/defender-environment-protection | `src/data/solution-pages/defender-environment-protection.js` |

### Solutions, by industry

| Page | Address | Text |
|---|---|---|
| Small Business | http://localhost:3000/solutions/small-business | `src/data/industry-pages/small-business.js` |
| Federal Government | http://localhost:3000/solutions/federal-government | `src/data/industry-pages/federal-government.js` |
| Department of War | http://localhost:3000/solutions/department-of-war | `src/data/industry-pages/department-of-war.js` |
| State & Local Government | http://localhost:3000/solutions/state-local-government | `src/data/industry-pages/state-local-government.js` |
| Financial Services | http://localhost:3000/solutions/financial-services | `src/data/industry-pages/financial-services.js` |
| Healthcare | http://localhost:3000/solutions/healthcare | `src/data/industry-pages/healthcare.js` |
| Election Security | http://localhost:3000/solutions/election-security | `src/data/industry-pages/election-security.js` |
| Education | http://localhost:3000/solutions/education | `src/data/industry-pages/education.js` |
| Retail | http://localhost:3000/solutions/retail | `src/data/industry-pages/retail.js` |
| Manufacturing | http://localhost:3000/solutions/manufacturing | `src/data/industry-pages/manufacturing.js` |
| Energy & Utilities | http://localhost:3000/solutions/energy-utilities | `src/data/industry-pages/energy-utilities.js` |
| Telecommunications | http://localhost:3000/solutions/telecommunications | `src/data/industry-pages/telecommunications.js` |
| Technology & SaaS | http://localhost:3000/solutions/technology-saas | `src/data/industry-pages/technology-saas.js` |

### Blogs

| Page | Address | Text |
|---|---|---|
| All articles | http://localhost:3000/blogs | `src/data/blog/index.js` |
| Ransomware: what to do in the first 24 hours | http://localhost:3000/blogs/ransomware-first-24-hours | `src/data/blog/ransomware-first-24-hours.js` |
| Frontier AI and cyberattacks: how to prepare | http://localhost:3000/blogs/frontier-ai-cyber-defence | `src/data/blog/frontier-ai-cyber-defence.js` |
| NCA ECC-2:2024: what changed and what to do | http://localhost:3000/blogs/nca-ecc-2-2024-changes | `src/data/blog/nca-ecc-2-2024-changes.js` |
| VAPT in Saudi Arabia: a buyer’s guide | http://localhost:3000/blogs/vapt-guide-saudi-arabia | `src/data/blog/vapt-guide-saudi-arabia.js` |
| In-house, managed or co-managed SOC? | http://localhost:3000/blogs/in-house-vs-managed-soc | `src/data/blog/in-house-vs-managed-soc.js` |
| PDPL breach notification: the 72-hour rule | http://localhost:3000/blogs/pdpl-breach-notification | `src/data/blog/pdpl-breach-notification.js` |
| Shadow AI: write a policy people will follow | http://localhost:3000/blogs/shadow-ai-policy | `src/data/blog/shadow-ai-policy.js` |
| SIEM, SOAR and XDR: which do you need? | http://localhost:3000/blogs/siem-vs-soar-vs-xdr | `src/data/blog/siem-vs-soar-vs-xdr.js` |

### Company

| Page | Address | Text |
|---|---|---|
| Our Mission | http://localhost:3000/our-mission | `src/data/company.js` |
| Our Vision | http://localhost:3000/our-vision | `src/data/company.js` |
| Company History | http://localhost:3000/company-history | `src/data/company.js` |

The Cyber Services, Platform, Raptor Eye, About Us and Compliance pages keep their addresses.

## Where to change things

See `README.md` for menus, layouts, redirects and how to add an article.

Optional: `npm run cleanup:old` deletes pages and files from older versions that the site no longer uses.
