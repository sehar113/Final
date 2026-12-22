// The Solutions section: /solutions (overview, below) and /solutions/[slug] (one file per page in this folder).
// Industry pages use the same address pattern; their text is in src/data/industry-pages/

import aiDetection from './ai-detection-response';
import agentSecurity from './agent-security';
import supplyChain from './supply-chain-security';
import aiTesting from './automated-ai-security-testing';
import agenticSoc from './agentic-soc-transformation';
import frontierAi from './frontier-ai-readiness-resilience';
import emulation from './agentic-adversary-emulation';
import crossDomain from './cross-domain-attack-protection';
import ransomware from './ransomware-protection';
import defender from './defender-environment-protection';

export const SOLUTION_PAGES = [aiDetection, agentSecurity, supplyChain, aiTesting, agenticSoc, frontierAi, emulation, crossDomain, ransomware, defender];
export const SOLUTION_BY_SLUG = Object.fromEntries(SOLUTION_PAGES.map((p) => [p.slug, p]));

export const SOLUTIONS_OVERVIEW = {
  path: '/solutions',
  navLabel: 'Solutions',
  metaTitle: 'Cybersecurity Solutions by Need and Industry | AbSol',
  metaDescription: 'Cybersecurity solutions for AI security, ransomware, agentic SOC and supply chain risk, plus protection for 13 industries, from Absolute Solutions in Riyadh.',
  keywords: ['cybersecurity solutions', 'cybersecurity solutions Saudi Arabia', 'AI security solutions', 'ransomware protection', 'industry cybersecurity'],
  eyebrow: 'Solutions',
  title: 'Cybersecurity solutions',
  titleAccent: 'for the problem you have',
  lead: 'Start with the risk that worries you, or with the sector you work in.',
  intro: 'Each solution combines services, people and our Raptor Eye platform to answer one clear question, such as how to use AI safely or how to survive ransomware.',
  hero: {
    kind: 'flow', title: 'From problem to protection', alt: 'Problems such as unsafe AI use, ransomware, supplier risk and alert overload lead through one plan to prevention, monitoring and recovery',
    left: ['Unsafe AI use', 'Ransomware', 'Supplier risk', 'Alert overload'], center: 'One plan', does: ['Services', 'Raptor Eye'], right: ['Prevent', 'Monitor', 'Recover'], hot: 'Ransomware',
  },
  what: {
    title: 'A solution starts *with a question*',
    paragraphs: [
      'Security products are often sold by category. Real problems do not follow categories. Ransomware, for example, touches email, accounts, computers, backups and people at the same time.',
      'We therefore group what you need around the problem. You see which steps come first, what we deliver, which tools you can keep and how you will know that it works.',
    ],
    points: [
      { title: 'Secure AI', desc: 'Use AI tools and agents within safe limits.' },
      { title: 'Defend with AI', desc: 'Detect and respond faster than attackers.' },
      { title: 'By industry', desc: 'Risks and rules of your own sector.' },
      { title: 'Your tools', desc: 'We work with what you already have.' },
    ],
  },
  groups: [
    { title: 'Secure *AI*', sub: 'Know which AI is in use, limit what it can do and test it before others do.' },
    { title: 'Defend *with AI*', sub: 'Modern defence against fast attacks, with people in charge of the important decisions.' },
    { title: 'Solutions *by industry*', sub: 'The threats, systems and rules that matter in your sector.' },
  ],
  steps: {
    title: 'How a solution *takes shape*',
    items: [
      { title: 'Define', desc: 'We agree on the problem and on what success looks like.' },
      { title: 'Assess', desc: 'We look at your systems, tools and current controls.' },
      { title: 'Design', desc: 'You receive a plan with priorities, effort and price.' },
      { title: 'Implement', desc: 'We put it in place in stages, without long interruptions.' },
      { title: 'Prove', desc: 'We test the result and report in plain language.' },
    ],
  },
  compare: {
    title: 'Find *your starting point*',
    sub: 'Common questions and the page that answers them.',
    cols: ['Your question', 'Solution', 'First step'],
    rows: [
      ['Which AI tools do our people use, and with what data?', 'AI Detection & Response', 'Discovery of AI use'],
      ['Can our AI agent do something it should not?', 'Agent Security', 'Review of permissions'],
      ['What if a supplier is hacked?', 'Supply Chain Security', 'List of critical suppliers'],
      ['Our analysts drown in alerts. What now?', 'Agentic SOC Transformation', 'SOC maturity review'],
      ['Would we survive a ransomware attack?', 'Ransomware Protection', 'Readiness check and restore test'],
      ['We pay for Microsoft Defender. Is it set up well?', 'Defender Environment Protection', 'Configuration review'],
    ],
  },
  faqs: [
    { q: 'What is the difference between a service and a solution?', a: 'A service is one type of work, such as penetration testing. A solution brings several services and tools together to solve one problem, such as ransomware.' },
    { q: 'Do we need to replace our current security tools?', a: 'Usually not. We check what you have, use it properly and add only what is missing.' },
    { q: 'Our industry is not on the list. Can you help?', a: 'Yes. The basics are similar in every sector. Tell us about your systems and the rules you follow, and we will adapt the plan.' },
    { q: 'Can we start small?', a: 'Yes. Most solutions begin with a review or a pilot. You decide on the next stage when you have seen the results.' },
    { q: 'How do we measure success?', a: 'We agree on a few figures at the beginning, such as time to detect, number of open critical findings or restore time, and report on them regularly.' },
    { q: 'Is Raptor Eye part of every solution?', a: 'No. It is our own platform and fits many cases, but services such as assessments and tests work without it.' },
  ],
};
