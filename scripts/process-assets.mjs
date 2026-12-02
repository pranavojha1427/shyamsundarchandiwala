import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const RAW_REPORT = JSON.parse(fs.readFileSync('scripts/raw-download-report.json', 'utf8'));
const PUBLIC_ASSETS = path.resolve('public/assets');

const USER_UPLOADS_DIR = path.resolve('scripts/raw_assets/user_uploads');
const TEAM_UPLOADS_DIR = path.resolve('scripts/raw_assets/team');
const ABOUT_UPLOADS_DIR = path.resolve('scripts/raw_assets/about');
const STORES_UPLOADS_DIR = path.resolve('scripts/raw_assets/stores');
const STORE_QR_DIR = path.resolve('scripts/raw_assets/store_qr');
const STORE_UI_DIR = path.resolve('scripts/raw_assets/store_ui');
const USER_TICKER_CROP_PCT = 0.045; // Removes bottom store ticker (bright text begins at y=1546 of 1600)

// Target responsive breakpoints (only widths <= original width are generated; NEVER upscaled)
const TARGET_WIDTHS = [480, 640, 800, 1200, 1600];

function slugBase(filename) {
  return path.parse(filename).name;
}

async function createLightLogo(sourceTrimmedBuffer, outDir) {
  const { data, info } = await sharp(sourceTrimmedBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Recolor opaque pixels to warm Beige-Ivory (#F6F1E7) while preserving exact alpha anti-aliasing
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 246;
    data[i + 1] = 241;
    data[i + 2] = 231;
  }

  const lightPng = path.join(outDir, 'ssc-logo-light.png');
  const lightWebp = path.join(outDir, 'ssc-logo-light.webp');
  const light240Webp = path.join(outDir, 'ssc-logo-light-240w.webp');
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toFile(lightPng);
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .webp({ quality: 86, lossless: false })
    .toFile(lightWebp);
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .resize({ width: 240, withoutEnlargement: true })
    .webp({ quality: 82, lossless: false })
    .toFile(light240Webp);

  return { width: info.width, height: info.height };
}

async function generateResponsiveAsset({ rawPath, folder, filename, cropPct = 0, sourceUrl = '' }) {
  const outDir = path.join(PUBLIC_ASSETS, folder);
  fs.mkdirSync(outDir, { recursive: true });
  const base = slugBase(filename);

  const oriented = await sharp(rawPath).rotate().toBuffer({ resolveWithObject: true });
  const origW = oriented.info.width || 0;
  const origH = oriented.info.height || 0;
  const outHeight = cropPct > 0 ? Math.round(origH * (1 - cropPct)) : origH;

  let baseImage = sharp(oriented.data);
  if (cropPct > 0) {
    baseImage = baseImage.extract({ left: 0, top: 0, width: origW, height: outHeight });
  }
  const workingBuffer = await baseImage.toBuffer();

  const widths = Array.from(
    new Set([...TARGET_WIDTHS.filter((w) => w < origW), origW])
  ).sort((a, b) => a - b);

  const webpVariants = [];
  const avifVariants = [];

  for (const w of widths) {
    const h = Math.round((outHeight * w) / origW);
    const webpName = `${base}-${w}w.webp`;
    const avifName = `${base}-${w}w.avif`;

    await sharp(workingBuffer)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toFile(path.join(outDir, webpName));

    await sharp(workingBuffer)
      .resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 54, effort: 2 })
      .toFile(path.join(outDir, avifName));

    webpVariants.push({ width: w, height: h, src: `/assets/${folder}/${webpName}` });
    avifVariants.push({ width: w, height: h, src: `/assets/${folder}/${avifName}` });
  }

  const largest = webpVariants[webpVariants.length - 1];
  return {
    type: 'image',
    sourceFilename: filename,
    sourceUrl,
    originalWidth: origW,
    originalHeight: origH,
    width: largest.width,
    height: largest.height,
    under1200Wide: origW < 1200,
    croppedBottomStrip: cropPct > 0,
    fallbackSrc: largest.src,
    webpSrcset: webpVariants.map((v) => `${v.src} ${v.width}w`).join(', '),
    avifSrcset: avifVariants.map((v) => `${v.src} ${v.width}w`).join(', '),
  };
}

