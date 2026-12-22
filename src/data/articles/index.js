import { BANKING_ARTICLES } from './banking';
import { BUSINESS_ARTICLES } from './business';
import { HEALTH_ARTICLES } from './health';
import { INFRA_ARTICLES } from './infra';
import { OTHER_ARTICLES } from './other';
import { PAGE_ARTICLES } from './pages';

/**
 * Long-form guides (1800+ words) and extra FAQs, keyed by page slug.
 * Each entry: { article: { heading, updated, takeaways, sections }, faqs: [...] }
 * Links inside copy: [anchor](/internal-path) or [anchor](https://external-site).
 */
const RAW = {
  ...BUSINESS_ARTICLES,
  ...BANKING_ARTICLES,
  ...HEALTH_ARTICLES,
  ...INFRA_ARTICLES,
  ...OTHER_ARTICLES,
  ...PAGE_ARTICLES,
};

// Closing sections are kept at the end of each guide so the reading order is:
// body → one "Getting started" section → "Why Absolute Solutions" → "Talk to us".
const NEXT = /^(Next steps|Getting started|Getting in touch|Working with us|Explore our solutions|Start a conversation)$/;
const WHY = /^Why (Absolute Solutions|choose Absolute Solutions|organisations choose us)$/;
const LAST = /^Talk to us$/;

function ordered(article) {
  const body = [];
  const next = [];
  const why = [];
  const last = [];
  for (const s of article.sections) {
    if (NEXT.test(s.h)) next.push(s);
    else if (WHY.test(s.h)) why.push(s);
    else if (LAST.test(s.h)) last.push(s);
    else body.push(s);
  }
  const merged = next.length
    ? [{
        h: 'Getting started',
        p: next.flatMap((s) => s.p || []),
        ...(next.some((s) => s.list) ? { list: next.flatMap((s) => s.list || []) } : {}),
      }]
    : [];
  return { ...article, sections: [...body, ...merged, ...why, ...last] };
}

export const ARTICLES = Object.fromEntries(
  Object.entries(RAW).map(([slug, entry]) => [slug, { ...entry, article: ordered(entry.article) }]),
);

export const getArticle = (slug) => ARTICLES[slug];
