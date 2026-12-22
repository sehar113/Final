import { SITE_URL } from '../data/site';
import { EN_PAGES, AR_PAGES } from '../data/pages';

// /sitemap.xml: every indexable page (English + Arabic), generated from src/data/pages.js.
// /thank-you is excluded (noindex). Redirected legacy URLs are intentionally not listed.
export default function sitemap() {
  const now = new Date();
  const url = (path) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

  const enEntries = EN_PAGES.map((p) => {
    const entry = {
      url: url(p.path),
      lastModified: p.lastModified ? new Date(p.lastModified) : now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    };
    if (p.ar) {
      entry.alternates = { languages: { en: url(p.path), 'ar-SA': url(p.ar), 'x-default': url(p.path) } };
    }
    return entry;
  });

  const arEntries = AR_PAGES.map((p) => {
    const entry = {
      url: url(p.path),
      lastModified: p.lastModified ? new Date(p.lastModified) : now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    };
    if (p.en) {
      entry.alternates = { languages: { 'ar-SA': url(p.path), en: url(p.en), 'x-default': url(p.en) } };
    }
    return entry;
  });

  return [...enEntries, ...arEntries];
}
