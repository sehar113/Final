import RaptorEyePage from '../../../../components/product/RaptorEyePage';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { meta, detailLd, JsonLd } from '../../../../components/cyber/routeHelpers';
import { RAPTOR_EYE as P, RAPTOR_EYE_SITE } from '../../../../data/products';

export const metadata = meta({ path: P.path, title: P.metaTitle, description: P.metaDescription, keywords: P.keywords });

const ld = detailLd({
  path: P.path,
  name: P.navLabel,
  description: P.metaDescription,
  parent: { name: 'Product', path: P.path },
  type: 'SoftwareApplication',
  faqs: P.faqs,
});
// The platform's own website.
ld['@graph'][0].sameAs = [RAPTOR_EYE_SITE];
// Product has no separate hub page: keep the breadcrumb to Home > Raptor Eye.
ld['@graph'][1].itemListElement = ld['@graph'][1].itemListElement.filter((it) => it.name !== 'Product').map((it, i) => ({ ...it, position: i + 1 }));

export default function Page() {
  return (
    <>
      <JsonLd data={ld} />
      <AnalyticsRegion contentGroup="product" marketRegion="global" serviceCategory="raptor-eye" pageLanguage="en" />
      <RaptorEyePage />
    </>
  );
}
