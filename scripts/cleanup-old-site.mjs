// One-time cleanup for the final website structure (Dec 2026).
// Deletes the retired pages, components and data the new site no longer uses.
// Every old URL is already 301-redirected in redirects.mjs, so nothing breaks for visitors or Google.
//
// Run once from the project folder:   node scripts/cleanup-old-site.mjs
// Everything is in git, so `git checkout -- .` (before committing) brings it back if needed.

import { existsSync, rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const pkg = existsSync(join(root, 'package.json')) ? JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) : {};
if (pkg.name !== 'absol-homepage') {
  console.error('Run this from the Absolute-solution-main folder (where package.json is).');
  process.exit(1);
}

const TARGETS = [
  // Retired routes (all 301-redirected in redirects.mjs)
  'src/app/(en)/[segment]',
  'src/app/(ar)/ar/[category]',
  'src/app/(en)/cybersecurity',
  'src/app/(en)/ai',
  'src/app/(en)/software-development',
  'src/app/(en)/guides',
  'src/app/(ar)/ar/guides',
  'src/app/(en)/industries', // now /solutions/<industry>
  // Dec 2026 restructure: one VAPT page and one SOC Management page
  'src/app/(en)/security-assessment-testing',
  'src/app/(en)/soc-services',
  'src/app/(en)/cybersecurity-solutions',
  'src/components/assessment/AssessmentPage.jsx',
  'src/components/cyber/CyberSolutionPage.jsx',
  'src/data/cyber-solutions.js',
  'src/app/(en)/about/leadership', // team section removed
  'src/components/about/LeadershipView.jsx',
  'src/data/team.js',
  'public/images/teams',
  // Raptor Eye page moved to /services/raptor-eye
  'src/app/(en)/products',
  'src/components/product/RaptorEyePage.jsx',
  'src/data/products.js',
  // "Coming soon" page: every menu link now has its own page
  'src/components/ui/ComingSoonPage.jsx',
  // Draft of that page under a wrong name
  'src/app/(en)/services/raptor-ai',
  'src/components/product/RaptorAiPage.jsx',
  'src/data/raptor-ai.js',
  // Components only the retired pages used
  'src/components/solution',
  'src/components/regional',
  'src/components/guides',
  'src/components/AboutPage.jsx',
  'src/components/home/HomeServices.jsx',
  'src/components/cyber/VaptPage.jsx',
  'src/components/cyber/CybersecurityHub.jsx',
  'src/components/cyber/SolutionsHub.jsx',
  'src/components/cyber/practiceRoutes.js',
  'src/components/EnterpriseSections.jsx',
  'src/components/GrowthAndContactSections.jsx',
  'src/components/Hero.jsx',
  'src/components/Navbar.jsx',
  'src/components/ParticleGalaxy.jsx',
  'src/components/RiyadhComplianceSection.jsx',
  'src/components/ui/HangingTeam.jsx',
  'src/components/ui/RegionBanner.jsx',
  'src/components/ui/ScrollTimeline.jsx',
  'src/components/ui/HeroBackdrop.jsx',
  'src/components/ui/SeoArticle.jsx',
  'src/components/ui/LeadTrackLink.jsx',
  // Retired content data
  'src/data/solutions',
  'src/data/articles',
  'src/data/cyber',
  'src/data/categories.js',
  'src/data/ai.js',
  'src/data/software.js',
  'src/data/guides.js',
  'src/data/industries.js',
  // Backup of the design before last
  '_old-ui-backup',
];

let removed = 0;
for (const rel of TARGETS) {
  const p = join(root, rel);
  if (existsSync(p)) {
    rmSync(p, { recursive: true, force: true });
    removed += 1;
    console.log('removed  ', rel);
  } else {
    console.log('not found', rel);
  }
}
console.log(`\nDone: ${removed} item(s) removed. Now run: npm run build`);
