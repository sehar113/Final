import { notFound } from 'next/navigation';
import BlogArticle from '../../../../components/blog/BlogArticle';
import AnalyticsRegion from '../../../../components/ui/AnalyticsRegion';
import { meta, articleLd, JsonLd } from '../../../../components/cyber/routeHelpers';
import { BLOG, BLOG_POSTS, POST_BY_SLUG } from '../../../../data/blog';

// One route for all articles. Text for each article: src/data/blog/<slug>.js
export const generateStaticParams = () => BLOG_POSTS.map((p) => ({ slug: p.slug }));

const image = (p) => `/images/og/blog/${p.slug}.jpg`;

export async function generateMetadata({ params }) {
  const p = POST_BY_SLUG[(await params).slug];
  if (!p) return {};
  const m = meta({ path: p.path, title: p.metaTitle, description: p.metaDescription, keywords: p.keywords, image: image(p), alt: p.title });
  return { ...m, openGraph: { ...m.openGraph, type: 'article', publishedTime: p.date, modifiedTime: p.updated || p.date, section: p.category } };
}

export default async function Page({ params }) {
  const p = POST_BY_SLUG[(await params).slug];
  if (!p) notFound();
  return (
    <>
      <JsonLd data={articleLd({ post: p, parent: { name: BLOG.navLabel, path: BLOG.path }, image: image(p) })} />
      <AnalyticsRegion contentGroup="blog" marketRegion="global" serviceCategory={p.slug} pageLanguage="en" />
      <BlogArticle post={p} />
    </>
  );
}
