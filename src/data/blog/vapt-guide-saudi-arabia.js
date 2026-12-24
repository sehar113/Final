// /blogs/vapt-guide-saudi-arabia
export default {
  slug: 'vapt-guide-saudi-arabia',
  category: 'Security testing',
  date: '2026-12-22',
  title: 'VAPT in Saudi Arabia: a buyer’s guide',
  metaTitle: 'VAPT in Saudi Arabia: Scope, Cost and Choosing | AbSol',
  metaDescription: 'What VAPT means, how a vulnerability assessment differs from a penetration test, what drives the cost and how to choose a testing company in Saudi Arabia.',
  keywords: ['VAPT Saudi Arabia', 'penetration testing Saudi Arabia', 'VAPT cost', 'vulnerability assessment vs penetration testing', 'VAPT company Riyadh'],
  excerpt: 'What you should get for your money, which questions to ask before you sign, and how to prepare so that the test is worth it.',
  cover: { kind: 'alerts', title: 'Test report, page 1', alt: 'Example findings from a security test with priorities', items: [{ t: 'Customer can open another invoice', note: 'Web portal', s: 'high', tag: 'Critical' }, { t: 'Outdated VPN software', note: 'Branch office', s: 'med', tag: 'High' }, { t: 'Login protection', note: 'No weakness found', s: 'ok', tag: 'Good' }] },
  takeaways: ['A scan lists possible weaknesses. A penetration test shows what an attacker could really do with them.', 'The price follows the scope: number of systems, roles and depth.', 'A good offer always includes a retest and a report that both managers and engineers can use.'],
  sections: [
    { h: 'What does VAPT mean?', blocks: [
      'VAPT stands for vulnerability assessment and penetration testing. The two belong together, but they answer different questions.',
      '**A vulnerability assessment** looks widely. Tools and people check many systems for known weaknesses, such as missing updates or unsafe settings. **A penetration test** looks deeply. A tester combines weaknesses, tries to get in and shows the effect on your business.',
      { table: { cols: ['', 'Vulnerability assessment', 'Penetration test'], rows: [['Question', 'Where could we be weak?', 'What could an attacker achieve?'], ['Method', 'Mostly automated, checked by people', 'Mostly manual, supported by tools'], ['Good rhythm', 'Monthly or quarterly', 'Yearly and after major changes'], ['Result', 'Ranked list of weaknesses', 'Proven attack paths with evidence']] } },
    ] },
    { h: 'When do you need a test?', blocks: [
      'Rules are one reason. Frameworks such as the NCA Essential Cybersecurity Controls, the SAMA Cyber Security Framework and PCI DSS ask organisations to check their systems regularly. Other good moments are:',
      { list: ['before a new website, app or API goes live', 'after a move to the cloud or a new office network', 'when a large customer asks for proof of security', 'after an incident, to make sure that the way in is closed'] },
    ] },
    { h: 'What drives the cost?', blocks: [
      'There is no honest flat price for “a VAPT”. A small website with one type of user takes far less time than a banking app with ten roles and forty interfaces. Four things matter most:',
      { list: ['**Size:** number of IP addresses, applications, screens and API functions', '**Roles:** each type of user needs its own tests', '**Depth:** a test without any information takes longer than one with accounts and documents', '**Conditions:** night work, on-site work or special reports'] },
      { note: 'Be careful with very low offers. If the price covers only a few hours, you will probably receive the output of a scanner with a new cover page.' },
    ] },
    { h: 'Seven questions to ask a testing company', blocks: [
      { steps: ['Who will do the work, and what experience do they have?', 'How much of the test is manual?', 'May we see a sample report?', 'Is a retest included, and until when?', 'How do you protect our data and the findings?', 'What happens if you find something critical on day one?', 'How do you make sure that our systems stay available?'] },
      'Serious testers answer these questions gladly. They will also ask you many questions of their own, because a clear scope protects both sides.',
    ] },
    { h: 'How to prepare', blocks: [
      'Good preparation gives testers more time for real work. Choose the systems that matter most, name a contact person, prepare test accounts for each role and check that backups are up to date. Tell your hosting provider and your SOC, unless you want to test how they react.',
      'Written permission is essential. Testing systems without the consent of the owner is illegal, so the scope must also cover systems hosted by others.',
    ] },
    { h: 'What to do with the report', blocks: [
      'Start with findings that can be reached from the internet and lead to sensitive data. Give each one an owner and a date. Then use the retest to confirm that the fixes work. Finally, look for the pattern behind the findings: if five of them come from missing updates, the update process is the real problem.',
      'Our [VAPT service in Saudi Arabia](/vapt) covers web and mobile applications, APIs, networks, cloud and Microsoft 365. If you already have a long list of open findings, the [AI Vulnerability Remediation Program](/services/ai-vulnerability-remediation) helps you to close them.',
    ] },
  ],
  faqs: [
    { q: 'How long does a VAPT take?', a: 'A small application often takes one to two weeks including the report. Larger environments take longer. The scope decides.' },
    { q: 'Can a penetration test interrupt our business?', a: 'The risk is small when the test is planned well. Dangerous checks are agreed in advance, done at quiet times or performed on a test system.' },
    { q: 'How often should we test?', a: 'At least once a year for important systems and after major changes. Vulnerability scans should run much more often.' },
  ],
  sources: [{ label: 'National Cybersecurity Authority (NCA)', url: 'https://nca.gov.sa' }, { label: 'SAMA Rulebook', url: 'https://rulebook.sama.gov.sa' }, { label: 'OWASP Web Security Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/' }],
  related: [{ label: 'VAPT services in Saudi Arabia', href: '/vapt' }, { label: 'Risk assessment', href: '/cybersecurity-services/risk-assessment' }],
};
