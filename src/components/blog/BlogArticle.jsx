import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { CONTAINER, BTN_PRIMARY, ArrowIcon } from '../ui/primitives';
import { Breadcrumb, GridTexture, QuoteSection } from '../cyber/shared';
import PlatformVisual from '../platform/PlatformVisual';
import PostCard, { PostMeta } from './PostCard';
import RichText from './RichText';
import { BLOG, BLOG_POSTS } from '../../data/blog';

/* Template for /blogs/[slug]. Each article is one file in src/data/blog/ */

export const headingId = (h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const TEXT = 'text-[17px] leading-[1.75] text-ink/75 sm:text-[18px]';

function Block({ b }) {
  if (typeof b === 'string') {
    return (
      <p className={TEXT}>
        <RichText text={b} />
      </p>
    );
  }
  if (b.list) {
    return (
      <ul className={`grid list-disc gap-2.5 pl-6 marker:text-brand ${TEXT}`}>
        {b.list.map((x) => (
          <li key={x} className="pl-1">
            <RichText text={x} />
          </li>
        ))}
      </ul>
    );
  }
  if (b.steps) {
    return (
      <ol className={`grid list-decimal gap-3 pl-7 marker:font-medium marker:text-brand ${TEXT}`}>
        {b.steps.map((x) => (
          <li key={x} className="pl-1.5">
            <RichText text={x} />
          </li>
        ))}
      </ol>
    );
  }
  if (b.table) {
    const { cols, rows } = b.table;
    return (
      <div className="overflow-x-auto rounded-[18px] border border-ink/12" tabIndex={0} role="region" aria-label={`Table: ${cols.filter(Boolean).join(', ')}`}>
        <table className={`w-full text-left text-[15.5px] leading-[1.5] ${cols.length > 3 ? 'min-w-[720px]' : 'min-w-[520px]'}`}>
          <thead className="bg-paper-2">
            <tr>
              {cols.map((c) => (
                <th key={c} scope="col" className="p-4 font-medium text-ink">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([head, ...cells]) => (
              <tr key={head} className="border-t border-ink/10">
                <th scope="row" className="p-4 align-top font-medium text-ink">{head}</th>
                {cells.map((c, i) => (
                  <td key={i} className="p-4 align-top text-ink/70">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <p className="rounded-[18px] bg-paper-2 p-6 text-[16.5px] leading-[1.65] text-ink/80">
      <RichText text={b.note} />
    </p>
  );
}

export default function BlogArticle({ post }) {
  const sameTopic = (p) => p.category === post.category;
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const more = [...others.filter(sameTopic), ...others.filter((p) => !sameTopic(p))].slice(0, 3);
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <article>
          <header className="spotlight relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
            <GridTexture />
            <div className={`${CONTAINER} relative`}>
              <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: BLOG.navLabel, href: BLOG.path }, { label: post.category }]} />
              <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
                <div>
                  <PostMeta post={post} />
                  <h1 className="mt-6 text-[clamp(36px,4.8vw,66px)] font-medium leading-[1.04]">{post.title}</h1>
                  <p className="mt-6 text-[clamp(18px,1.6vw,21px)] leading-[1.6] text-white/75">{post.excerpt}</p>
                  <p className="mt-6 text-[14.5px] text-white/55">By the Absolute Solutions team, Riyadh</p>
                </div>
                <PlatformVisual v={post.cover} />
              </div>
            </div>
          </header>

          <div className="bg-paper py-16 text-ink sm:py-24">
            <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[280px_minmax(0,760px)] lg:justify-center lg:gap-20`}>
              <nav aria-label="In this article" className="max-lg:rounded-[20px] max-lg:bg-paper-2 max-lg:p-6 lg:sticky lg:top-28 lg:self-start">
                <p className="text-[15px] font-medium text-ink">In this article</p>
                <ol className="mt-4 grid gap-2.5">
                  {post.sections.map((s) => (
                    <li key={s.h}>
                      <a href={`#${headingId(s.h)}`} className="text-[15px] leading-snug text-ink/65 hover:text-brand">
                        {s.h}
                      </a>
                    </li>
                  ))}
                </ol>
                <a href="#quote" className={`mt-7 max-lg:hidden ${BTN_PRIMARY}`}>
                  Talk to a consultant
                </a>
              </nav>

              <div className="min-w-0">
                <section aria-label="Key points" className="border-l-[3px] border-brand pl-6 sm:pl-8">
                  <h2 className="text-[20px] font-medium">Key points</h2>
                  <ul className="mt-4 grid gap-3">
                    {post.takeaways.map((t) => (
                      <li key={t} className="text-[17px] leading-[1.6] text-ink/80">{t}</li>
                    ))}
                  </ul>
                </section>

                {post.sections.map((s) => (
                  <section key={s.h} id={headingId(s.h)} className="mt-14 scroll-mt-28">
                    <h2 className="text-[clamp(26px,2.8vw,36px)] font-medium leading-[1.15]">{s.h}</h2>
                    <div className="mt-5 grid gap-6 [&>*]:min-w-0">
                      {s.blocks.map((b, i) => (
                        <Block key={i} b={b} />
                      ))}
                    </div>
                  </section>
                ))}

                <section className="mt-16 grid gap-10 border-t border-ink/12 pt-10 sm:grid-cols-2">
                  <div>
                    <h2 className="text-[18px] font-medium">How we can help</h2>
                    <ul className="mt-4 grid gap-2.5">
                      {post.related.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} className="inline-flex items-center gap-2 text-[16px] font-medium text-brand hover:underline">
                            {l.label} <ArrowIcon />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h2 className="text-[18px] font-medium">Official sources</h2>
                    <ul className="mt-4 grid gap-2.5">
                      {post.sources.map((l) => (
                        <li key={l.url}>
                          <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-[16px] text-ink/70 underline decoration-ink/25 underline-offset-4 hover:text-brand">
                            {l.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </article>

        <FaqSection title="Reader" faqs={post.faqs} contactHref="#quote" withSchema={false} />

        <section className="bg-paper-2 py-20 text-ink sm:py-24">
          <div className={CONTAINER}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[clamp(28px,3.2vw,44px)] font-medium leading-tight">Keep reading</h2>
              <a href={BLOG.path} className="inline-flex items-center gap-2 text-[15px] font-medium text-brand hover:underline">
                All articles <ArrowIcon />
              </a>
            </div>
            <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {more.map((p, i) => (
                <li key={p.slug} className={i === 2 ? 'md:max-xl:hidden' : ''}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <QuoteSection
          heading="Need help with"
          accent="this topic?"
          text="Tell us your name, email and company, and what you need. A security consultant will reply with next steps."
          services={[...post.related.map((l) => l.label), 'Not sure yet, need advice']}
          subject={`Enquiry about: ${post.title}`}
          points={['NDA signed before we start', 'Scope and price agreed upfront', 'ISO 27001 certified company']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
