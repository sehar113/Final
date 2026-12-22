// /solutions/education
export default {
  slug: 'education',
  navLabel: 'Education',
  quoteLabel: 'education security',
  metaTitle: 'Cybersecurity for Schools & Universities | AbSol',
  metaDescription: 'Cybersecurity for schools and universities: protect student records, research and online learning on open campuses, with monitoring that fits education budgets.',
  keywords: ['cybersecurity for schools', 'university cybersecurity', 'education cybersecurity', 'student data protection', 'campus network security', 'research data security'],
  eyebrow: 'Solutions · Education',
  title: 'Education security',
  titleAccent: 'for open campuses',
  lead: 'Learning needs openness. Student records, exams and research need protection.',
  intro: 'We help schools, universities and training centres to secure thousands of users and devices without getting in the way of teaching.',
  hero: { kind: 'fleet', title: 'Campus network', alt: 'Map of campus devices with one infected laptop isolated and several devices waiting for updates', hot: [18], warn: [5, 6, 31, 44], legend: [{ t: 'Isolated', s: 'high' }, { t: 'Update waiting', s: 'med' }, { t: 'Healthy', s: 'info' }], focus: { t: 'Student laptop, library', note: 'Malware found', tag: 'Isolated' } },
  what: {
    title: 'Open to learn, *closed to attackers*',
    paragraphs: [
      'Every year a large part of the users changes. Students bring their own devices, guests use the Wi-Fi and researchers work with partners around the world. Few companies have to manage anything like it.',
      'We do not try to close the campus. We separate what is public from what is sensitive, make sign-in safer and watch for signs of trouble, so that teachers can teach and researchers can share.',
    ],
    points: [
      { title: 'Schools', desc: 'Safe basics for pupils, parents and teachers.' }, { title: 'Universities', desc: 'Many faculties, labs and networks.' }, { title: 'Research centres', desc: 'Protection for unpublished work.' }, { title: 'Training providers', desc: 'Learning platforms and exams.' },
    ],
  },
  why: { title: 'Why education is *exposed*', items: [
    { title: 'Many users, many habits', desc: 'Shared passwords, private devices and new accounts every term give attackers plenty of chances.' },
    { title: 'Valuable research', desc: 'Results, patents and partner data attract spies as well as criminals.' },
    { title: 'Bad timing by design', desc: 'Ransomware often strikes before exams or enrolment, when an outage hurts the most.' },
  ] },
  features: { title: 'Security that *suits teaching*', items: [
    { title: 'Accounts for the whole student journey', desc: 'Accounts are created at enrolment, changed with each new role and closed after graduation. MFA protects staff first and then extends to students.', points: ['Connection to the student information system', 'Single sign-on for learning tools', 'Automatic end dates for guests'], link: { label: 'About identity security', href: '/platform/identity-security' }, visual: { kind: 'playbook', title: 'Student account', items: [{ t: 'Enrolment confirmed', type: 'trigger' }, { t: 'Account and course access', type: 'action' }, { t: 'Lab access requested', type: 'approval' }, { t: 'Graduation: access removed', type: 'done' }] } },
    { title: 'A campus network with zones', desc: 'Students, staff, guests, labs and administration each get their own zone. Unknown devices are checked at the door and infected ones are isolated automatically.', points: ['Network access control', 'Separate zones for labs and building systems', 'Fair use of guest Wi-Fi'], link: { label: 'About managed security services', href: '/cybersecurity-services/managed-security-services' }, visual: { kind: 'layers', title: 'Campus zones', items: [{ t: 'Guest Wi-Fi', note: 'Internet only', s: 'info' }, { t: 'Students', note: 'Learning tools', s: 'ok' }, { t: 'Research labs', note: 'Project members', s: 'med' }, { t: 'Administration', note: 'Records and payroll', s: 'high' }] } },
    { title: 'Monitoring with a small team', desc: 'Our SOC watches records, email, servers and cloud. Your IT staff hear about the cases that matter, together with clear instructions.', points: ['Phishing campaigns removed from all mailboxes', 'Alerts for unusual access to records', 'Higher attention around exams and enrolment'], link: { label: 'About SOC management', href: '/soc-management' }, visual: { kind: 'alerts', title: 'Exam week', items: [{ t: 'Fake "exam results" email', note: 'Sent to 1,900 students', s: 'high', tag: 'Removed' }, { t: 'Teacher login from abroad', note: 'On a conference trip', s: 'med', tag: 'Verified' }, { t: 'Exam server backup', note: 'Completed', s: 'ok', tag: 'OK' }] } },
    { title: 'Research and cloud data', desc: 'Researchers share large files with partners in many countries, often through private cloud accounts. We provide safe places for this work, label sensitive projects and show who can open what.', points: ['Shared spaces with named members and end dates', 'Labels for personal, unpublished and restricted data', 'Warnings for public links and unusual downloads'], link: { label: 'About data security', href: '/platform/data-security' }, visual: { kind: 'meters', title: 'Project storage', items: [{ t: 'Named members only', pct: 81, s: 'ok', tag: '81%' }, { t: 'Labelled files', pct: 57, s: 'med', tag: '57%' }, { t: 'Open links removed', pct: 38, s: 'high', tag: '38%' }] } },
  ] },
  steps: { title: 'Planned around *the school year*', items: [
    { title: 'Listen', desc: 'Teachers, IT, administration and research.' }, { title: 'Review', desc: 'Accounts, networks and records.' }, { title: 'Change', desc: 'Larger work during the holidays.' }, { title: 'Teach', desc: 'Awareness for staff and students.' }, { title: 'Watch', desc: 'Monitoring and a review every term.' },
  ] },
  useCases: { title: 'What we *protect*', items: [
    { title: 'Student records', desc: 'Grades, health notes and family details.' }, { title: 'Learning platforms', desc: 'Available for lessons and homework.' }, { title: 'Online exams', desc: 'Fair, stable and recorded.' }, { title: 'Research data', desc: 'Shared with the right partners only.' }, { title: 'Fees and payroll', desc: 'Safe from fake invoices and changed accounts.' }, { title: 'Computer labs', desc: 'Clean and updated devices for each class.' },
  ] },
  delivery: { title: 'Where schools *begin*', text: 'We can start with one faculty or one school and extend the work later.', items: [
    { type: 'Service', title: 'Security awareness and training', desc: 'Short lessons for staff, students and parents.', href: '/cybersecurity-services/security-awareness-training' }, { type: 'Service', title: 'VAPT', desc: 'Test portals, learning platforms and networks.', href: '/vapt' }, { type: 'Raptor Eye', title: 'NAC and SIEM', desc: 'See who and what is on the campus network.', href: '/services/raptor-eye' }, { type: 'Solution', title: 'Ransomware protection', desc: 'Protect exams, records and backups.', href: '/solutions/ransomware-protection' },
  ] },
  compliance: { title: 'Rules for *student data*', items: [
    { title: 'PDPL', desc: 'Applies to personal data of students, parents and staff in Saudi Arabia, with special care for children.' }, { title: 'NCA ECC', desc: 'Applies to government education bodies.' }, { title: 'GDPR', desc: 'Can apply to programmes that are offered to people in the EU.' }, { title: 'FERPA', desc: 'Protects student education records at US schools that receive federal funding.' },
  ] },
  faqs: [
    { q: 'How can a school improve security on a small budget?', a: 'Begin with MFA for staff, updates, separate Wi-Fi for guests and tested backups. Much of this is already part of the software that schools use.' },
    { q: 'Should students use MFA?', a: 'Yes, where their age and devices allow it. Staff and administrators come first because their accounts open more doors. Passkeys can make sign-in simple for everyone.' },
    { q: 'How do you handle private devices?', a: 'They connect to a separate zone that reaches learning tools and the internet, but not records or payroll. We do not need to control the private device.' },
    { q: 'Can you protect research projects with foreign partners?', a: 'Yes. We set up shared spaces with named members, end dates and logs, and we check whether special rules apply to the data.' },
    { q: 'Do you teach pupils about online safety?', a: 'Yes. We offer sessions in Arabic and English that fit the age group, as well as material for parents and teachers.' },
    { q: 'When is the best time for a project?', a: 'Holidays suit network and system changes. Reviews, training and monitoring can begin at any time.' },
  ],
};
