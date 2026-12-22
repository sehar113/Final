import { permanentRedirect } from 'next/navigation';
import ContentPage from '../../../../components/content/ContentPage';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { meta, detailLd, JsonLd } from '../../../../components/cyber/routeHelpers';
import { SOLUTIONS_OVERVIEW as H, SOLUTION_BY_SLUG, SOLUTION_PAGES } from '../../../../data/solution-pages';
import { INDUSTRY_BY_SLUG, INDUSTRY_PAGES } from '../../../../data/industry-pages';

// One route for the 10 solution pages (src/data/solution-pages) and the 13 industry pages (src/data/industry-pages).
// Any other /solutions/... address is an old URL and goes to the Solutions overview.
export const generateStaticParams = () => [...SOLUTION_PAGES, ...INDUSTRY_PAGES].map((p) => ({ solution: p.slug }));

const find = (slug) => SOLUTION_BY_SLUG[slug] || INDUSTRY_BY_SLUG[slug];

export async function generateMetadata({ params }) {
  const p = find((await params).solution);
  if (!p) return {};
  return meta({ path: `${H.path}/${p.slug}`, title: p.metaTitle, description: p.metaDescription, keywords: p.keywords, image: `/images/og/solutions/${p.slug}.jpg`, alt: `${p.title} ${p.titleAccent}` });
}

export default async function Page({ params }) {
  const p = find((await params).solution);
  if (!p) permanentRedirect(H.path);
  const industry = Boolean(INDUSTRY_BY_SLUG[p.slug]);
  return (
    <>
      <JsonLd
        data={detailLd({
          path: `${H.path}/${p.slug}`,
          name: industry ? `Cybersecurity for ${p.navLabel}` : p.navLabel,
          description: p.metaDescription,
          parent: { name: H.navLabel, path: H.path },
          offers: p.features.items.map((f) => f.title),
          faqs: p.faqs,
          audience: industry ? p.navLabel : undefined,
        })}
      />
      <AnalyticsRegion contentGroup={industry ? 'industries' : 'solutions'} marketRegion="global" serviceCategory={p.slug} pageLanguage="en" />
      <ContentPage page={p} kind={industry ? 'industry' : 'solution'} />
    </>
  );
}
