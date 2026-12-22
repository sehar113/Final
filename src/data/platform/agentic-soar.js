// /platform/agentic-soar

export default {
  slug: 'agentic-soar',
  navLabel: 'Agentic SOAR',
  metaTitle: 'Agentic SOAR: AI-Driven Security Automation | AbSol',
  metaDescription: 'Agentic SOAR explained: how AI agents and playbooks work together to investigate and contain threats, with human approval, audit logs and clear limits.',
  keywords: ['agentic SOAR', 'SOAR', 'security orchestration automation and response', 'SOAR playbooks', 'security automation', 'incident response automation', 'agentic SOC'],
  eyebrow: 'Platform · Agentic SOAR',
  title: 'Agentic SOAR with',
  titleAccent: 'people in control',
  lead: 'Automate the routine steps, let AI gather the facts and keep the big decisions with a person.',
  intro: 'Every incident involves the same small jobs: look up an address, check a file, open a ticket, disable an account. We automate them in Raptor Eye, so analysts spend their time on judgement.',
  hero: {
    kind: 'playbook', title: 'Playbook: suspicious email', alt: 'Automated response workflow with an approval step before a mailbox password is reset',
    items: [
      { t: 'Employee reports an email', type: 'trigger' },
      { t: 'Links and attachment analysed', type: 'action' },
      { t: 'Evidence summarised, next step suggested', type: 'ai' },
      { t: 'Reset the mailbox password?', type: 'approval' },
      { t: 'Email removed from 14 other inboxes', type: 'done' },
    ],
  },
  what: {
    title: 'What is *agentic SOAR?*',
    paragraphs: [
      'SOAR stands for security orchestration, automation and response. It connects your security tools and runs playbooks, which are step-by-step workflows that investigate and contain a threat in the same way every time.',
      'Agentic SOAR adds AI agents to that model. A classic playbook follows a fixed path. An agent can read an alert, decide which question to ask next, gather evidence from several tools and suggest a response. Fixed playbooks still handle the actions that must be exact, and people approve the ones that matter.',
    ],
    points: [
      { title: 'Orchestration', desc: 'Connects firewalls, identity, endpoint, email and ticketing tools.' },
      { title: 'Automation', desc: 'Runs repeatable steps in the same way, day or night.' },
      { title: 'AI agents', desc: 'Handle steps that need reading, comparing and summarising.' },
      { title: 'Case management', desc: 'Keeps evidence, decisions and tasks together for each incident.' },
    ],
  },
  why: {
    title: 'Why manual response *is too slow*',
    sub: 'Attackers automate. Copying details between browser tabs is no answer to that.',
    items: [
      { title: 'Minutes matter', desc: 'An attacker with a working account can reach other systems quickly. Waiting for someone to find the right console gives them time.' },
      { title: 'Repetition wears people out', desc: 'Skilled analysts lose hours to lookups and ticket updates. Tired people miss things and leave.' },
      { title: 'Everyone does it differently', desc: 'Without a playbook, the response depends on who is on shift, and there is no clean record afterwards.' },
    ],
  },
  features: {
    title: 'How automation works *in Raptor Eye*',
    sub: 'Playbooks, analysis and case management, linked to the alerts in the SIEM.',
    items: [
      {
        title: 'Playbooks for the incidents you really have',
        desc: 'We begin with a few common cases, such as phishing, malware on a device, a suspicious login or a leaked password. Each playbook is written with your team, tested and improved after use.',
        points: ['Visual workflows built with Shuffle', 'Branches for severity, asset and working hours', 'Tested safely before going live'],
        visual: { kind: 'playbook', title: 'Playbook: unusual login', items: [
          { t: 'Login from a new country', type: 'trigger' },
          { t: 'Check device, travel record and recent alerts', type: 'action' },
          { t: 'Message the user to confirm', type: 'action' },
          { t: 'No reply: end the session', type: 'action' },
          { t: 'Case closed with a full record', type: 'done' },
        ] },
      },
      {
        title: 'Automatic evidence gathering',
        desc: 'When a case opens, the facts are already there. Files and addresses are checked against threat intelligence, the user and device are identified, and similar past cases are listed.',
        points: ['Indicator analysis with Cortex and MISP', 'User, device and owner added to the case', 'Related alerts grouped to avoid duplicate work'],
        visual: { kind: 'flow', title: 'Case enrichment', left: ['Threat feeds', 'Asset list', 'Past cases'], center: 'Open case', does: ['Collect', 'Compare', 'Summarise'], right: ['Severity', 'Owner', 'Next step'], hot: 'Next step' },
      },
      {
        title: 'Clear limits on what runs by itself',
        desc: 'Automation should never surprise you. Together we sort actions into three groups: always automatic, automatic outside working hours, and only with approval. AI suggestions follow the same limits as people do.',
        points: ['Approval steps for sensitive actions', 'Excluded systems, such as production servers', 'A quick way to pause or reverse an action'],
        visual: { kind: 'policy', title: 'Action limits', items: [
          { t: 'Block a known malicious address', on: true, tag: 'Automatic', s: 'ok' },
          { t: 'Isolate an employee laptop', on: true, tag: 'Automatic', s: 'ok' },
          { t: 'Disable a director’s account', on: true, tag: 'Ask first', s: 'med' },
          { t: 'Shut down a production server', on: false, tag: 'Never', s: 'high' },
        ] },
      },
      {
        title: 'Every step on the record',
        desc: 'Each action is logged with its time, reason and approver, whether a person or a playbook carried it out. That record supports audits, lessons learned and honest reporting to management.',
        points: ['Case management with TheHive', 'Audit trail for automated and AI-assisted steps', 'Measures such as time to detect and time to contain'],
        link: { label: 'Incident response services', href: '/cybersecurity-services/digital-forensics-incident-response' },
        visual: { kind: 'timeline', title: 'Case 1187: audit trail', items: [
          { time: '10:02', t: 'Case opened from SIEM alert', s: 'info' },
          { time: '10:02', t: 'Playbook checked 3 links, 1 malicious', s: 'high' },
          { time: '10:04', t: 'Analyst approved the password reset', s: 'med' },
          { time: '10:05', t: 'Password reset and sessions closed', s: 'ok' },
          { time: '10:20', t: 'User informed, case closed', s: 'ok' },
        ] },
      },
    ],
  },
  steps: {
    title: 'Automate *one step at a time*',
    items: [
      { title: 'Choose', desc: 'Pick two or three frequent incidents that take up the most analyst time.' },
      { title: 'Write down', desc: 'Record how your best analyst handles them today.' },
      { title: 'Automate lookups', desc: 'Begin with steps that only read information and change nothing.' },
      { title: 'Add actions', desc: 'Introduce containment with approvals, then relax them where trust is earned.' },
      { title: 'Measure', desc: 'Compare response times and errors, and retire playbooks that do not help.' },
    ],
  },
  useCases: {
    title: 'Good first *automation projects*',
    items: [
      { title: 'Phishing reports', desc: 'Analyse links and files, remove matching emails and reply to the person who reported it.' },
      { title: 'Malware on a device', desc: 'Isolate the device, collect evidence and search for the same file elsewhere.' },
      { title: 'Leaked passwords', desc: 'Force a reset, end sessions and check recent sign-ins.' },
      { title: 'New threat indicators', desc: 'Search past logs and add blocks as soon as an advisory arrives.' },
      { title: 'Critical vulnerabilities', desc: 'Find affected systems, notify the owners and track the fix.' },
      { title: 'Staff leaving', desc: 'Remove access across systems on the agreed date and record it.' },
    ],
  },
  compare: {
    title: 'Traditional SOAR *vs agentic SOAR*',
    sub: 'The best results come from using both together.',
    cols: ['', 'Traditional SOAR', 'Agentic SOAR'],
    rows: [
      ['How it decides', 'Follows a path written in advance', 'Chooses the next step from the evidence, within limits'],
      ['Best at', 'Known, repeatable incidents', 'Varied alerts that need reading and comparison'],
      ['When something unexpected happens', 'Stops or fails', 'Can try another approach or ask a person'],
      ['Result', 'Same steps every time', 'May differ, so it needs logging and review'],
      ['Main risk', 'Playbooks go out of date', 'A wrong conclusion that sounds convincing'],
      ['Sensible use', 'Containment and changes', 'Investigation, summaries and suggestions'],
    ],
  },
  delivery: {
    title: 'Automation built with *working analysts*',
    text: 'Our SOC uses playbooks every day, so we know which ones save time and which cause trouble. AI-assisted steps are added gradually, and only where you want them.',
    items: [
      { type: 'Raptor Eye', title: 'SOAR module', desc: 'Case management with TheHive, analysis with Cortex and playbooks with Shuffle.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'SOC management', desc: 'Our analysts run the playbooks and handle the decisions 24/7.', href: '/soc-management' },
      { type: 'Service', title: 'Incident response and forensics', desc: 'Senior help for incidents that go beyond a playbook.', href: '/cybersecurity-services/digital-forensics-incident-response' },
      { type: 'Project', title: 'Custom playbooks and integrations', desc: 'Connections to your own tools, and AI-assisted steps where suitable. Scope agreed first.' },
    ],
  },
  compliance: {
    title: 'Incident handling you *can demonstrate*',
    items: [
      { title: 'NCA ECC', desc: 'Supports incident and threat management controls with defined steps and records.' },
      { title: 'SAMA CSF', desc: 'Shows consistent incident handling, escalation and follow-up.' },
      { title: 'ISO/IEC 27001:2022', desc: 'Supports controls on incident response and collection of evidence.' },
      { title: 'NIST SP 800-61', desc: 'Playbooks can follow this widely used incident response guidance.' },
    ],
  },
  terms: [
    { t: 'SOAR', d: 'Security orchestration, automation and response: connecting tools and automating incident handling.' },
    { t: 'Playbook', d: 'A written or automated set of steps for one type of incident.' },
    { t: 'Orchestration', d: 'Making separate tools work together in one workflow.' },
    { t: 'Human in the loop', d: 'A person must approve certain steps before they happen.' },
    { t: 'Enrichment', d: 'Adding context to an alert, such as who owns the device or whether an address is known to be harmful.' },
    { t: 'MTTR', d: 'Mean time to respond (or resolve): the average time taken to deal with an incident.' },
  ],
  faqs: [
    { q: 'What is the difference between SOAR and agentic SOAR?', a: 'SOAR runs fixed playbooks. Agentic SOAR adds AI agents that can decide which information to collect next and suggest actions. Fixed playbooks and human approval still control what actually changes in your systems.' },
    { q: 'Is SOAR dead?', a: 'The need for automation is growing. What is fading is SOAR as a separate, hard-to-maintain product. It is now more often part of a SIEM or security operations platform, as it is in Raptor Eye.' },
    { q: 'Will automation replace our analysts?', a: 'No. It removes repeated lookups and data entry. People are still needed to judge unusual cases, talk to the business and approve serious actions.' },
    { q: 'Could an automated action disrupt our business?', a: 'It could if set up carelessly. We exclude critical systems, require approval for sensitive steps, test each playbook and make sure actions can be reversed.' },
    { q: 'Do we need a SIEM before SOAR?', a: 'You need a reliable source of alerts, and a SIEM is the most common. In Raptor Eye the two are connected from the start.' },
    { q: 'Which tools can be connected?', a: 'Raptor Eye works with more than 30 tools, including Microsoft 365, Active Directory, Slack, Teams, VirusTotal and several firewalls. Others can usually be connected if they offer an API.' },
    { q: 'How soon will we see a benefit?', a: 'The first playbooks usually help quickly, because they remove the most repeated work. We measure handling time before and after, so you can judge it with your own figures.' },
  ],
};
