import SectionHub from '../../../components/content/SectionHub';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { meta, hubLd, JsonLd } from '../../../components/cyber/routeHelpers';
import { SECURITY_SERVICES, RAPTOR_EYE_PATH } from '../../../data/services';
import { SERVICES_OVERVIEW as H, SERVICE_BY_SLUG } from '../../../data/service-pages';
import { RAPTOR_EYE } from '../../../data/raptor-eye';

export const metadata = meta({ path: H.path, title: H.metaTitle, description: H.metaDescription, keywords: H.keywords, image: '/images/og/services/services.jpg', alt: `${H.title} ${H.titleAccent}` });

const RAPTOR_EYE_CARD = {
  navLabel: RAPTOR_EYE.navLabel,
  lead: RAPTOR_EYE.lead,
  intro: RAPTOR_EYE.intro,
  hero: {
    kind: 'flow', title: 'Raptor Eye', alt: 'Events from devices, network, cloud and applications flow into Raptor Eye, which detects, responds and reports',
    left: ['Devices', 'Network', 'Cloud', 'Applications'], center: 'Raptor Eye', does: ['12 modules', 'Our SOC'], right: ['Detect', 'Respond', 'Report'], hot: 'Cloud',
  },
};

const IDS = ['managed-services', 'ai-security', 'professional-services'];
const GROUPS = SECURITY_SERVICES.columns.map((c, i) => ({
  id: IDS[i],
  pages: c.items.map((l) => ({ ...(l.href === RAPTOR_EYE_PATH ? RAPTOR_EYE_CARD : SERVICE_BY_SLUG[l.href.split('/').pop()]), href: l.href })),
}));

export default function Page() {
  return (
    <>
      <JsonLd data={hubLd({ path: H.path, name: H.navLabel, description: H.metaDescription, items: GROUPS.flatMap((g) => g.pages.map((p) => ({ name: p.navLabel, path: p.href }))), faqs: H.faqs })} />
      <AnalyticsRegion contentGroup="services" marketRegion="global" serviceCategory="overview" pageLanguage="en" />
      <SectionHub hub={H} groups={GROUPS} moreLabel="See all services" quote={{ heading: 'Tell us', accent: 'what you need' }} />
    </>
  );
}
