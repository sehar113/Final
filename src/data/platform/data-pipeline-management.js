// /platform/data-pipeline-management

export default {
  slug: 'data-pipeline-management',
  navLabel: 'Data Pipeline Management',
  metaTitle: 'Security Data Pipeline Management & Routing | AbSol',
  metaDescription: 'Security data pipeline management explained: collect, filter, normalise, enrich and route logs before they reach your SIEM, to cut cost and close blind spots.',
  keywords: ['security data pipeline', 'data pipeline management', 'security data pipeline platform', 'SIEM cost reduction', 'log filtering', 'log normalization', 'OCSF', 'telemetry pipeline'],
  eyebrow: 'Platform · Data Pipeline Management',
  title: 'Security data pipelines',
  titleAccent: 'for cleaner, cheaper logs',
  lead: 'Send the right data to the right place, in a form your tools can use.',
  intro: 'More logs do not mean more security. A data pipeline sits between your systems and your SIEM. It removes noise, puts events in order, adds context and decides where each one should be stored.',
  hero: {
    kind: 'flow', title: 'One pipeline, several destinations', alt: 'Logs from four sources processed by a pipeline and sent to a SIEM, low-cost archive and analytics store',
    left: ['Firewalls', 'Cloud logs', 'Endpoints', 'Apps'], center: 'Pipeline', does: ['Filter', 'Normalise', 'Enrich', 'Route'], right: ['SIEM', 'Archive', 'Analytics'], hot: 'SIEM',
  },
  what: {
    title: 'What is a *security data pipeline?*',
    paragraphs: [
      'A security data pipeline collects logs and events from your systems, processes them while they are moving and delivers them to one or more destinations. Common destinations are a SIEM for detection, a data lake for long-term search and a low-cost archive for compliance.',
      'Data pipeline management is the ongoing work around it: adding sources, repairing broken formats, watching for silent systems and deciding what is worth keeping. Products made for this are called security data pipeline platforms, or SDPP.',
    ],
    points: [
      { title: 'Collect', desc: 'Receive data through agents, syslog, APIs and message queues.' },
      { title: 'Refine', desc: 'Drop duplicates, remove empty fields and put events in one format.' },
      { title: 'Enrich', desc: 'Add asset owner, location, user role or threat intelligence.' },
      { title: 'Route', desc: 'Send each event to the place that suits its value and retention.' },
    ],
  },
  why: {
    title: 'Why the plumbing *matters*',
    sub: 'Detection, investigations and AI all depend on the data underneath.',
    items: [
      { title: 'SIEM bills follow volume', desc: 'Many products charge by the amount of data. Repeated, low-value events can use up a large part of the budget.' },
      { title: 'Broken logs hide attacks', desc: 'A changed format or a stopped collector rarely raises an alarm. You find out during an incident, when the evidence is missing.' },
      { title: 'Vendors hold your data', desc: 'When every source connects directly to one product, changing that product means rebuilding every connection.' },
    ],
  },
  features: {
    title: 'What a well-managed pipeline *does for you*',
    sub: 'Less waste, better detection and more freedom to change tools.',
    items: [
      {
        title: 'Reduce noise before you pay for it',
        desc: 'We study what each source sends and which detections or rules use it. Events with no security value are dropped or summarised. Useful but rarely needed data goes to cheaper storage.',
        points: ['Filters for duplicates and routine health messages', 'Summaries for high-volume network traffic', 'No change without checking detections and audit needs'],
        visual: { kind: 'meters', title: 'Daily volume by destination', items: [
          { t: 'Sent to SIEM', pct: 42, tag: 'High value', s: 'ok' },
          { t: 'Sent to archive', pct: 35, tag: 'Compliance', s: 'med' },
          { t: 'Summarised', pct: 15, tag: 'Network flows', s: 'med' },
          { t: 'Dropped', pct: 8, tag: 'No value', s: 'high' },
        ] },
      },
      {
        title: 'Normalise into one language',
        desc: 'One firewall writes “src”, another writes “source_ip”. Until these match, nobody can follow an address across systems. We map fields to a common structure, such as the Open Cybersecurity Schema Framework (OCSF), where it fits.',
        points: ['Consistent names for users, hosts and addresses', 'Correct time zones and time stamps', 'Parsing for custom and Arabic-language applications'],
        visual: { kind: 'search', title: 'Same user, three systems', query: 'user = "s.ahmed" across all sources', bars: [20, 32, 28, 40, 35, 30, 44, 38, 29, 33, 41, 36], items: [
          { t: 'Firewall: srcuser becomes user', note: 'Mapped', s: 'ok' }, { t: 'HR app: emp_login becomes user', note: 'Mapped', s: 'ok' }, { t: 'Old server: no time zone', note: 'Corrected', s: 'med' },
        ] },
      },
      {
        title: 'Add context while data moves',
        desc: 'An alert about 10.2.4.18 means little. An alert about the payroll server, owned by finance and rated critical, gets attention. Adding this early helps every tool that comes after.',
        points: ['Asset owner, criticality and location', 'Known malicious addresses and domains', 'Masking of personal data that is not needed'],
        visual: { kind: 'alerts', title: 'Event, before and after', items: [
          { t: 'Before: connection from 10.2.4.18', note: 'No context', s: 'info', tag: 'Raw' },
          { t: 'Asset: payroll server, critical', note: 'Added from asset list', s: 'med', tag: 'Enriched' },
          { t: 'Destination: known malicious', note: 'Added from threat feed', s: 'high', tag: 'Enriched' },
          { t: 'Employee ID field', note: 'Not needed for detection', s: 'ok', tag: 'Masked' },
        ] },
      },
      {
        title: 'Watch the health of your data',
        desc: 'A pipeline should tell you when something is wrong with it. We track volume, delay and format for each source and raise an alert when a system goes quiet or suddenly sends ten times more than usual.',
        points: ['Alerts for silent or delayed sources', 'Detection of format changes after an update', 'Buffering, so short outages do not lose events'],
        visual: { kind: 'timeline', title: 'Source health today', items: [
          { time: '07:00', t: 'All 38 sources reporting', s: 'ok' },
          { time: '11:20', t: 'VPN gateway stopped sending logs', s: 'high' },
          { time: '11:25', t: 'Engineer alerted, update changed the port', s: 'med' },
          { time: '11:48', t: 'Connection restored', s: 'ok' },
          { time: '11:52', t: 'Stored events delivered, no gap', s: 'ok' },
        ] },
      },
    ],
  },
  steps: {
    title: 'From log sprawl *to order*',
    items: [
      { title: 'Measure', desc: 'List every source with its volume, cost and purpose.' },
      { title: 'Decide', desc: 'Agree what detection, investigation and compliance each need.' },
      { title: 'Build', desc: 'Create routes and filters for the largest and most important sources first.' },
      { title: 'Verify', desc: 'Run old and new paths together and confirm that nothing important is lost.' },
      { title: 'Maintain', desc: 'Monitor health, add sources and review filters regularly.' },
    ],
  },
  useCases: {
    title: 'When a pipeline *pays off*',
    items: [
      { title: 'SIEM cost is out of control', desc: 'Lower the paid volume without losing the events your detections depend on.' },
      { title: 'Changing SIEM', desc: 'Send data to the old and new system at once, then switch when you are ready.' },
      { title: 'Long retention rules', desc: 'Keep years of logs in low-cost storage and bring back only what you need.' },
      { title: 'Several offices or countries', desc: 'Process data locally and share only what is permitted.' },
      { title: 'Preparing for AI', desc: 'Give AI tools consistent, labelled data, so their answers are more reliable.' },
      { title: 'Protecting personal data', desc: 'Mask or remove identifiers before logs reach shared platforms.' },
    ],
  },
  compare: {
    title: 'Pipeline vs SIEM *vs data lake*',
    sub: 'They are parts of one design, not competitors.',
    cols: ['', 'Security data pipeline', 'SIEM', 'Data lake'],
    rows: [
      ['Main job', 'Process and route data in motion', 'Detect, alert and investigate', 'Store large volumes for later use'],
      ['Keeps data', 'Briefly, as a buffer', 'Weeks to months, fast to search', 'Months to years, at low cost'],
      ['Used by', 'Security and platform engineers', 'SOC analysts', 'Data teams, hunters, auditors'],
      ['Without it', 'Noise and lock-in grow', 'Nobody sees the attack', 'Long history becomes too expensive'],
    ],
  },
  delivery: {
    title: 'Good data, *then good detection*',
    text: 'Raptor Eye collects and normalises logs as part of its SIEM. For larger or mixed environments, we design a separate pipeline in front of it, or in front of the SIEM you already use.',
    items: [
      { type: 'Raptor Eye', title: 'Log collection and normalisation', desc: '50+ source types gathered with or without an agent and converted to one format.', href: '/services/raptor-eye' },
      { type: 'Service', title: 'SOC management', desc: 'Use-case tuning and source onboarding as part of the monthly service.', href: '/soc-management' },
      { type: 'Platform', title: 'Next-gen SIEM', desc: 'Where the refined data becomes detections and reports.', href: '/platform/next-gen-siem' },
      { type: 'Project', title: 'Pipeline design and set-up', desc: 'Log review, routing plan and tool selection for complex environments. Scope agreed first.' },
    ],
  },
  compliance: {
    title: 'Keep what you must, *protect what you keep*',
    items: [
      { title: 'NCA ECC', desc: 'Supports log collection and retention requirements. We check every filter against them before it goes live.' },
      { title: 'SAMA CSF', desc: 'Helps maintain complete and protected event records.' },
      { title: 'PDPL', desc: 'Supports data minimisation by masking personal details that monitoring does not need.' },
      { title: 'PCI DSS', desc: 'Keeps required audit logs available while other data moves to cheaper storage.' },
    ],
  },
  terms: [
    { t: 'Telemetry', d: 'Data that systems send about their activity, such as logs, metrics and traces.' },
    { t: 'Normalisation', d: 'Converting different log formats into one consistent structure.' },
    { t: 'OCSF', d: 'Open Cybersecurity Schema Framework: a shared, open format for security events.' },
    { t: 'Parsing', d: 'Splitting a raw log line into useful fields.' },
    { t: 'Data tiering', d: 'Storing data in faster or cheaper places according to how often it is used.' },
    { t: 'SDPP', d: 'Security data pipeline platform: a product that collects, processes and routes security data.' },
  ],
  faqs: [
    { q: 'What is security data pipeline management?', a: 'It is the work of collecting, cleaning, enriching and routing security logs before they are stored, and of keeping those flows healthy as systems change.' },
    { q: 'Can a data pipeline reduce our SIEM costs?', a: 'Often, yes, when pricing depends on data volume. The saving varies with your sources and contract, so we measure your current volumes before giving an estimate.' },
    { q: 'Is it risky to filter logs?', a: 'It can be if done without care. We check each filter against your detections, investigations and legal retention, and send doubtful data to a low-cost archive instead of deleting it.' },
    { q: 'Do small organisations need a separate pipeline?', a: 'Usually not. The collection and normalisation built into a SIEM such as Raptor Eye is enough. A separate pipeline helps with high volumes, several destinations or a SIEM migration.' },
    { q: 'What is OCSF and do we need it?', a: 'OCSF is an open format for security events supported by many vendors. It is not required, but it makes it easier to combine tools and change them later.' },
    { q: 'Can you work with the SIEM we already have?', a: 'Yes. A pipeline can feed most SIEM products, and our team can also operate a SIEM that you own.' },
    { q: 'How do we know that no logs are being lost?', a: 'We compare counts at each stage, keep a buffer for outages and raise an alert when a source is silent or delayed.' },
  ],
};
