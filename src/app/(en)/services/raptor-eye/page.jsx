import RaptorEyeOverview from '../../../../components/product/RaptorEyeOverview';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { meta, detailLd, JsonLd } from '../../../../components/cyber/routeHelpers';
import { RAPTOR_EYE as P } from '../../../../data/raptor-eye';

const ld = detailLd({ path: P.path, name: P.navLabel, description: P.metaDescription, type: 'SoftwareApplication', faqs: P.faqs });
// The platform's own website, for search engines only: the page itself does not link to it.
ld['@graph'][0].sameAs = ['https://www.raptoreye.net/'];

export const metadata = meta({ path: P.path, title: P.metaTitle, description: P.metaDescription, keywords: P.keywords });

export default function Page() {
  return (
    <>
      <JsonLd data={ld} />
      <AnalyticsRegion contentGroup="product" marketRegion="global" serviceCategory="raptor-eye" pageLanguage="en" />
      <RaptorEyeOverview />
    </>
  );
}
