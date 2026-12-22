import React from 'react';
import SiteNav from '../ui/SiteNav';
import SiteFooter from '../ui/SiteFooter';
import FaqSection from '../ui/FaqSection';
import { RevealSection } from '../ui/motion';
import { CONTAINER, SectionHead } from '../ui/primitives';
import { QuoteSection } from '../cyber/shared';
import { IntroBlock, CardGrid, StepRow, ServiceList, Deliverables } from '../cyber/blocks';
import { Hero } from '../cyber/CyberServicePage';
import { RAPTOR_EYE as P } from '../../data/raptor-eye';

/* /services/raptor-eye: Raptor Eye product overview. All text is in src/data/raptor-eye.js. */

/** Who does what in each model. Scrolls sideways on small screens. */
function Responsibilities() {
  return (
    <RevealSection id="responsibilities" className="scroll-mt-24 bg-ink py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="Clear roles" title={<>Who does <em>what</em></>} sub="Every model starts with an agreed split of work, so nothing falls between two teams." size="md" />
        <div className="mt-16 overflow-x-auto rounded-[28px] border border-white/[0.08] bg-ink-2" tabIndex={0} role="region" aria-label="Responsibilities by model">
          <table className="w-full min-w-[720px] text-left text-[15px]">
            <thead>
              <tr className="border-b border-white/10 text-white">
                <th scope="col" className="p-5 font-medium">Task</th>
                {P.models.map((m) => (
                  <th key={m.title} scope="col" className="p-5 font-medium">{m.title}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {P.responsibilities.map(([task, ...who]) => (
                <tr key={task} className="border-b border-white/[0.06] last:border-b-0">
                  <th scope="row" className="p-5 font-medium text-white/90">{task}</th>
                  {who.map((w, i) => (
                    <td key={i} className="p-5 text-white/60">{w}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </RevealSection>
  );
}

function Integrations() {
  return (
    <RevealSection id="integrations" className="scroll-mt-24 border-t border-white/[0.05] bg-ink-2 py-24 sm:py-32">
      <div className={CONTAINER}>
        <SectionHead eyebrow="Integrations" title={<>Works with the tools <em>you already have</em></>} sub="More than 30 security, network, database and messaging tools, including:" size="md" />
        <ul className="mx-auto mt-14 flex max-w-[980px] flex-wrap justify-center gap-2.5">
          {P.integrations.map((n) => (
            <li key={n} className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[14.5px] text-white/75">
              {n}
            </li>
          ))}
        </ul>
      </div>
    </RevealSection>
  );
}

export default function RaptorEyeOverview() {
  return (
    <div className="relative min-h-screen bg-ink text-white">
      <SiteNav contactHref="#quote" regionId="global" />
      <main>
        <Hero page={P} crumb={{ label: 'Services', href: '/services' }} />
        <IntroBlock id="what-is-raptor-eye" eyebrow="The product" title={<>What is <em>Raptor Eye?</em></>} paragraphs={P.whatIs.paragraphs} points={P.whatIs.points} />
        <StepRow id="how-it-works" eyebrow="How it works" title={<>From first signal to <em>clear record</em></>} steps={P.lifecycle} />
        <ServiceList id="covered" eyebrow="12 modules" title={<>Everything inside <em>Raptor Eye</em></>} sub="Start with the modules you need and add the rest later." items={P.modules} bulletsTitle="Includes" tone="dark" />
        <CardGrid id="built-in" eyebrow="Also built in" title={<>More protection, <em>same console</em></>} items={P.builtIn} cols={4} tone="light" />
        <CardGrid id="threats" eyebrow="Threats" title={<>The attacks it is <em>built to catch</em></>} items={P.threats} cols={2} icon="radar" />
        <CardGrid id="sources" eyebrow="Coverage" title={<>What it <em>watches over</em></>} items={P.sources} cols={4} tone="dark2" />
        <CardGrid id="deployment" eyebrow="Deployment" title={<>Runs <em>where you need it</em></>} items={P.deployment} cols={4} />
        <Integrations />
        <CardGrid id="versions" eyebrow="Versions" title={<>Two versions, <em>one platform</em></>} items={P.versions} cols={2} tone="light" />
        <CardGrid id="models" eyebrow="Ways to run it" title={<>Choose how much <em>we do for you</em></>} items={P.models} tone="light2" />
        <Responsibilities />
        <StepRow id="onboarding" eyebrow="Getting started" title={<>Onboarding, <em>step by step</em></>} steps={P.steps} />
        <Deliverables eyebrow="What you receive" title={<>Useful to <em>every reader</em></>} listTitle="Depending on your model" list={P.deliverables} cards={P.deliverableCards} />
        <CardGrid id="compliance" eyebrow="Compliance" title={<>Evidence for the frameworks <em>you follow</em></>} items={P.frameworks} cols={4} icon="award" />
        <CardGrid id="industries" eyebrow="Industries" title={<>Fitted to <em>your sector</em></>} items={P.industries} cols={4} tone="light" />
        <FaqSection title="Raptor Eye" faqs={P.faqs} contactHref="#quote" withSchema={false} />
        <QuoteSection
          heading="See Raptor Eye"
          accent="in action"
          text="Tell us your name, email and company. We will arrange a demo and recommend the model that fits your team."
          services={['Raptor Eye fully managed', 'Raptor Eye co-managed', 'Raptor Eye self-managed', 'Not sure yet, need advice']}
          subject="Raptor Eye demo request"
          points={['Product demo with our team', 'In-Kingdom hosting option', 'Used daily in our own SOC']}
        />
      </main>
      <SiteFooter contactHref="#quote" regionId="global" />
    </div>
  );
}
