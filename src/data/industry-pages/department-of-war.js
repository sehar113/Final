// /solutions/department-of-war
// The menu label follows the client's navbar brief. The page speaks to defence organisations in general and makes no claim of US contracts or clearances.
export default {
  slug: 'department-of-war',
  navLabel: 'Department of War',
  quoteLabel: 'defence cybersecurity',
  metaTitle: 'Defence Cybersecurity: Department of War & Suppliers | AbSol',
  metaDescription: 'Cybersecurity for defence organisations and suppliers: isolated networks, controlled access, supply chain checks and preparation for NIST SP 800-171 and CMMC.',
  keywords: ['defence cybersecurity', 'defense cybersecurity', 'Department of War cybersecurity', 'air-gapped network security', 'CMMC readiness', 'NIST SP 800-171', 'defence supply chain security'],
  eyebrow: 'Solutions · Defence',
  title: 'Defence cybersecurity',
  titleAccent: 'for sensitive missions',
  lead: 'Protect information, networks and suppliers when failure is not an option.',
  intro: 'We support defence organisations and the companies that work with them: monitoring for isolated networks, strict access control, testing and help with the security standards in their contracts.',
  hero: { kind: 'layers', title: 'Isolated network, layer by layer', alt: 'Layers of protection around an isolated defence network, from the outer gateway to mission data', items: [{ t: 'Controlled gateway', note: 'Every transfer checked', s: 'info' }, { t: 'Verified people and devices', note: 'Two factors, known hardware', s: 'ok' }, { t: 'Internal monitoring', note: 'Runs without internet', s: 'ok' }, { t: 'Mission data', note: 'Need-to-know only', s: 'high' }] },
  what: {
    title: 'Security where *trust is limited*',
    paragraphs: [
      'Defence networks face determined attackers with time, money and patience. They also depend on hundreds of suppliers, from engineering offices to maintenance companies, and many of these are small firms.',
      'Our work covers both sides. For defence organisations we focus on isolated environments, monitoring and access. For suppliers we build the controls that contracts require and collect the evidence that goes with them.',
    ],
    points: [
      { title: 'Works offline', desc: 'Monitoring for closed and air-gapped networks.' }, { title: 'Need to know', desc: 'Access by role, task and time.' }, { title: 'Verified supply chain', desc: 'Checks on suppliers, software and devices.' }, { title: 'Discreet', desc: 'NDA first, with a small named team.' },
    ],
  },
  why: { title: 'What defence networks *are up against*', items: [
    { title: 'Espionage over the long term', desc: 'Attackers want designs, plans and communications. They prefer to stay unseen rather than cause damage.' },
    { title: 'Weak links among suppliers', desc: 'A small subcontractor can hold the same drawings as the prime contractor, with far less protection.' },
    { title: 'Isolation that leaks', desc: 'USB drives, maintenance laptops and temporary connections cross the gap that was meant to protect the network.' },
  ] },
  features: { title: 'Four areas *of support*', items: [
    { title: 'Monitoring for closed networks', desc: 'Raptor Eye can run fully on premises without an internet connection. Threat information arrives through a controlled import, and your own cleared staff can operate the platform.', points: ['On-premises SIEM, SOAR and log storage', 'Removable media and maintenance activity logged', 'Training for your own analysts'], link: { label: 'About Raptor Eye', href: '/services/raptor-eye' }, visual: { kind: 'alerts', title: 'Closed network events', items: [{ t: 'Unknown USB device', note: 'Maintenance room', s: 'high', tag: 'Blocked' }, { t: 'Login outside the shift', note: 'Engineer account', s: 'med', tag: 'Verify' }, { t: 'Threat data import', note: 'Checked and signed', s: 'ok', tag: 'Complete' }] } },
    { title: 'Strict identity and access', desc: 'We apply zero trust principles: no person or device is trusted because of its location. Privileged sessions are approved, limited in time and recorded.', points: ['Smart cards or security keys', 'Separate administrator workstations', 'Regular review of all access'], link: { label: 'About identity security', href: '/platform/identity-security' }, visual: { kind: 'playbook', title: 'Maintenance access', items: [{ t: 'Request linked to a work order', type: 'trigger' }, { t: 'Check person and device', type: 'action' }, { t: 'Duty officer approves', type: 'approval' }, { t: 'Two-hour recorded session', type: 'action' }, { t: 'Access removed', type: 'done' }] } },
    { title: 'Readiness for defence suppliers', desc: 'We compare your company with NIST SP 800-171, define where controlled information is kept, close the gaps and prepare the documents. The certification decision always belongs to the authorised body or the contracting authority.', points: ['Scope reduced to what is necessary', 'System security plan and action plan', 'Support before a self-assessment or audit'], link: { label: 'About compliance and GRC', href: '/cybersecurity-services/governance-risk-compliance' }, visual: { kind: 'meters', title: 'NIST SP 800-171 areas', items: [{ t: 'Access control', pct: 82, s: 'ok', tag: '18 of 22' }, { t: 'Awareness and training', pct: 100, s: 'ok', tag: '3 of 3' }, { t: 'Audit and accountability', pct: 44, s: 'high', tag: '4 of 9' }, { t: 'Incident response', pct: 67, s: 'med', tag: '2 of 3' }] } },
    { title: 'Device control and secure updates', desc: 'On an isolated network, every laptop, printer and USB drive is a possible bridge. We help you to list approved devices, block the rest and bring updates in through a checked path.', points: ['Approved hardware only, down to the USB port', 'Updates scanned and signed before import', 'Unknown devices isolated and reported'], link: { label: 'About endpoint security', href: '/platform/endpoint-security' }, visual: { kind: 'playbook', title: 'Update for a closed network', items: [{ t: 'New update published', type: 'trigger' }, { t: 'Check signature and scan', type: 'action' }, { t: 'Test on a separate system', type: 'action' }, { t: 'Security officer releases it', type: 'approval' }, { t: 'Installed and recorded', type: 'done' }] } },
  ] },
  steps: { title: 'A careful *way of working*', items: [
    { title: 'Clear the basics', desc: 'NDA, eligibility, locations and handling rules.' }, { title: 'Scope', desc: 'Networks, data types and contract requirements.' }, { title: 'Assess', desc: 'Controls, architecture and suppliers.' }, { title: 'Improve', desc: 'Fix gaps in order of mission risk.' }, { title: 'Sustain', desc: 'Exercises, reviews and training.' },
  ] },
  useCases: { title: 'Environments *we support*', items: [
    { title: 'Air-gapped networks', desc: 'Monitoring and updates without a direct connection.' }, { title: 'Engineering and design', desc: 'Protection for drawings, models and test results.' }, { title: 'Bases and facilities', desc: 'Building systems, cameras and access control.' }, { title: 'Manufacturers', desc: 'Office and production networks kept apart.' }, { title: 'Subcontractors', desc: 'Affordable controls for small teams.' }, { title: 'Field and mobile work', desc: 'Secure devices with remote lock and wipe.' },
  ] },
  delivery: { title: 'Ways *to begin*', text: 'Work with defence organisations may require local registration, clearances or approved staff. We check this with you before any commitment.', items: [
    { type: 'Service', title: 'Risk assessment', desc: 'Mission-focused view of the most important risks.', href: '/cybersecurity-services/risk-assessment' }, { type: 'Solution', title: 'Supply chain security', desc: 'Check suppliers, software and connections.', href: '/solutions/supply-chain-security' }, { type: 'Solution', title: 'Agentic adversary emulation', desc: 'Rehearse realistic attacks with your defenders.', href: '/solutions/agentic-adversary-emulation' }, { type: 'Service', title: 'VAPT', desc: 'Authorised testing under agreed rules.', href: '/vapt' },
  ] },
  compliance: { title: 'Standards in *defence work*', sub: 'Requirements change and differ by country and contract. Always check the current official text.', items: [
    { title: 'NCA ECC', desc: 'The baseline for Saudi government entities and critical infrastructure.' }, { title: 'NIST SP 800-171 Rev. 2', desc: 'Protection of controlled unclassified information at US defence contractors.' }, { title: 'CMMC', desc: 'US programme for contractors. Phase 2 was suspended in July 2026 pending review, while self-assessments stay in force.' }, { title: 'DFARS 252.204-7012', desc: 'US contract clause on safeguarding and on reporting cyber incidents.' },
  ] },
  terms: [
    { t: 'Air gap', d: 'A network with no direct connection to outside networks.' }, { t: 'CUI', d: 'Controlled unclassified information: sensitive, but not classified, US government data.' }, { t: 'Zero trust', d: 'Checking each request instead of trusting a network location.' }, { t: 'Prime contractor', d: 'The company that holds the main contract and manages subcontractors.' },
  ],
  faqs: [
    { q: 'Does Absolute Solutions work for the US Department of War?', a: 'This page describes how our services can support defence organisations and their suppliers. It does not claim a contract, clearance or endorsement by the US Department of War or by any other authority.' },
    { q: 'Is CMMC still required?', a: 'As far as we know at the time of writing (December 2026), Phase 1 self-assessments remain in force. Phase 2, which would have expanded third-party certification, was suspended in July 2026 while the programme is reviewed. DFARS duties and NIST SP 800-171 still apply. Check the official CMMC website before you act.' },
    { q: 'Can you certify us for CMMC?', a: 'No. We help you prepare. Where certification is required, it is carried out by an authorised assessment organisation.' },
    { q: 'Can Raptor Eye run in an air-gapped network?', a: 'Yes. It can be deployed on premises without internet access. Updates and threat data are imported through a process that you control.' },
    { q: 'Will your staff need security clearance?', a: 'That depends on the country, the site and the data. We clarify the rules first. In some cases your own cleared team operates the system, and we provide training and support.' },
    { q: 'We are a small supplier. Where should we start?', a: 'Find out what sensitive information you hold and where it is stored. Reducing that area makes every later step easier and cheaper.' },
  ],
};
