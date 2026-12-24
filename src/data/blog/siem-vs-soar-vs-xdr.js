// /blogs/siem-vs-soar-vs-xdr
export default {
  slug: 'siem-vs-soar-vs-xdr',
  category: 'Security operations',
  date: '2026-12-22',
  title: 'SIEM, SOAR and XDR: which do you need?',
  metaTitle: 'SIEM vs SOAR vs XDR: Differences and When to Use | AbSol',
  metaDescription: 'SIEM, SOAR and XDR explained in plain language: what each one does, how they work together and which to choose first for your size and team.',
  keywords: ['SIEM vs SOAR vs XDR', 'difference between SIEM and XDR', 'what is SOAR', 'SIEM Saudi Arabia', 'XDR platform'],
  excerpt: 'Three abbreviations, one goal. A simple comparison with one attack seen through all three tools.',
  cover: { kind: 'layers', title: 'Three jobs, one incident', alt: 'SIEM collects and searches, XDR detects and links, SOAR responds', items: [{ t: 'SIEM', note: 'Collect, search, prove', s: 'info' }, { t: 'XDR', note: 'Detect and connect', s: 'med' }, { t: 'SOAR', note: 'Respond in fixed steps', s: 'ok' }, { t: 'People', note: 'Decide', s: 'high' }] },
  takeaways: ['SIEM collects logs, XDR detects attacks across systems and SOAR automates the response.', 'The categories are growing together, and many platforms offer all three.', 'Without people to look at the alerts, none of them will help much.'],
  sections: [
    { h: 'The short answer', blocks: [
      { table: { cols: ['', 'SIEM', 'XDR', 'SOAR'], rows: [['Stands for', 'Security information and event management', 'Extended detection and response', 'Security orchestration, automation and response'], ['Main job', 'Collect and search logs', 'Detect and link attack steps', 'Run response steps automatically'], ['Data', 'Almost any source', 'Mainly endpoint, identity, email, network and cloud', 'Alerts from other tools'], ['Strong point', 'Overview, history, audit evidence', 'Fast start, good detection', 'Saves time on repeated work'], ['Needs', 'Tuning and storage', 'Supported products', 'Clear processes']] } },
    ] },
    { h: 'One attack, three views', blocks: [
      'Imagine that an employee enters a password on a fake page. The attacker signs in, creates a forwarding rule in the mailbox and opens files in the cloud.',
      { list: ['**SIEM** holds the sign-in, mailbox and cloud logs. A rule finds the unusual combination, and you can search the past months for the same address.', '**XDR** joins the signals from email, identity and endpoint into one incident and shows the path of the attack.', '**SOAR** ends the session, resets the password, removes the rule and opens a ticket. An analyst approves the sensitive steps.'] },
    ] },
    { h: 'Which one should come first?', blocks: [
      '**A small company without a security team** should not begin with a tool. A managed service that brings the technology and the analysts is the better first step.',
      '**A medium-sized company** often gets quick results with XDR for endpoints, identities and email.',
      '**Regulated organisations** usually need a SIEM early, because they have to keep logs and show evidence.',
      '**Teams with many repeated alerts** benefit from SOAR once their processes are clear. Automating an unclear process only makes the confusion faster.',
    ] },
    { h: 'Mistakes that cost money', blocks: [
      { list: ['Connecting every log source on the first day', 'Buying automation before writing down the process', 'Forgetting the cost of storage and data volume', 'Paying for three products that do the same job', 'Planning the tool but not the people'] },
    ] },
    { h: 'Questions before you buy', blocks: [
      { steps: ['Which five attacks do we want to detect first?', 'Which log sources do we need for them?', 'Who looks at the alerts, including nights?', 'Where will the data be stored, and for how long?', 'What does it cost if our data volume doubles?', 'Can we take our data and rules with us?'] },
      { note: 'Ask for a trial with your own data. A demo with perfect sample data says little about daily work.' },
    ] },
    { h: 'How we combine them', blocks: [
      'Our platform [Raptor Eye](/services/raptor-eye) includes SIEM, SOAR and XDR in one console, and our analysts can operate it for you. To learn more about each part, read our pages on [next-gen SIEM](/platform/next-gen-siem), [agentic SOAR](/platform/agentic-soar) and [endpoint security](/platform/endpoint-security).',
    ] },
  ],
  faqs: [
    { q: 'Can XDR replace a SIEM?', a: 'Sometimes, if your main goal is detection and your products are supported. If you need long log storage, unusual sources or audit evidence, a SIEM is still useful.' },
    { q: 'What is the difference between EDR and XDR?', a: 'EDR watches endpoints such as laptops and servers. XDR adds further sources, for example email, identity, network and cloud.' },
    { q: 'Do we need all three?', a: 'You need the abilities, not necessarily three products. Many platforms and managed services combine them.' },
  ],
  sources: [{ label: 'MITRE ATT&CK', url: 'https://attack.mitre.org' }, { label: 'NIST SP 800-92, log management', url: 'https://csrc.nist.gov/pubs/sp/800/92/final' }],
  related: [{ label: 'Raptor Eye', href: '/services/raptor-eye' }, { label: 'Managed SOC services', href: '/soc-management' }],
};
