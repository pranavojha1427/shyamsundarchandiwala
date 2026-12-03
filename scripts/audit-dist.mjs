import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const stores = JSON.parse(fs.readFileSync('src/data/stores.json', 'utf8'));

function walkHtml(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walkHtml(p));
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const FORBIDDEN_LITERALS = [
  /arlene mccoy/i,
  /transformation of my home/i,
  /lorem ipsum/i,
  /swarovski/i,
  /gudi lattaie/i,
  /free shipping/i,
  /cash on delivery/i,
  /worldwide shipping/i,
  /handcrafted in jaipur/i,
  /7-day return/i,
  /7 days return/i,
  /celebrationss/i,
  /phote frame/i,
  /antick glass/i,
  /new arival/i,
  /siv pariwar/i,
  /verity of/i,
  /countinues/i,
  /gaurantee/i,
  /wp-content\/uploads/i,
  /Bokaro Steel City 827004/i,
  /Bokaro Steel City 723101/i,
  /Burdwan 713101/i,
  /Burdwan 713301/i,
  /hn-logo/i,
];

const htmlFiles = walkHtml(DIST);
const violations = [];

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file);
  const content = fs.readFileSync(file, 'utf8');
  for (const re of FORBIDDEN_LITERALS) {
    if (re.test(content)) {
      violations.push({ file: rel, match: re.toString() });
    }
  }
}

const indexHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const showroomsHtml = fs.readFileSync(path.join(DIST, 'showrooms/index.html'), 'utf8');

const homeHasStoreFinder = indexHtml.includes('id="showrooms"') || indexHtml.includes('data-store-finder');
const missingStoresPage = stores.showrooms.filter((s) => !showroomsHtml.includes(s.name) && !showroomsHtml.includes(s.sourceHeading || s.name));
const showroomsHasUpcoming = stores.upcoming.every((u) => showroomsHtml.includes(u.name));

const hasSitemap = fs.existsSync(path.join(DIST, 'sitemap-index.xml'));
const hasRobots = fs.existsSync(path.join(DIST, 'robots.txt'));
const hasOrgJsonLd = indexHtml.includes('"@type":"Organization"');
const hasWebSiteJsonLd = indexHtml.includes('"@type":"WebSite"');
const hasBreadcrumbJsonLd = indexHtml.includes('"@type":"BreadcrumbList"');
const hasHomeVideoSchema = indexHtml.includes('"@type":"VideoObject"') && indexHtml.includes('property="og:video"');
const hasRobotsMeta = /name="robots"\s+content="[^"]*max-image-preview:large/i.test(indexHtml);
const hasOgImage = indexHtml.includes('property="og:image"') && indexHtml.includes('ssc-og-card.png');
const notFoundHtml = fs.existsSync(path.join(DIST, '404.html')) ? fs.readFileSync(path.join(DIST, '404.html'), 'utf8') : '';
const has404Noindex = /name="robots"\s+content="noindex,\s*nofollow"/i.test(notFoundHtml) && !/<link\s+rel="canonical"/i.test(notFoundHtml);
const hasHeroVideoFiles =
  fs.existsSync(path.join(DIST, 'assets/hero/hero-reel.mp4')) &&
  fs.existsSync(path.join(DIST, 'assets/hero/hero-poster.webp')) &&
  indexHtml.includes('/assets/hero/hero-reel.mp4');

const legalChecks = [
  { slug: 'privacy-policy', expectedText: 'Amit Kumar Tiwari' },
  { slug: 'terms-conditions', expectedText: 'Data Collection Practices' },
  { slug: 'return-refund', expectedText: 'Data Collection Practices' },
].map((item) => {
  const p = path.join(DIST, item.slug, 'index.html');
  const exists = fs.existsSync(p);
  const html = exists ? fs.readFileSync(p, 'utf8') : '';
  return {
    slug: item.slug,
    exists,
    hasExpectedText: html.includes(item.expectedText),
    linkedInFooter: indexHtml.includes(`href="/${item.slug}"`),
  };
});

const storePageCheck = stores.showrooms.map((s) => {
  const p = path.join(DIST, 'showrooms', s.slug, 'index.html');
  const exists = fs.existsSync(p);
  const html = exists ? fs.readFileSync(p, 'utf8') : '';
  return {
    slug: s.slug,
    exists,
    hasJewelryStore: html.includes('"@type":"JewelryStore"'),
    hasBreadcrumb: html.includes('"@type":"BreadcrumbList"'),
    hasFaqSchema: !(s.faqs && s.faqs.length > 0) || html.includes('"@type":"FAQPage"'),
    hasTel: html.includes(`tel:+91${s.phone}`),
    hasWa: html.includes(`https://wa.me/91${s.phone}`),
    hasMap: html.includes('https://www.google.com/maps/embed'),
    hasQr: html.includes(`/assets/store_qr/${s.slug}-qr`),
    hasYoutube: s.youtubeVideoId ? html.includes(s.youtubeVideoId) : true,
    hasRichAbout:
      (html.match(/store-about__p/g) || []).length >= 5 &&
      (html.match(/store-about__list/g) || []).length >= 2,
  };
});

console.log('Total HTML pages built:', htmlFiles.length);
console.log('Forbidden pattern violations:', violations);
console.log('Home has full StoreFinder section (expected false):', homeHasStoreFinder);
console.log('Missing stores on /showrooms:', missingStoresPage.map((s) => s.name));
console.log('Upcoming showroom on /showrooms:', showroomsHasUpcoming);
console.log('SEO artifacts:', {
  hasSitemap,
  hasRobots,
  hasOrgJsonLd,
  hasWebSiteJsonLd,
  hasBreadcrumbJsonLd,
  hasHomeVideoSchema,
  hasRobotsMeta,
  hasOgImage,
  has404Noindex,
  hasHeroVideoFiles,
});
console.log('Legal pages ok:', legalChecks.filter((x) => x.exists && x.hasExpectedText && x.linkedInFooter).length, '/', legalChecks.length);
console.log(
  'Store detail pages ok:',
  storePageCheck.filter((x) => x.exists && x.hasJewelryStore && x.hasBreadcrumb && x.hasFaqSchema && x.hasTel && x.hasWa && x.hasMap && x.hasQr && x.hasYoutube && x.hasRichAbout).length,
  '/',
  storePageCheck.length
);

if (
  violations.length > 0 ||
  homeHasStoreFinder ||
  missingStoresPage.length > 0 ||
  !showroomsHasUpcoming ||
  !hasSitemap ||
  !hasRobots ||
  !hasOrgJsonLd ||
  !hasWebSiteJsonLd ||
  !hasBreadcrumbJsonLd ||
  !hasHomeVideoSchema ||
  !hasRobotsMeta ||
  !hasOgImage ||
  !has404Noindex ||
  !hasHeroVideoFiles ||
  legalChecks.some((x) => !x.exists || !x.hasExpectedText || !x.linkedInFooter) ||
  storePageCheck.some((x) => !x.exists || !x.hasJewelryStore || !x.hasBreadcrumb || !x.hasFaqSchema || !x.hasTel || !x.hasWa || !x.hasMap || !x.hasQr || !x.hasYoutube || !x.hasRichAbout)
) {
  console.error('AUDIT FAILED');
  process.exit(1);
} else {
  console.log('ALL STATIC DIST AUDITS PASSED');
}
