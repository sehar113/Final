// /services/platform-services
export default {
  slug: 'platform-services',
  navLabel: 'Platform Services',
  metaTitle: 'Security Platform Deployment, Tuning & Training | AbSol',
  metaDescription: 'Get full value from your security platform. We plan, deploy, connect and tune Raptor Eye and other SIEM, XDR and SOAR tools, then train your team to run them.',
  keywords: ['security platform deployment', 'SIEM implementation services', 'SIEM tuning', 'Raptor Eye deployment', 'SOC training', 'SOAR implementation Saudi Arabia'],
  eyebrow: 'Services · Professional Services',
  title: 'Platform services:',
  titleAccent: 'deployed, tuned and used well',
  lead: 'A security platform is only as good as its set-up. We help you get it right and keep it right.',
  intro: 'From the first design meeting to the day your team works alone, our engineers handle deployment, log sources, detection rules, automation and training for Raptor Eye and related tools.',
  hero: {
    kind: 'flow', title: 'Deployment plan', alt: 'Log sources from firewalls, servers, cloud and identity connected to the platform, which feeds alerts, playbooks and reports',
    left: ['Firewalls', 'Servers', 'Cloud', 'Identity'], center: 'Raptor Eye', does: ['Connect', 'Tune', 'Hand over'], right: ['Useful alerts', 'Playbooks', 'Reports'], hot: 'Useful alerts',
  },
  what: {
    title: 'What are *platform services?*',
    paragraphs: [
      'Platform services cover the practical work around a security platform: sizing, installation, log collection, detection tuning, automation, upgrades and training. They bridge the gap between buying a tool and benefiting from it.',
      'Many SIEM projects disappoint for the same reasons. Important logs are missing, default rules produce noise and nobody has time to adjust them. A planned roll-out with clear goals avoids most of this.',
    ],
    points: [
      { title: 'Plan', desc: 'Goals, sizing, hosting and order of work.' },
      { title: 'Deploy', desc: 'Install, connect and check each source.' },
      { title: 'Tune', desc: 'Fewer false alarms and better coverage.' },
      { title: 'Teach', desc: 'Hands-on training in Arabic or English.' },
    ],
  },
  why: {
    title: 'Signs that a platform *needs attention*',
    sub: 'If two of these sound familiar, a health check is worthwhile.',
    items: [
      { title: 'Hundreds of alerts, few answers', desc: 'Analysts close the same alert every morning, and real warnings are easy to miss.' },
      { title: 'Silent log sources', desc: 'A firewall stopped sending logs months ago and nobody noticed until an investigation.' },
      { title: 'Features nobody uses', desc: 'You pay for automation and reports, but the team still works from spreadsheets.' },
    ],
  },
  features: {
    title: 'Support for *every phase*',
    sub: 'Use us for a full project or only for the part that is stuck.',
    items: [
      {
        title: 'Design and deployment',
        desc: 'We size the platform, choose on-premises, cloud, hybrid or in-Kingdom hosting and install it in stages. Critical systems come first, so protection begins before the whole project ends.',
        points: ['Architecture document and sizing', 'High availability and backup of the platform', 'Agents and agentless collection'],
        link: { label: 'About Raptor Eye', href: '/services/raptor-eye' },
        visual: { kind: 'timeline', title: 'Staged roll-out', items: [{ time: 'Stage 1', t: 'Platform ready, directory connected', s: 'ok' }, { time: 'Stage 2', t: 'Servers and firewalls', s: 'ok' }, { time: 'Stage 3', t: 'Cloud and Microsoft 365', s: 'med' }, { time: 'Stage 4', t: 'Laptops at all branches', s: 'info' }, { time: 'Stage 5', t: 'Handover and training', s: 'info' }] },
      },
      {
        title: 'Log source onboarding',
        desc: 'We decide which logs are worth collecting, connect them and confirm that fields are read correctly. A monitor then warns you when a source goes quiet.',
        points: ['Priority list based on real attack scenarios', 'Custom parsers for local applications', 'Health alerts for silent sources'],
        link: { label: 'About data pipeline management', href: '/platform/data-pipeline-management' },
        visual: { kind: 'meters', title: 'Source health', items: [{ t: 'Directory servers', pct: 100, s: 'ok', tag: '4 of 4' }, { t: 'Firewalls', pct: 83, s: 'ok', tag: '10 of 12' }, { t: 'Business applications', pct: 45, s: 'med', tag: '5 of 11' }, { t: 'Branch switches', pct: 18, s: 'high', tag: '9 of 50' }] },
      },
      {
        title: 'Detection tuning and automation',
        desc: 'We review the alerts from the last weeks, remove the noise and add rules for the threats that matter to you. Repeated tasks become playbooks with an approval step wherever an action could affect users.',
        points: ['Coverage mapped to MITRE ATT&CK', 'Test events to prove that each rule works', 'Playbooks for the most common alerts'],
        link: { label: 'About agentic SOAR', href: '/platform/agentic-soar' },
        visual: { kind: 'alerts', title: 'Rules after tuning', items: [{ t: 'Failed logins, one user', note: 'Grouped, was 300 a day', s: 'ok', tag: 'Quieter' }, { t: 'New administrator added', note: 'Rule was missing', s: 'high', tag: 'Added' }, { t: 'Scanner activity', note: 'Your own tool', s: 'ok', tag: 'Excluded' }, { t: 'Large download at night', note: 'Threshold adjusted', s: 'med', tag: 'Improved' }] },
      },
      {
        title: 'Training and health checks',
        desc: 'Your analysts learn on your own data: how to search, investigate, tune a rule and write a report. After the project, regular health checks keep versions, storage and rules in good order.',
        points: ['Separate sessions for analysts, administrators and managers', 'Runbooks for daily and weekly tasks', 'Upgrade planning with a rollback'],
        visual: { kind: 'policy', title: 'Quarterly health check', items: [{ t: 'All sources reporting', tag: 'Passed', s: 'ok' }, { t: 'Storage for 12 months', tag: 'Watch', s: 'med' }, { t: 'Old user accounts removed', tag: 'Passed', s: 'ok' }, { t: 'Playbook tested this quarter', on: false, tag: 'To do', s: 'high' }] },
      },
    ],
  },
  steps: {
    title: 'How we *work together*',
    items: [
      { title: 'Goals', desc: 'Agree on what the platform must detect and report.' },
      { title: 'Design', desc: 'Sizing, hosting, access and the order of sources.' },
      { title: 'Build', desc: 'Install, connect and test in stages.' },
      { title: 'Tune', desc: 'Reduce noise and rehearse real scenarios.' },
      { title: 'Hand over', desc: 'Train, document and stay available.' },
    ],
  },
  deliverables: {
    title: 'A platform your team *can own*',
    listTitle: 'Project documents',
    list: ['Design document', 'Log source register', 'Detection rule list', 'ATT&CK coverage map', 'Tested playbooks', 'Administrator guide', 'Analyst runbooks', 'Training records'],
    cards: [
      { title: 'Acceptance tests', desc: 'We simulate agreed events and show that the right alert appears, so you sign off on results and not on installation.' },
      { title: 'No lock-in on knowledge', desc: 'Rules, parsers and settings are documented and belong to you.' },
    ],
  },
  useCases: {
    title: 'Where our engineers *can help*',
    items: [
      { title: 'New Raptor Eye deployment', desc: 'A complete roll-out, from design to handover.' },
      { title: 'Moving from another SIEM', desc: 'Transfer sources, rules and history in a controlled way.' },
      { title: 'A project that stalled', desc: 'Find out what is missing and finish it.' },
      { title: 'Building an in-house SOC', desc: 'Platform, processes and training for new analysts.' },
      { title: 'New sites or subsidiaries', desc: 'Add tenants, sources and roles without starting again.' },
      { title: 'Preparing for an audit', desc: 'Check retention, access and reports in advance.' },
    ],
  },
  delivery: {
    title: 'Run it yourself *or share the work*',
    text: 'After deployment you can operate the platform alone, let our SOC cover nights and weekends or hand over the daily work completely.',
    items: [
      { type: 'Raptor Eye', title: 'The platform', desc: 'Twelve modules, from SIEM and SOAR to identity and patching.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'SOC management', desc: 'Fully managed or co-managed monitoring.', href: '/soc-management' },
      { type: 'Solution', title: 'Agentic SOC transformation', desc: 'Modernise the way your analysts work.', href: '/solutions/agentic-soc-transformation' },
      { type: 'Solution', title: 'Defender environment protection', desc: 'Get more from Microsoft security tools.', href: '/solutions/defender-environment-protection' },
    ],
  },
  terms: [
    { t: 'Log source', d: 'Any system that sends events to the platform.' },
    { t: 'Parser', d: 'A rule that turns raw log text into searchable fields.' },
    { t: 'Tuning', d: 'Adjusting detection rules to fit your environment.' },
    { t: 'Runbook', d: 'Step-by-step instructions for a repeated task.' },
  ],
  faqs: [
    { q: 'Do you only work with Raptor Eye?', a: 'Raptor Eye is our own platform and the one we know best. We can also help with other SIEM, XDR and SOAR tools. Tell us what you use and we will confirm what we can support.' },
    { q: 'How long does a deployment take?', a: 'It depends on the number of sites, sources and approvals. We deploy in stages, so the first critical systems are monitored while the rest of the project continues.' },
    { q: 'Can the platform be hosted in Saudi Arabia?', a: 'Yes. Raptor Eye can run on your premises or be hosted in the Kingdom, as well as in the cloud or as a hybrid.' },
    { q: 'Do we need our own analysts?', a: 'No. You can use our SOC. If you want your own team, we train them and can cover the hours they do not work.' },
    { q: 'Can you connect an application that was built for us?', a: 'In most cases, yes. If it writes logs to a file, a database or an API, we can usually build a parser and useful alerts.' },
    { q: 'What does a health check include?', a: 'We review log sources, storage, versions, user access, alert quality and playbooks, then give you a short list of improvements in order of value.' },
  ],
};
