import { permanentRedirect } from 'next/navigation';
import CyberServicePage from '../../../../components/cyber/CyberServicePage';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { meta, detailLd, JsonLd } from '../../../../components/cyber/routeHelpers';
import { SERVICES_HUB as H, SERVICE_PAGES, SERVICE_BY_SLUG, SERVICE_CARDS } from '../../../../data/cyber-services';

export const generateStaticParams = () => SERVICE_PAGES.map((p) => ({ service: p.slug }));

export async function generateMetadata({ params }) {
  const p = SERVICE_BY_SLUG[(await params).service];
  return p ? meta({ path: `${H.path}/${p.slug}`, title: p.metaTitle, description: p.metaDescription, keywords: p.keywords }) : {};
}

export default async function Page({ params }) {
  const p = SERVICE_BY_SLUG[(await params).service];
  if (!p) permanentRedirect(H.path);
  const path = `${H.path}/${p.slug}`;
  return (
    <>
      <JsonLd data={detailLd({ path, name: p.navLabel, description: p.metaDescription, parent: { name: H.label, path: H.path }, offers: p.covers.map((c) => c.title), faqs: p.faqs })} />
      <AnalyticsRegion contentGroup="cybersecurity-services" marketRegion="global" serviceCategory={p.slug} pageLanguage="en" />
      <CyberServicePage page={p} crumb={{ label: H.label, href: H.path }} cards={SERVICE_CARDS} />
    </>
  );
}
