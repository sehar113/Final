import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { QuoteSection } from '../cyber/shared';
import { IntroBlock, CardGrid, StepRow, Deliverables } from '../cyber/blocks';
import { SECURITY_SERVICES, SOLUTIONS } from '../../data/services';
import { Hero, Features, Compare, Delivery, Terms, SectionDirectory, accent } from '../platform/PlatformPage';

/*
 * Template for /services/[slug] and /solutions/[slug] (solutions and industries).
 * All text comes from one file per page in src/data/service-pages, src/data/solution-pages and src/data/industry-pages.
 * `kind` picks the section labels and the order that suits that type of page.
 */
const KINDS = {
  service: {
    crumb: { label: 'Services', href: '/services' },
    menu: SECURITY_SERVICES,
    more: 'Explore our other services',
    hero: 'See what is included',
    why: 'Why it matters',
    features: 'What is included',
    useCases: 'When to call us',
    delivery: 'What supports it',
  },
  solution: {
    crumb: { label: 'Solutions', href: '/solutions' },
    menu: SOLUTIONS,
    more: 'Explore more solutions',
    hero: 'See how it works',
    why: 'The problem',
    features: 'The solution',
    useCases: 'Use cases',
    delivery: 'What you can use',
  },
  industry: {
    crumb: { label: 'Solutions', href: '/solutions' },
    menu: SOLUTIONS,
    more: 'Other industries and solutions',
    hero: 'See how we help',
    why: 'The threats',
    features: 'How we help',
    useCases: 'What we protect',
    delivery: 'Where to start',
  },
};

export default function ContentPage({ page, kind }) {
  const K = KINDS[kind];
  const path = `${K.crumb.href}/${page.slug}`;
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero page={page} crumb={K.crumb} moreLabel={K.hero} />
        <IntroBlock id="overview" eyebrow="Overview" title={accent(page.what.title)} paragraphs={page.what.paragraphs} points={page.what.points} />
        <CardGrid id="why" eyebrow={K.why} title={accent(page.why.title)} sub={page.why.sub} items={page.why.items} tone="light2" cols={3} icon="radar" />
        <Features eyebrow={K.features} title={page.features.title} sub={page.features.sub} items={page.features.items} />
        <StepRow id="how-it-works" eyebrow="How we work" title={accent(page.steps.title)} steps={page.steps.items} tone="light" />
        {page.deliverables && (
          <Deliverables
            eyebrow="What you receive"
            title={accent(page.deliverables.title)}
            listTitle={page.deliverables.listTitle}
            list={page.deliverables.list}
            cards={page.deliverables.cards}
          />
        )}
        <CardGrid id="use-cases" eyebrow={K.useCases} title={accent(page.useCases.title)} items={page.useCases.items} tone={page.deliverables ? 'light' : 'light2'} cols={3} icon="check" />
        {page.compare && <Compare {...page.compare} />}
        <Delivery page={page} eyebrow={K.delivery} />
        {page.compliance && (
          <CardGrid id="compliance" eyebrow="Rules and frameworks" title={accent(page.compliance.title)} sub={page.compliance.sub} items={page.compliance.items} tone="light" cols={page.compliance.items.length === 3 ? 3 : 4} icon="award" />
        )}
        {page.terms && <Terms page={page} />}
        <FaqSection title={page.navLabel} faqs={page.faqs} contactHref="#quote" withSchema={false} />
        <SectionDirectory title={K.more} columns={K.menu.columns} current={path} />
        <QuoteSection
          heading="Talk to us about"
          accent={page.quoteLabel || page.navLabel}
          text="Tell us your name, email and company, and what you need. A security consultant will reply with next steps."
          services={[page.navLabel, 'Raptor Eye demo', 'Not sure yet, need advice']}
          subject={`${page.navLabel} enquiry`}
          points={['NDA signed before we start', 'Scope and price agreed upfront', 'ISO 27001 certified company']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
