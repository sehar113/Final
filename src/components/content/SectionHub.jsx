import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { QuoteSection } from '../cyber/shared';
import { IntroBlock, StepRow } from '../cyber/blocks';
import { Hero, Compare, accent } from '../platform/PlatformPage';
import HubGroup from './HubGroup';

/*
 * Overview page of a menu section: /services and /solutions.
 * hub: the overview text (src/data/service-pages/index.js, src/data/solution-pages/index.js).
 * groups: one entry per menu column: { id, title, pages, compact }.
 */
export default function SectionHub({ hub, groups, moreLabel, quote }) {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero page={hub} moreLabel={moreLabel} />
        <IntroBlock id="overview" eyebrow="Overview" title={accent(hub.what.title)} paragraphs={hub.what.paragraphs} points={hub.what.points} />
        <div id="capabilities" className="scroll-mt-20">
          {groups.map((g, i) => (
            <HubGroup key={g.id} id={g.id} pages={g.pages} text={hub.groups[i]} compact={g.compact} tone={i % 2 ? 'bg-ink-2' : 'bg-ink'} />
          ))}
        </div>
        <StepRow id="how-it-works" eyebrow="Getting started" title={accent(hub.steps.title)} steps={hub.steps.items} tone="light" />
        <Compare {...hub.compare} />
        <FaqSection title={hub.navLabel} faqs={hub.faqs} contactHref="#quote" withSchema={false} />
        <QuoteSection
          heading={quote.heading}
          accent={quote.accent}
          text="Tell us your name, email and company, and what you need. We will suggest where to begin."
          services={[...groups.filter((g) => !g.compact).flatMap((g) => g.pages.map((p) => p.navLabel)), 'Not sure yet, need advice']}
          subject={`${hub.navLabel} enquiry`}
          points={['NDA signed before we start', 'Scope and price agreed upfront', 'ISO 27001 certified company']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
