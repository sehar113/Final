import SocHub, { SOC_FAQS } from '../../../components/soc/SocHub';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { meta, detailLd, JsonLd } from '../../../components/cyber/routeHelpers';
import { SOC_HUB as H, SOC_PAGES } from '../../../data/soc';

export const metadata = meta({ path: H.path, title: H.metaTitle, description: H.metaDescription, keywords: H.keywords });

export default function Page() {
  return (
    <>
      <JsonLd
        data={detailLd({
          path: H.path,
          name: 'SOC Management Services',
          description: H.metaDescription,
          offers: SOC_PAGES.map((p) => p.navLabel),
          faqs: SOC_FAQS,
        })}
      />
      <AnalyticsRegion contentGroup="soc" marketRegion="global" serviceCategory="soc-management" pageLanguage="en" />
      <SocHub />
    </>
  );
}
