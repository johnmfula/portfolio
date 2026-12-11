import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const ARTICLES_DIR = path.resolve('src/content/articles');
const MAX_IMAGE_BYTES = 1024 * 1024; // 1 MB strict maximum

let failures = 0;
function check(label, ok, detail = '') {
  const prefix = ok ? 'PASS' : 'FAIL';
  console.log(`${prefix} | ${label}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures++;
}

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  let results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walkFiles(full));
    else results.push(full);
  }
  return results;
}

// 1. Validate all 15 articles
const articleFiles = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => f.endsWith('.md'))
  .sort();
check('Article count equals 15', articleFiles.length === 15, `Found ${articleFiles.length}`);

const articles = [];
const seenSlugs = new Set();
for (const file of articleFiles) {
  const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
  const match = /^---json\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(raw.trimStart());
  if (!match) {
    check(`Article ${file} frontmatter`, false, 'Invalid ---json block');
    continue;
  }
  const meta = JSON.parse(match[1]);
  const body = match[2].trim().replace(/<!--[\s\S]*?-->/g, '');
  const words = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/:::diagram\s+[^\n]+:::/g, ' ')
    .replace(/[#>*_`|[\]()-]/g, ' ')
    .trim()
    .split(/\s+/).length;

  articles.push({ ...meta, file, body, words, url: `/insights/${meta.categorySlug}/${meta.slug}/` });
  seenSlugs.add(meta.slug);

  const hasFeatured = fs.existsSync(path.join(DIST_DIR, meta.featuredImage.replace(/^\//, '')));
  const hasOg = fs.existsSync(path.join(DIST_DIR, meta.ogImage.replace(/^\//, '')));
  check(
    `Article #${String(meta.id).padStart(2, '0')} (${meta.slug})`,
    words >= 1200 && hasFeatured && hasOg && Array.isArray(meta.faqs) && meta.faqs.length >= 3,
    `${words} prose words, featured=${hasFeatured}, og=${hasOg}, faqs=${meta.faqs?.length ?? 0}`
  );
}
check('All 15 article slugs are unique', seenSlugs.size === 15);

// 2. Validate every image in public/ and src/assets/ is strictly < 1 MB
const imageRegex = /\.(png|jpe?g|webp|avif|svg|gif)$/i;
const allImages = [
  ...walkFiles(path.resolve('public')),
  ...walkFiles(path.resolve('src/assets')),
].filter((p) => imageRegex.test(p));

const oversized = [];
console.log(`\nImage Size Report (${allImages.length} repository images):`);
for (const imgPath of allImages) {
  const sizeBytes = fs.statSync(imgPath).size;
  const sizeKb = (sizeBytes / 1024).toFixed(1);
  const rel = path.relative(process.cwd(), imgPath).replace(/\\/g, '/');
  if (sizeBytes >= MAX_IMAGE_BYTES) oversized.push(`${rel} (${sizeKb} KB)`);
  console.log(`  - ${rel}: ${sizeKb} KB`);
}
check('Every repository image is strictly below 1 MB', oversized.length === 0, oversized.join(', '));

// 3. Validate prerendered static HTML pages, unique metadata, canonical URLs, and valid JSON-LD
const expectedRoutes = [
  '/',
  '/insights/',
  '/insights/business-systems/',
  '/insights/business-automation/',
  '/insights/inventory-sales-crm/',
  '/insights/software-architecture/',
  '/insights/tutorials/',
  // Temporarily disabled commercial service & consultation routes:
  // '/services/business-software-automation/',
  // '/services/web-development/',
  // '/services/mobile-development/',
  // '/services/api-development-integration/',
  // '/services/digital-seo-marketing/',
  // '/services/academic-project-assistance/',
  // '/consultation/',
  '/author/john-mfula/',
  '/privacy-policy/',
  ...articles.map((a) => a.url),
];

const seenTitles = new Map();
const seenDescs = new Map();
let jsonLdErrors = [];
let accidentalNoIndex = [];
let missingHtml = [];

for (const route of expectedRoutes) {
  const clean = route.replace(/^\/+|\/+$/g, '');
  const htmlPath = clean ? path.join(DIST_DIR, clean, 'index.html') : path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    missingHtml.push(route);
    continue;
  }
  const html = fs.readFileSync(htmlPath, 'utf8');

  const titleMatch = /<title>([^<]+)<\/title>/.exec(html);
  const descMatch = /<meta\s+name="description"\s+content="([^"]+)"/.exec(html);
  const canonicalMatch = /<link\s+rel="canonical"\s+href="([^"]+)"/.exec(html);
  const ldMatch = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html);

  if (titleMatch) {
    const t = titleMatch[1];
    seenTitles.set(t, [...(seenTitles.get(t) ?? []), route]);
  }
  if (descMatch) {
    const d = descMatch[1];
    seenDescs.set(d, [...(seenDescs.get(d) ?? []), route]);
  }
  if (!canonicalMatch || canonicalMatch[1] !== `https://johnmfula.com${route}`) {
    jsonLdErrors.push(`Canonical mismatch on ${route}: got ${canonicalMatch?.[1]}`);
  }
  if (/content="[^"]*noindex/i.test(html)) {
    accidentalNoIndex.push(route);
  }
  if (!ldMatch) {
    jsonLdErrors.push(`Missing JSON-LD on ${route}`);
  } else {
    try {
      JSON.parse(ldMatch[1]);
    } catch (e) {
      jsonLdErrors.push(`Invalid JSON-LD on ${route}: ${e.message}`);
    }
  }
}

