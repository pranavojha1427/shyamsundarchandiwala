import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const report = JSON.parse(fs.readFileSync('scripts/raw-download-report.json', 'utf8'));
const inspected = [];

for (const item of report) {
  if (!item.localRawPath || !fs.existsSync(item.localRawPath)) continue;
  if (item.filename.endsWith('.pdf')) {
    inspected.push({ ...item, type: 'pdf' });
    continue;
  }
  try {
    const meta = await sharp(item.localRawPath).metadata();
    inspected.push({
      folder: item.folder,
      filename: item.filename,
      sourceUrl: item.sourceUrl,
      bytes: item.bytes,
      format: meta.format,
      width: meta.width,
      height: meta.height,
      hasAlpha: meta.hasAlpha,
      under1200Wide: (meta.width || 0) < 1200,
    });
  } catch (err) {
    inspected.push({ ...item, error: err.message });
  }
}

fs.writeFileSync('scripts/raw-asset-dimensions.json', JSON.stringify(inspected, null, 2));
console.table(
  inspected.map((x) => ({
    file: `${x.folder}/${x.filename}`,
    size: `${x.width || '-'}x${x.height || '-'}`,
    fmt: x.format || x.type,
    alpha: x.hasAlpha ?? '-',
    kb: Math.round((x.bytes || 0) / 1024),
    lt1200: x.under1200Wide ? 'YES' : 'no',
  }))
);
