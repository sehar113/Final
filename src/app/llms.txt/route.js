import { SITE_URL, OFFICES, SALES_EMAIL, MAIN_PHONE } from '../../data/site';
import { EN_PAGES, AR_PAGES } from '../../data/pages';

// /llms.txt: concise map of the site for AI assistants and LLM-based search (llmstxt.org format).
// Generated from src/data/pages.js, so it always matches the live pages.
export const dynamic = 'force-static';

const SECTIONS = ['Cybersecurity Services', 'Platform', 'Services', 'Solutions', 'Industries', 'Product', 'Blog', 'About Us', 'Legal'];

export function GET() {
  const link = (p) => `- [${p.title.replace(/\s*\|\s*(AbSol|Absolute Solutions)$/, '')}](${SITE_URL}${p.path === '/' ? '' : p.path}): ${p.description}`;

  const body = [
    '# Absolute Solutions',
    '',
    '> Absolute Solutions (AbSol) is an ISO/IEC 27001:2022 and ISO 9001:2015 certified cybersecurity company headquartered in Riyadh, Saudi Arabia, since 2003, with an engineering center in Lahore, Pakistan. Services: VAPT (vulnerability assessment and penetration testing) for web applications, networks, cloud, Microsoft 365, mobile apps and APIs; and SOC Management (managed SOC, 24/7 monitoring, SIEM, XDR, threat detection and response, threat intelligence, incident management). Product: the Raptor Eye cybersecurity platform (https://www.raptoreye.net/). Compliance support: NCA ECC, SAMA CSF, SBP, SECP, PDPL, ISO/IEC 27001 and PCI DSS.',
    '',
    `Contact: ${SALES_EMAIL} · ${MAIN_PHONE} · Get a quote: ${SITE_URL}/contact`,
    '',
    ...SECTIONS.flatMap((section) => {
      const items = EN_PAGES.filter((p) => p.section === section);
      return items.length ? [`## ${section}`, '', ...items.map(link), ''] : [];
    }),
    '## Arabic (العربية)',
    '',
    ...AR_PAGES.map(link),
    '',
    '## Offices',
    '',
    ...OFFICES.map((o) => `- ${o.country}, ${o.role}: ${o.address} (${o.phone}, ${o.email})`),
    '',
    '## Optional',
    '',
    `- [Full content for AI assistants](${SITE_URL}/llms-full.txt): every page with its services and FAQs in plain text.`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
