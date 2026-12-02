import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const BASE = '/shyamsundarchandiwala';
const SITE = 'https://pranavojha1427.github.io';
const OUT_DIR = path.resolve('.gh-pages-dist');

if (fs.existsSync(OUT_DIR)) {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
}

console.log(`Building Astro site for ${SITE}${BASE} into ${OUT_DIR}...`);
execSync(`npx astro build --outDir "${OUT_DIR}"`, {
  stdio: 'inherit',
  env: {
    ...process.env,
    ASTRO_SITE: SITE,
    ASTRO_BASE: BASE,
  },
});

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full));
    else out.push(full);
  }
  return out;
}

function prefixRootPath(p) {
  if (!p.startsWith('/') || p.startsWith('//') || p === BASE || p.startsWith(`${BASE}/`)) {
    return p;
  }
  return p === '/' ? `${BASE}/` : `${BASE}${p}`;
}

function rewriteHtml(html) {
  // Prefix single-value path attributes: href, src, poster, data-video-src, content (ignore external URLs)
  let out = html.replace(
    /\b(href|src|poster|data-video-src)="(\/(?!\/)[^"]*)"/g,
    (_, attr, val) => `${attr}="${prefixRootPath(val)}"`
  );

  // Prefix srcset and imagesrcset comma-separated candidates
  out = out.replace(
    /\b(srcset|imagesrcset)="([^"]*)"/g,
    (_, attr, val) => {
      const updated = val
        .split(',')
        .map((part) => {
          const trimmed = part.trimStart();
          const leading = part.slice(0, part.length - trimmed.length);
          const match = /^(\S+)(.*)$/.exec(trimmed);
          if (!match) return part;
          return `${leading}${prefixRootPath(match[1])}${match[2]}`;
        })
        .join(', ');
      return `${attr}="${updated}"`;
    }
  );

  // Prefix search index JSON hrefs inside <script type="application/json" id="ssc-search-data">
  out = out.replace(
    /(<script[^>]*id="ssc-search-data"[^>]*>)([\s\S]*?)(<\/script>)/,
    (_, open, jsonText, close) => {
      try {
        const items = JSON.parse(jsonText);
        const fixed = items.map((item) => ({
          ...item,
          href: typeof item.href === 'string' ? prefixRootPath(item.href) : item.href,
        }));
        return `${open}${JSON.stringify(fixed)}${close}`;
      } catch {
        return `${open}${jsonText}${close}`;
      }
    }
  );

  return out;
}

const files = walk(OUT_DIR);
let htmlCount = 0;

for (const file of files) {
  if (file.endsWith('.html')) {
    const raw = fs.readFileSync(file, 'utf8');
    fs.writeFileSync(file, rewriteHtml(raw), 'utf8');
    htmlCount++;
  }
}

// Update robots.txt Sitemap directive if present
const robotsPath = path.join(OUT_DIR, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  fs.writeFileSync(
    robotsPath,
    robots.replace(/https:\/\/shyamsundarchandiwala\.com\//g, `${SITE}${BASE}/`),
    'utf8'
  );
}

// Required so GitHub Pages serves _astro/ without Jekyll filtering
fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '');

// Sanity audit on .gh-pages-dist
const indexHtml = fs.readFileSync(path.join(OUT_DIR, 'index.html'), 'utf8');
const bareNavMatches = indexHtml.match(/\b(href|src|poster|data-video-src)="\/(?!shyamsundarchandiwala\/|\/)/g) || [];
console.log(`GitHub Pages build complete: ${htmlCount} HTML pages rewritten.`);
console.log(`Remaining unprefixed root attributes in index.html: ${bareNavMatches.length}`);
if (bareNavMatches.length > 0) {
  console.error('Unprefixed attributes found:', bareNavMatches.slice(0, 10));
  process.exit(1);
}
