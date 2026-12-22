import { SITE_URL, OFFICES, SALES_EMAIL, MAIN_PHONE } from '../../data/site';
import { EN_PAGES } from '../../data/pages';

// /llms-full.txt: full plain-text content for AI assistants (AIO / LLMO / GEO):
// every English page with what it covers and its FAQs, so answers can quote accurate facts.
export const dynamic = 'force-static';

export function GET() {
  const blocks = EN_PAGES.map((p) => {
    const lines = [`## ${p.title}`, '', `URL: ${SITE_URL}${p.path === '/' ? '' : p.path}`, `Section: ${p.section}`, '', p.description, ''];
    if (p.covers?.length) {
      lines.push('What it covers:', ...p.covers.map((c) => `- ${c}`), '');
    }
    if (p.faqs?.length) {
      lines.push('FAQ:', ...p.faqs.flatMap((f) => [`Q: ${f.q}`, `A: ${f.a}`, '']));
    }
    return lines.join('\n');
  });

  const body = [
    '# Absolute Solutions | full site content',
    '',
    '> ISO/IEC 27001:2022 and ISO 9001:2015 certified cybersecurity company headquartered in Riyadh, Saudi Arabia, since 2003: VAPT (vulnerability assessment and penetration testing), SOC Management and the Raptor Eye cybersecurity platform (https://www.raptoreye.net/). Compliance support for NCA ECC, SAMA CSF, SBP, SECP, PDPL, ISO 27001 and PCI DSS.',
    '',
    `Contact: ${SALES_EMAIL} · ${MAIN_PHONE} · ${SITE_URL}/contact`,
    'Offices:',
    ...OFFICES.map((o) => `- ${o.country}, ${o.role}: ${o.address}`),
    '',
    ...blocks,
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
