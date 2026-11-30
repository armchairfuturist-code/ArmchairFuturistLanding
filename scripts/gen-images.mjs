#!/usr/bin/env node
/**
 * Pre-scale the photos the page paints small.
 *
 * Cloudflare Workers has no image optimizer (next.config.ts sets
 * `images.unoptimized`), so every <Image> ships its source file at full size.
 * A 800x800 JPEG in a 32px header slot is 98% waste, and those files were the
 * largest images on the homepage. Each entry here writes a 2x WebP beside the
 * original and leaves the original alone: it is still the source for the Open
 * Graph card and the JSON-LD logo, which are fetched once by a crawler rather
 * than on every page view.
 *
 * `src/lib/__tests__/portraits.test.ts` fails when a variant goes missing.
 * Run: node scripts/gen-images.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.join(process.cwd(), 'public');

/** Client portraits, painted at 40px, 48px and 56px. */
const PORTRAITS = [
  'manny-toribio.png',
  'brenda-fonseca.png',
  'shannon-myers.jpg',
  'stephan-kerby.jpg',
  'Alexaragon.jpg',
  'Karrie.jpg',
  'marco.jpg',
  'Evan.jpg',
  'Lia-Savillo.webp',
  'tessa.jpg',
  'Sepehr.jpg',
  'jasper.jpg',
];

const PORTRAIT_SIZES = [80, 112];

/** The header mark, painted at 32px. */
const LOGO = { file: 'img.jpg', sizes: [64] };

const entries = [
  ...PORTRAITS.map((file) => ({ file, sizes: PORTRAIT_SIZES })),
  LOGO,
];

for (const { file, sizes } of entries) {
  const src = path.join(ROOT, file);
  if (!fs.existsSync(src)) {
    console.warn('skip (missing):', file);
    continue;
  }
  for (const size of sizes) {
    const out = path.join(ROOT, file.replace(/\.[^.]+$/, '') + '-' + size + '.webp');
    await sharp(src)
      .resize(size, size, { fit: 'cover', position: 'attention' })
      .webp({ quality: 82 })
      .toFile(out);
    console.log(`${path.basename(out)}  ${fs.statSync(out).size} B`);
  }
}
