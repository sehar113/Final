// Opens every page of the running website and follows every internal link.
// Use it after `npm run dev` or `npm start`, in a second terminal:   npm run check
// Another address:   npm run check -- http://localhost:3001

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const pages = new Map(); // path -> { status, html }

async function open(path) {
  try {
    const res = await fetch(BASE + path);
    const type = res.headers.get('content-type') || '';
    return { status: res.status, html: type.includes('text/html') ? await res.text() : '' };
  } catch {
    return { status: 'no answer', html: '' };
  }
}

const decode = (s) => s.replaceAll('&amp;', '&');
const hrefs = (html) => [...html.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)].map((m) => decode(m[1]));

const sitemap = await fetch(`${BASE}/sitemap.xml`).then((r) => r.text()).catch(() => null);
if (!sitemap) {
  console.error(`No website found at ${BASE}. Start it first with "npm run dev".`);
  process.exit(1);
}

let queue = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
while (queue.length) {
  const batch = queue.splice(0, 4);
  const results = await Promise.all(batch.map(open));
  batch.forEach((path, i) => pages.set(path, results[i]));
  const found = results.flatMap((r) => hrefs(r.html)).filter((h) => h.startsWith('/')).map((h) => h.split('#')[0]);
  queue = [...new Set([...queue, ...found])].filter((p) => !pages.has(p));
}

const problems = [];
let links = 0;
for (const [path, { status, html }] of pages) {
  if (status !== 200) problems.push(`${path} answered ${status}`);
  if (/coming soon/i.test(html)) problems.push(`${path} says "coming soon"`);
  for (const href of hrefs(html)) {
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    links += 1;
    const [target, id] = href.split('#');
    if (id && !pages.get(target || path)?.html.includes(`id="${id}"`)) problems.push(`${path} links to ${href}, but that section does not exist`);
  }
}

const count = (prefix) => [...pages.keys()].filter((p) => p.startsWith(prefix)).length;
console.log(`${pages.size} pages opened, ${links} internal links checked.`);
console.log(`Services: ${count('/services')}  Solutions and industries: ${count('/solutions')}  Platform: ${count('/platform')}  Blogs: ${count('/blogs')}`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n- ${[...new Set(problems)].join('\n- ')}`);
  process.exit(1);
}
console.log('No missing pages, no broken links, no "coming soon" pages.');
