import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import { RevealSection } from '../ui/motion';
import { CONTAINER, Eyebrow, ArrowIcon } from '../ui/primitives';
import { Breadcrumb, GridTexture, QuoteSection } from '../cyber/shared';
import PlatformVisual from '../platform/PlatformVisual';
import PostCard, { PostMeta } from './PostCard';
import { BLOG, BLOG_POSTS } from '../../data/blog';

/* /blogs: the newest article large, then all others grouped by topic. Text: src/data/blog/ */

export default function BlogIndex() {
  const [first, ...rest] = BLOG_POSTS;
  const topics = [...new Set(BLOG_POSTS.map((p) => p.category))];
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <RevealSection className="spotlight relative overflow-hidden pb-16 pt-32 sm:pb-20 sm:pt-40">
          <GridTexture />
          <div className={`${CONTAINER} relative`}>
            <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: BLOG.navLabel }]} />
            <Eyebrow>{BLOG.navLabel}</Eyebrow>
            <h1 className="mt-7 max-w-[900px] text-[clamp(40px,6vw,84px)] font-medium leading-[1]">
              {BLOG.title} <span className="text-brand-soft">{BLOG.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-[620px] text-[clamp(18px,1.6vw,21px)] leading-[1.55] text-white/75">{BLOG.lead}</p>

            <a href={first.path} className="group mt-14 grid items-center gap-10 rounded-[28px] border border-white/10 bg-ink-2/80 p-6 transition-colors hover:border-[#e2786a]/50 sm:p-10 lg:grid-cols-2 lg:gap-14">
              <span>
                <PostMeta post={first} />
                <span className="mt-5 block text-[clamp(28px,3.4vw,46px)] font-medium leading-[1.08]">{first.title}</span>
                <span className="mt-4 block text-[17px] leading-[1.65] text-white/70">{first.excerpt}</span>
                <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-brand-soft">
                  Read the article <ArrowIcon className="transition-transform group-hover:translate-x-1" />
                </span>
              </span>
              <PlatformVisual v={first.cover} />
            </a>
          </div>
        </RevealSection>

        <section id="articles" className="scroll-mt-24 bg-paper-2 py-20 text-ink sm:py-28">
          <div className={CONTAINER}>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-[clamp(30px,3.8vw,52px)] font-medium leading-[1.06]">All articles</h2>
              <p className="text-[15px] text-ink/60">{topics.join(' · ')}</p>
            </div>
            <ul className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {rest.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <QuoteSection
          heading="Have a question"
          accent="we should answer?"
          text="Send it to our team. If you need help with a specific problem, a security consultant will reply with next steps."
          services={['Question about an article', 'VAPT', 'SOC Management', 'Compliance & GRC', 'Not sure yet, need advice']}
          subject="Blog enquiry"
          points={['NDA signed before we start', 'Scope and price agreed upfront', 'ISO 27001 certified company']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
