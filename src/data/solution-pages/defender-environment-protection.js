// /solutions/defender-environment-protection
export default {
  slug: 'defender-environment-protection',
  navLabel: 'Defender Environment Protection',
  quoteLabel: 'your Microsoft Defender set-up',
  metaTitle: 'Microsoft Defender Hardening & Managed Monitoring | AbSol',
  metaDescription: 'Get more from the Microsoft Defender you already own. We review settings, harden policies, close coverage gaps and watch the alerts around the clock.',
  keywords: ['Microsoft Defender hardening', 'Defender for Endpoint configuration', 'managed Microsoft Defender', 'attack surface reduction rules', 'Microsoft Defender XDR monitoring', 'Microsoft 365 security Saudi Arabia'],
  eyebrow: 'Solutions · Defend with AI',
  title: 'Microsoft Defender,',
  titleAccent: 'set up properly and watched',
  lead: 'You may already own strong protection. The question is whether it is switched on and whether anyone is looking.',
  intro: 'We check your Microsoft Defender environment, tighten the settings, fill the gaps and connect the alerts to analysts who respond day and night.',
  hero: {
    kind: 'policy', title: 'Defender settings review', alt: 'Review of Microsoft Defender settings showing two areas that need work',
    items: [{ t: 'Tamper protection', tag: 'On', s: 'ok' }, { t: 'Attack surface reduction rules', tag: 'Audit only', s: 'med' }, { t: 'All servers onboarded', on: false, tag: '14 missing', s: 'high' }, { t: 'Alerts reviewed at night', on: false, tag: 'Nobody', s: 'high' }],
  },
  what: {
    title: 'What does it *include?*',
    paragraphs: [
      'Microsoft Defender is a family of security products for devices, email, identities and cloud applications. Many organisations have some of them through a Microsoft 365 licence and use only the default settings.',
      'Defender environment protection means two things. First, we configure what you own so that it does its job. Second, we add what it cannot do alone: visibility of other systems, tuning for your business and people who act on alerts.',
    ],
    points: [
      { title: 'Review', desc: 'Licences, coverage, policies and exclusions.' },
      { title: 'Harden', desc: 'Stronger settings, introduced in stages.' },
      { title: 'Connect', desc: 'Defender alerts next to your other logs.' },
      { title: 'Respond', desc: 'Analysts who investigate and act.' },
    ],
  },
  why: {
    title: 'Common gaps *we find*',
    sub: 'The product is rarely the problem. The set-up usually is.',
    items: [
      { title: 'Devices without protection', desc: 'Servers, Macs, Linux machines and old computers are often missing from the console.' },
      { title: 'Rules left in test mode', desc: 'Attack surface reduction rules can run in audit mode, where they only record. Without a follow-up they never block anything.' },
      { title: 'Too many exclusions', desc: 'Folders excluded years ago for one application are now a safe place for an attacker to hide.' },
    ],
  },
  features: {
    title: 'From licence to *real protection*',
    sub: 'Use the whole package or only the part you need.',
    items: [
      {
        title: 'Configuration review',
        desc: 'We compare your environment with Microsoft’s recommendations and with common attack methods. You get a ranked list that explains each change, its benefit and its possible side effects.',
        points: ['Licence check: what you own and what you use', 'Device coverage and health', 'Exclusions, roles and alert rules'],
        visual: { kind: 'meters', title: 'Coverage by device type', items: [{ t: 'Windows laptops', pct: 97, s: 'ok', tag: '97%' }, { t: 'Windows servers', pct: 74, s: 'med', tag: '74%' }, { t: 'macOS', pct: 40, s: 'high', tag: '40%' }, { t: 'Linux servers', pct: 15, s: 'high', tag: '15%' }] },
      },
      {
        title: 'Staged hardening',
        desc: 'Strong settings can stop old applications from working, so we go step by step: test, a small pilot group, then everyone. Tamper protection helps to prevent attackers from switching protection off.',
        points: ['Attack surface reduction from audit to block', 'Web, network and device control policies', 'Separate policies for servers'],
        visual: { kind: 'timeline', title: 'Rule roll-out', items: [{ time: 'Week 1', t: 'Audit mode on all devices', s: 'info' }, { time: 'Week 3', t: 'Two applications need an exception', s: 'med' }, { time: 'Week 4', t: 'Block mode for the pilot group', s: 'ok' }, { time: 'Week 6', t: 'Block mode for all laptops', s: 'ok' }] },
      },
      {
        title: 'Email and identity protection',
        desc: 'Defender works best when Microsoft 365 and Entra ID are configured well too. We review anti-phishing policies, conditional access, administrator roles and old sign-in methods.',
        points: ['Protection against impersonation', 'MFA and conditional access rules', 'App permissions and mailbox forwarding'],
        link: { label: 'About SaaS security', href: '/platform/saas-security' },
        visual: { kind: 'alerts', title: 'Microsoft 365 findings', items: [{ t: '9 global administrators', note: 'Reduce to a small number', s: 'high', tag: 'High' }, { t: 'Old sign-in method allowed', note: 'Bypasses MFA', s: 'high', tag: 'High' }, { t: 'External forwarding enabled', note: 'Limit to approved cases', s: 'med', tag: 'Medium' }, { t: 'Safe Links policy', note: 'Applies to all users', s: 'ok', tag: 'Good' }] },
      },
      {
        title: 'Monitoring together with other sources',
        desc: 'Attackers also use firewalls, business applications and other clouds. We bring Defender alerts into Raptor Eye, link them with those sources and let our SOC handle the response you have approved.',
        points: ['One case from several alerts', '24/7 review by analysts', 'Isolation and account actions by agreement'],
        link: { label: 'About SOC management', href: '/soc-management' },
        visual: { kind: 'flow', title: 'Defender plus the rest', left: ['Defender', 'Firewall', 'ERP logs', 'AWS'], center: 'Raptor Eye', does: ['Link', 'Rank'], right: ['SOC analyst', 'Playbook', 'Report'], hot: 'Defender' },
      },
    ],
  },
  steps: {
    title: 'How we *improve it*',
    items: [
      { title: 'Connect', desc: 'Read-only access for the review.' },
      { title: 'Review', desc: 'Compare settings, coverage and licences.' },
      { title: 'Plan', desc: 'Agree on changes and the pilot group.' },
      { title: 'Harden', desc: 'Roll out in stages and watch for side effects.' },
      { title: 'Watch', desc: 'Monitor alerts and review settings each quarter.' },
    ],
  },
  useCases: {
    title: 'When this *makes sense*',
    items: [
      { title: 'You have Microsoft 365 E3, E5 or Business Premium', desc: 'Find out which security features are included in your plan.' },
      { title: 'You are leaving another antivirus', desc: 'Move without a gap in protection.' },
      { title: 'Alerts are piling up', desc: 'Tune them and let our analysts help.' },
      { title: 'You have mixed systems', desc: 'Cover Mac, Linux and older servers too.' },
      { title: 'You were attacked recently', desc: 'Check why Defender did not stop it.' },
      { title: 'Your insurer or auditor asks', desc: 'Show evidence of settings and monitoring.' },
    ],
  },
  compare: {
    title: 'Default, hardened *or managed*',
    cols: ['', 'Default set-up', 'Hardened', 'Hardened and managed'],
    rows: [
      ['Known malware', 'Blocked', 'Blocked', 'Blocked'],
      ['Misuse of normal tools', 'Often allowed', 'Restricted', 'Restricted and investigated'],
      ['Coverage gaps', 'Unknown', 'Found and closed', 'Checked continuously'],
      ['Alerts at night', 'Wait until morning', 'Wait until morning', 'Reviewed 24/7'],
      ['Other systems', 'Separate', 'Separate', 'Linked in one view'],
    ],
  },
  delivery: {
    title: 'Work *we can take over*',
    text: 'We begin with what you already own and will tell you when your present licence is enough.',
    items: [
      { type: 'Service', title: 'VAPT', desc: 'Includes a Microsoft 365 security assessment.', href: '/vapt' },
      { type: 'Service', title: 'Platform services', desc: 'Deployment, tuning and training.', href: '/services/platform-services' },
      { type: 'Raptor Eye', title: 'SIEM and SOAR', desc: 'Combine Defender with your other sources.', href: '/services/raptor-eye' },
      { type: 'Project', title: 'Defender configuration review', desc: 'A fixed-scope check with a ranked list of changes.' },
    ],
  },
  terms: [
    { t: 'ASR rules', d: 'Attack surface reduction rules: they block risky behaviour, such as Office starting other programs.' },
    { t: 'Tamper protection', d: 'Prevents important security settings from being changed without approval.' },
    { t: 'Conditional access', d: 'Rules that decide who may sign in, from where and with which device.' },
    { t: 'Exclusion', d: 'A file or folder that security scans will skip.' },
  ],
  faqs: [
    { q: 'Is Microsoft Defender good enough for a business?', a: 'It can be very effective when it covers all devices, uses strong settings and someone reviews the alerts. The default set-up alone leaves gaps.' },
    { q: 'Do we need an E5 licence?', a: 'Not necessarily. Many useful protections are part of other plans, and they change over time. We check your current licence first and then explain what an upgrade would add.' },
    { q: 'Will hardening break our applications?', a: 'That is why we start in audit mode and with a pilot group. Problems show up in the reports before anything is blocked for everyone.' },
    { q: 'Can your SOC work directly with our Defender alerts?', a: 'Yes. We connect through roles that you control and agree on the actions we may take. You can see and withdraw this access at any time.' },
    { q: 'Is this service provided by Microsoft?', a: 'No. Absolute Solutions provides the review, configuration and monitoring. Microsoft and Microsoft Defender are trademarks of Microsoft Corporation.' },
    { q: 'Can we use Raptor Eye and Defender together?', a: 'Yes. Defender protects the device and Raptor Eye connects its alerts with network, cloud, identity and application events.' },
  ],
};
