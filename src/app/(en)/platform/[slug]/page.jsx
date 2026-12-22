import { notFound } from 'next/navigation';
import PlatformPage from '../../../../components/platform/PlatformPage';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { meta, detailLd, JsonLd } from '../../../../components/cyber/routeHelpers';
import { PLATFORM_HUB as H, PLATFORM_BY_SLUG, PLATFORM_PAGES } from '../../../../data/platform';

// One route for the 16 platform pages. Text for each page: src/data/platform/<slug>.js
export const generateStaticParams = () => PLATFORM_PAGES.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const p = PLATFORM_BY_SLUG[(await params).slug];
  if (!p) return {};
  return meta({
    path: `${H.path}/${p.slug}`,
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: p.keywords,
    image: `/images/og/platform/${p.slug}.jpg`,
    alt: `${p.title} ${p.titleAccent}`,
  });
}

export default async function Page({ params }) {
  const p = PLATFORM_BY_SLUG[(await params).slug];
  if (!p) notFound();
  const path = `${H.path}/${p.slug}`;
  return (
    <>
      <JsonLd data={detailLd({ path, name: p.navLabel, description: p.metaDescription, parent: { name: H.navLabel, path: H.path }, offers: p.features.items.map((f) => f.title), faqs: p.faqs })} />
      <AnalyticsRegion contentGroup="platform" marketRegion="global" serviceCategory={p.slug} pageLanguage="en" />
      <PlatformPage page={p} />
    </>
  );
}
