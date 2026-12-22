import { notFound } from 'next/navigation';
import ContentPage from '../../../../components/content/ContentPage';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { meta, detailLd, JsonLd } from '../../../../components/cyber/routeHelpers';
import { SERVICES_OVERVIEW as H, SERVICE_BY_SLUG, SERVICE_DETAIL_PAGES } from '../../../../data/service-pages';

// One route for the 9 service pages. Text for each page: src/data/service-pages/<slug>.js
// (/services/raptor-eye has its own folder, which takes priority over this route.)
export const generateStaticParams = () => SERVICE_DETAIL_PAGES.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const p = SERVICE_BY_SLUG[(await params).slug];
  if (!p) return {};
  return meta({ path: `${H.path}/${p.slug}`, title: p.metaTitle, description: p.metaDescription, keywords: p.keywords, image: `/images/og/services/${p.slug}.jpg`, alt: `${p.title} ${p.titleAccent}` });
}

export default async function Page({ params }) {
  const p = SERVICE_BY_SLUG[(await params).slug];
  if (!p) notFound();
  return (
    <>
      <JsonLd data={detailLd({ path: `${H.path}/${p.slug}`, name: p.navLabel, description: p.metaDescription, parent: { name: H.navLabel, path: H.path }, offers: p.features.items.map((f) => f.title), faqs: p.faqs })} />
      <AnalyticsRegion contentGroup="services" marketRegion="global" serviceCategory={p.slug} pageLanguage="en" />
      <ContentPage page={p} kind="service" />
    </>
  );
}
