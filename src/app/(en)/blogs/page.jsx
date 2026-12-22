import BlogIndex from '../../../components/blog/BlogIndex';
import AnalyticsRegion from '../../../components/ui/AnalyticsRegion';
import { meta, hubLd, JsonLd } from '../../../components/cyber/routeHelpers';
import { BLOG, BLOG_POSTS } from '../../../data/blog';

export const metadata = meta({ path: BLOG.path, title: BLOG.metaTitle, description: BLOG.metaDescription, keywords: BLOG.keywords, image: '/images/og/blog/blog.jpg', alt: `${BLOG.title} ${BLOG.titleAccent}` });

export default function Page() {
  return (
    <>
      <JsonLd data={hubLd({ path: BLOG.path, name: BLOG.navLabel, description: BLOG.metaDescription, items: BLOG_POSTS.map((p) => ({ name: p.title, path: p.path })) })} />
      <AnalyticsRegion contentGroup="blog" marketRegion="global" serviceCategory="overview" pageLanguage="en" />
      <BlogIndex />
    </>
  );
}