async function processAll() {
  // Rebuild processed asset folders cleanly while preserving custom hero video folder
  fs.mkdirSync(PUBLIC_ASSETS, { recursive: true });
  for (const sub of ['user', 'team', 'about', 'stores', 'store_qr', 'store_ui', 'logo', 'og', 'docs']) {
    fs.rmSync(path.join(PUBLIC_ASSETS, sub), { recursive: true, force: true });
  }
  const manifest = {
    generatedAt: new Date().toISOString(),
    sourceBaseUrl: 'user_uploads + official SSC brand identity',
    assets: {},
    flaggedUnder1200Wide: [],
    excludedUnconfirmed: [],
  };

  for (const item of RAW_REPORT) {
    if (item.folder !== 'logo' && !item.filename.endsWith('.pdf')) continue;
    const key = `${item.folder}/${item.filename}`;
    const rawPath = item.localRawPath;
    if (!rawPath || !fs.existsSync(rawPath)) continue;

    if (item.filename.endsWith('.pdf')) {
      const destDir = path.join(PUBLIC_ASSETS, 'docs');
      fs.mkdirSync(destDir, { recursive: true });
      const destPath = path.join(destDir, item.filename);
      fs.copyFileSync(rawPath, destPath);
      manifest.assets[key] = {
        type: 'pdf',
        sourceFilename: item.filename,
        sourceUrl: item.sourceUrl,
        publicPath: `/assets/docs/${item.filename}`,
        bytes: item.bytes,
      };
      continue;
    }

    const outDir = path.join(PUBLIC_ASSETS, item.folder);
    fs.mkdirSync(outDir, { recursive: true });
    const meta = await sharp(rawPath).metadata();
    const origW = meta.width || 0;
    const origH = meta.height || 0;

    fs.copyFileSync(rawPath, path.join(outDir, item.filename));

    if (item.filename === 'SSC-logo-01-scaled.png') {
      const trimmedDark = await sharp(rawPath).trim().png().toBuffer();
      const trimmedMeta = await sharp(trimmedDark).metadata();
      const darkHeader = await sharp(trimmedDark)
        .resize({ width: 480, withoutEnlargement: true })
        .png()
        .toBuffer();
      const darkMeta = await sharp(darkHeader).metadata();

      await fs.promises.writeFile(path.join(outDir, 'ssc-logo-dark.png'), darkHeader);
      await sharp(darkHeader).webp({ quality: 86 }).toFile(path.join(outDir, 'ssc-logo-dark.webp'));
      await sharp(darkHeader)
        .resize({ width: 240, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(outDir, 'ssc-logo-dark-240w.webp'));
      await createLightLogo(darkHeader, outDir);

      // Warm beige OG card featuring the official SSC logo
      const ogDir = path.join(PUBLIC_ASSETS, 'og');
      fs.mkdirSync(ogDir, { recursive: true });
      const logoForOg = await sharp(trimmedDark)
        .resize({ width: 420, height: 420, fit: 'inside' })
        .toBuffer();
      await sharp({
        create: {
          width: 1200,
          height: 630,
          channels: 4,
          background: { r: 246, g: 241, b: 231, alpha: 1 },
        },
      })
        .composite([{ input: logoForOg, gravity: 'center' }])
        .png()
        .toFile(path.join(ogDir, 'ssc-og-card.png'));

      manifest.assets['logo/ssc-logo-header'] = {
        type: 'logo',
        sourceFilename: item.filename,
        sourceUrl: item.sourceUrl,
        darkPng: '/assets/logo/ssc-logo-dark.png',
        darkWebp: '/assets/logo/ssc-logo-dark.webp',
        dark240Webp: '/assets/logo/ssc-logo-dark-240w.webp',
        darkSrcset: '/assets/logo/ssc-logo-dark-240w.webp 240w, /assets/logo/ssc-logo-dark.webp 480w',
        lightPng: '/assets/logo/ssc-logo-light.png',
        lightWebp: '/assets/logo/ssc-logo-light.webp',
        light240Webp: '/assets/logo/ssc-logo-light-240w.webp',
        lightSrcset: '/assets/logo/ssc-logo-light-240w.webp 240w, /assets/logo/ssc-logo-light.webp 480w',
        width: darkMeta.width,
        height: darkMeta.height,
        trimmedOriginalWidth: trimmedMeta.width,
        trimmedOriginalHeight: trimmedMeta.height,
      };
    }

    if (item.filename === 'favicon-270.png') {
      await sharp(rawPath).resize(32, 32).png().toFile(path.resolve('public/favicon-32x32.png'));
      await sharp(rawPath).resize(180, 180).png().toFile(path.resolve('public/apple-touch-icon.png'));
      await sharp(rawPath).resize(64, 64).png().toFile(path.resolve('public/favicon.png'));
    }

    manifest.assets[key] = {
      type: 'image',
      sourceFilename: item.filename,
      sourceUrl: item.sourceUrl,
      originalWidth: origW,
      originalHeight: origH,
      publicPath: `/assets/logo/${item.filename}`,
    };
  }

  // All 36 user-provided showcase & product images
  const userFiles = fs.readdirSync(USER_UPLOADS_DIR).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
  for (const filename of userFiles) {
    const rawPath = path.join(USER_UPLOADS_DIR, filename);
    const key = `user/${filename}`;
    const entry = await generateResponsiveAsset({
      rawPath,
      folder: 'user',
      filename,
      cropPct: USER_TICKER_CROP_PCT,
      sourceUrl: 'Client provided photography',
    });
    manifest.assets[key] = entry;
    if (entry.under1200Wide) {
      manifest.flaggedUnder1200Wide.push({
        key,
        width: entry.originalWidth,
        height: entry.originalHeight,
        note: 'Under 1200px wide',
      });
    }
  }

  // Team portraits, About-us, Stores, Store UI assets (processed at native dimensions without upscaling)
  for (const [dirPath, folderName, sourceNote] of [
    [TEAM_UPLOADS_DIR, 'team', 'SSC About Us team portraits'],
    [ABOUT_UPLOADS_DIR, 'about', 'SSC About Us icons & group logo'],
    [STORES_UPLOADS_DIR, 'stores', 'SSC Store Directory showroom photos'],
    [STORE_UI_DIR, 'store_ui', 'SSC Store Detail banner, gallery and service assets'],
  ]) {
    if (!fs.existsSync(dirPath)) continue;
    const files = fs.readdirSync(dirPath).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
    for (const filename of files) {
      const rawPath = path.join(dirPath, filename);
      const key = `${folderName}/${filename}`;
      const entry = await generateResponsiveAsset({
        rawPath,
        folder: folderName,
        filename,
        cropPct: 0,
        sourceUrl: sourceNote,
      });
      manifest.assets[key] = entry;
      if (entry.under1200Wide && folderName === 'team') {
        manifest.flaggedUnder1200Wide.push({
          key,
          width: entry.originalWidth,
          height: entry.originalHeight,
          note:
            filename === 'Screenshot-2025-09-22-140301-1.png'
              ? 'Low-quality screenshot (413x515); request a better portrait'
              : 'Team portrait under 1200px wide',
        });
      }
    }
  }

  // Per-store scannable QR codes (lossless PNG + WebP so scan contrast stays razor-sharp)
  if (fs.existsSync(STORE_QR_DIR)) {
    const qrOutDir = path.join(PUBLIC_ASSETS, 'store_qr');
    fs.mkdirSync(qrOutDir, { recursive: true });
    const qrFiles = fs.readdirSync(STORE_QR_DIR).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
    for (const filename of qrFiles) {
      const rawPath = path.join(STORE_QR_DIR, filename);
      const base = slugBase(filename);
      const outPng = `${base}.png`;
      const outWebp = `${base}.webp`;
      const outAvif = `${base}.avif`;
      const meta = await sharp(rawPath).metadata();
      await sharp(rawPath).png().toFile(path.join(qrOutDir, outPng));
      await sharp(rawPath).webp({ lossless: true }).toFile(path.join(qrOutDir, outWebp));
      await sharp(rawPath).avif({ lossless: true, effort: 2 }).toFile(path.join(qrOutDir, outAvif));
      manifest.assets[`store_qr/${filename}`] = {
        type: 'image',
        sourceFilename: filename,
        sourceUrl: 'SSC Store Directory QR code',
        originalWidth: meta.width || 240,
        originalHeight: meta.height || 240,
        width: meta.width || 240,
        height: meta.height || 240,
        under1200Wide: false,
        croppedBottomStrip: false,
        fallbackSrc: `/assets/store_qr/${outPng}`,
        webpSrcset: `/assets/store_qr/${outWebp} ${meta.width || 240}w`,
        avifSrcset: `/assets/store_qr/${outAvif} ${meta.width || 240}w`,
      };
    }
  }

  fs.mkdirSync('src/data', { recursive: true });
  fs.writeFileSync('src/data/asset-manifest.json', JSON.stringify(manifest, null, 2));
  console.log(
    `Processed ${Object.keys(manifest.assets).length} assets (${userFiles.length} user photography + SSC identity & about assets). Flagged <1200px: ${manifest.flaggedUnder1200Wide.length}.`
  );
}

processAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