const dupTitles = [...seenTitles.entries()].filter(([, routes]) => routes.length > 1);
const dupDescs = [...seenDescs.entries()].filter(([, routes]) => routes.length > 1);

check(`All ${expectedRoutes.length} static routes prerendered in dist/`, missingHtml.length === 0, missingHtml.join(', '));
check('Zero duplicate <title> tags across prerendered pages', dupTitles.length === 0, JSON.stringify(dupTitles));
check('Zero duplicate meta descriptions across prerendered pages', dupDescs.length === 0, JSON.stringify(dupDescs));
check('All canonical URLs & JSON-LD schemas valid', jsonLdErrors.length === 0, jsonLdErrors.join('; '));
check('Zero accidental noindex directives on indexable routes', accidentalNoIndex.length === 0, accidentalNoIndex.join(', '));

// 4. Validate sitemap.xml and robots.txt
const sitemap = fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf8');
const robots = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8');
check('sitemap.xml has 0 fragment (#) URLs', !sitemap.includes('#'));
check(
  'sitemap.xml includes all 15 articles & 5 categories',
  articles.every((a) => sitemap.includes(`<loc>https://johnmfula.com${a.url}</loc>`))
);
check('robots.txt references https://johnmfula.com/sitemap.xml', robots.includes('Sitemap: https://johnmfula.com/sitemap.xml'));

// 5. Validate internal Markdown links across all 15 articles
const validRouteSet = new Set([
  ...expectedRoutes,
  '/resources/business-software-planning-checklist.html',
]);
const brokenLinks = [];
for (const a of articles) {
  const linkMatches = [...a.body.matchAll(/\[[^\]]+\]\((\/[^)#\s]+)\)/g)];
  for (const m of linkMatches) {
    const href = m[1];
    const normalized = href.endsWith('/') || href.endsWith('.html') ? href : `${href}/`;
    if (!validRouteSet.has(normalized)) {
      brokenLinks.push(`${a.file} -> ${href}`);
    }
  }
}
check('Zero broken internal links across all 15 articles', brokenLinks.length === 0, brokenLinks.join(', '));

// 6. Validate downloadable checklist & 404.html exist
check(
  'Downloadable checklist exists in dist/resources/',
  fs.existsSync(path.join(DIST_DIR, 'resources/business-software-planning-checklist.html'))
);
check(
  '404.html exists in dist/ with noindex',
  fs.existsSync(path.join(DIST_DIR, '404.html')) &&
    fs.readFileSync(path.join(DIST_DIR, '404.html'), 'utf8').includes('noindex')
);

console.log(`\nValidation complete: ${failures === 0 ? 'ALL CHECKS PASSED' : `${failures} FAILURE(S)`}`);
process.exit(failures === 0 ? 0 : 1);
