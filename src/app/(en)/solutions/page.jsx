import SectionHub from '../../../components/content/SectionHub';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { meta, hubLd, JsonLd } from '../../../components/cyber/routeHelpers';
import { SOLUTIONS } from '../../../data/services';
import { SOLUTIONS_OVERVIEW as H, SOLUTION_BY_SLUG } from '../../../data/solution-pages';
import { INDUSTRY_BY_SLUG } from '../../../data/industry-pages';

export const metadata = meta({ path: H.path, title: H.metaTitle, description: H.metaDescription, keywords: H.keywords, image: '/images/og/solutions/solutions.jpg', alt: `${H.title} ${H.titleAccent}` });

const IDS = ['secure-ai', 'defend-with-ai', 'industries'];
const GROUPS = SOLUTIONS.columns.map((c, i) => ({
  id: IDS[i],
  compact: c.compact,
  pages: c.items.map((l) => {
    const slug = l.href.split('/').pop();
    return { ...(SOLUTION_BY_SLUG[slug] || INDUSTRY_BY_SLUG[slug]), href: l.href };
  }),
}));

export default function Page() {
  return (
    <>
      <JsonLd data={hubLd({ path: H.path, name: H.navLabel, description: H.metaDescription, items: GROUPS.flatMap((g) => g.pages.map((p) => ({ name: p.navLabel, path: p.href }))), faqs: H.faqs })} />
      <AnalyticsRegion contentGroup="solutions" marketRegion="global" serviceCategory="overview" pageLanguage="en" />
      <SectionHub hub={H} groups={GROUPS} moreLabel="See all solutions" quote={{ heading: 'Tell us', accent: 'what worries you' }} />
    </>
  );
}
