import PlatformHub from '../../../components/platform/PlatformHub';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { meta, hubLd, JsonLd } from '../../../components/cyber/routeHelpers';
import { PLATFORM_HUB as H, PLATFORM_PAGES } from '../../../data/platform';

export const metadata = meta({ path: H.path, title: H.metaTitle, description: H.metaDescription, keywords: H.keywords, image: '/images/og/platform/platform.jpg', alt: `${H.title} ${H.titleAccent}` });

export default function Page() {
  return (
    <>
      <JsonLd data={hubLd({ path: H.path, name: 'Cybersecurity Platform', description: H.metaDescription, items: PLATFORM_PAGES.map((p) => ({ name: p.navLabel, path: `${H.path}/${p.slug}` })), faqs: H.faqs })} />
      <AnalyticsRegion contentGroup="platform" marketRegion="global" serviceCategory="overview" pageLanguage="en" />
      <PlatformHub />
    </>
  );
}
