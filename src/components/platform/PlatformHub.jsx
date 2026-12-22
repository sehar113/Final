import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { QuoteSection } from '../cyber/shared';
import { IntroBlock, StepRow } from '../cyber/blocks';
import { PLATFORM } from '../../data/services';
import { PLATFORM_HUB as H, PLATFORM_BY_SLUG } from '../../data/platform';
import HubGroup from '../content/HubGroup';
import { Hero, Compare, accent } from './PlatformPage';

/* /platform: overview of the 16 platform pages. Text is in src/data/platform/index.js, groups follow the Platform menu. */

export default function PlatformHub() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero page={H} />
        <IntroBlock id="what-is" eyebrow="The basics" title={accent(H.what.title)} paragraphs={H.what.paragraphs} points={H.what.points} />
        <div id="capabilities" className="scroll-mt-20">
          {PLATFORM.columns.map((c, i) => (
            <HubGroup key={c.title} pages={c.items.map((l) => ({ ...PLATFORM_BY_SLUG[l.href.split('/').pop()], href: l.href }))} text={H.groups[i]} id={['detection-response', 'agentic-soc', 'exposure'][i]} tone={i % 2 ? 'bg-ink-2' : 'bg-ink'} />
          ))}
        </div>
        <StepRow id="how-it-works" eyebrow="Getting started" title={accent(H.steps.title)} steps={H.steps.items} tone="light" />
        <Compare {...H.compare} />
        <FaqSection title="Platform" faqs={H.faqs} contactHref="#quote" withSchema={false} />
        <QuoteSection
          heading="Find the right"
          accent="starting point"
          text="Tell us your name, email and company, and what worries you most. We will suggest where to begin."
          services={PLATFORM.columns.flatMap((c) => c.items.map((l) => l.label)).concat('Not sure yet, need advice')}
          subject="Platform enquiry"
          points={['NDA signed before we start', 'Scope and price agreed upfront', 'ISO 27001 certified company']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
