import AssessmentHub, { VAPT_FAQS } from '../../../components/assessment/AssessmentHub';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { meta, detailLd, JsonLd } from '../../../components/cyber/routeHelpers';
import { ASSESSMENT_HUB as H, ASSESSMENT_PAGES } from '../../../data/assessment';

export const metadata = meta({ path: H.path, title: H.metaTitle, description: H.metaDescription, keywords: H.keywords });

export default function Page() {
  return (
    <>
      <JsonLd
        data={detailLd({
          path: H.path,
          name: 'VAPT: Vulnerability Assessment & Penetration Testing',
          description: H.metaDescription,
          offers: ASSESSMENT_PAGES.map((p) => p.navLabel),
          faqs: VAPT_FAQS,
        })}
      />
      <AnalyticsRegion contentGroup="vapt" marketRegion="global" serviceCategory="vapt" pageLanguage="en" />
      <AssessmentHub />
    </>
  );
}
