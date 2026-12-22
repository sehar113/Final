// Blog: /blogs (all articles) and /blogs/[slug] (one file per article in this folder).
// To publish an article: copy a file, change the text, then import it and add it to BLOG_POSTS (newest first).
//
// sections[].blocks can be: a paragraph (text), { list: [] }, { steps: [] }, { table: { cols, rows } } or { note: '' }.
// Inside text, **bold** and [link text](/address) work.

import ransomware from './ransomware-first-24-hours';
import frontierAi from './frontier-ai-cyber-defence';
import ncaEcc from './nca-ecc-2-2024-changes';
import vaptGuide from './vapt-guide-saudi-arabia';
import soc from './in-house-vs-managed-soc';
import pdpl from './pdpl-breach-notification';
import shadowAi from './shadow-ai-policy';
import siem from './siem-vs-soar-vs-xdr';

const words = (p) => JSON.stringify([p.takeaways, p.sections, p.faqs]).split(/\s+/).length;

export const BLOG_POSTS = [frontierAi, ransomware, ncaEcc, vaptGuide, soc, pdpl, shadowAi, siem].map((p) => ({ ...p, path: `/blogs/${p.slug}`, minutes: Math.max(3, Math.round(words(p) / 200)) }));
export const POST_BY_SLUG = Object.fromEntries(BLOG_POSTS.map((p) => [p.slug, p]));

export const BLOG = {
  path: '/blogs',
  navLabel: 'Blogs',
  metaTitle: 'Cybersecurity Blog: Guides for Saudi Organisations | AbSol',
  metaDescription: 'Practical cybersecurity articles from Absolute Solutions in Riyadh: VAPT, SOC, NCA ECC, PDPL, ransomware and AI security, explained in plain language.',
  keywords: ['cybersecurity blog', 'cybersecurity Saudi Arabia', 'NCA ECC guide', 'VAPT guide', 'SOC guide'],
  title: 'Cybersecurity,',
  titleAccent: 'explained clearly',
  lead: 'Guides and checklists for people who have to make security decisions.',
};
