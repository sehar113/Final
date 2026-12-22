import PracticeHub from '../../../components/cyber/PracticeHub';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { meta, hubLd, JsonLd } from '../../../components/cyber/routeHelpers';
import { SERVICES_HUB as H, HUB_PAGES } from '../../../data/cyber-services';

export const metadata = meta({ path: H.path, title: H.metaTitle, description: H.metaDescription, keywords: H.keywords });

export default function Page() {
  return (
    <>
      <JsonLd data={hubLd({ path: H.path, name: H.label, description: H.metaDescription, items: HUB_PAGES.map((p) => ({ name: p.navLabel, path: p.href })), faqs: H.faqs })} />
      <AnalyticsRegion contentGroup="cybersecurity-services" marketRegion="global" serviceCategory="hub" pageLanguage="en" />
      <PracticeHub hub={H} pages={HUB_PAGES} quoteText="Tell us your name, email and company, and what you need. A security consultant will reply with a scope and next steps." />
    </>
  );
}
