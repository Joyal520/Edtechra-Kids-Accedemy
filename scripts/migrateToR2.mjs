import fs from 'node:fs';
import path from 'node:path';
import { uploadFileToR2, createR2Client, getPublicUrl } from '../server/r2Client.mjs';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const MANIFEST_OUT =
  'C:/Users/hecsb/.gemini/antigravity/brain/dd7f3d2f-2d7c-4211-aa07-47d4f92bf84f/scratch/r2-migration-manifest.json';

const MEDIA_EXTS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.svg',
  '.mp3',
  '.wav',
  '.ogg',
  '.mp4',
  '.gif',
]);

function mapLocalToR2Key(relPosix) {
  // Skip app icons
  if (relPosix.startsWith('assets/icons/') || /^assets\/[^/]+\/icon-/.test(relPosix)) {
    return null;
  }
  // Skip unused legacy directories from earlier phases
  if (relPosix.startsWith('assets/vocabulary/level1/')) return null;
  if (relPosix.startsWith('assets/stories/assets/')) return null;

  if (relPosix.startsWith('assets/vocabulary/level-1/')) {
    return 'edtechra-kids/images/vocabulary/level-1/' + relPosix.slice('assets/vocabulary/level-1/'.length);
  }
  if (relPosix.startsWith('audio/level-1/words/')) {
    return 'edtechra-kids/audio/words/' + relPosix.slice('audio/level-1/words/'.length);
  }
  if (relPosix.startsWith('audio/level-1/prompts/')) {
    return 'edtechra-kids/audio/instructions/' + relPosix.slice('audio/level-1/prompts/'.length);
  }
  if (relPosix.startsWith('assets/stories/audio/')) {
    return 'edtechra-kids/audio/stories/' + relPosix.slice('assets/stories/audio/'.length);
  }
  if (relPosix.startsWith('assets/alphabets/img/')) {
    return 'edtechra-kids/images/alphabet/img/' + relPosix.slice('assets/alphabets/img/'.length);
  }
  if (relPosix.startsWith('assets/alphabets/line/')) {
    return 'edtechra-kids/images/alphabet/line/' + relPosix.slice('assets/alphabets/line/'.length);
  }
  if (relPosix.startsWith('assets/alphabets/audio/')) {
    return 'edtechra-kids/audio/alphabet/' + relPosix.slice('assets/alphabets/audio/'.length);
  }
  if (relPosix.startsWith('assets/phonics/audio/')) {
    return 'edtechra-kids/audio/phonics/audio/' + relPosix.slice('assets/phonics/audio/'.length);
  }
  if (relPosix.startsWith('assets/phonics/images/')) {
    return 'edtechra-kids/images/phonics/images/' + relPosix.slice('assets/phonics/images/'.length);
  }
  if (relPosix.startsWith('assets/phonics/assets/')) {
    const rest = relPosix.slice('assets/phonics/assets/'.length);
    const ext = path.extname(rest).toLowerCase();
    if (ext === '.mp3' || ext === '.wav' || ext === '.ogg') {
      return 'edtechra-kids/audio/phonics/assets/' + rest;
    }
    return 'edtechra-kids/images/phonics/assets/' + rest;
  }

  for (const dir of [
    'backgrounds',
    'banners',
    'characters',
    'decorations',
    'subjects',
    'english-categories',
  ]) {
    if (relPosix.startsWith(`assets/${dir}/`)) {
      return `edtechra-kids/images/${dir}/` + relPosix.slice(`assets/${dir}/`.length);
    }
  }

  return null;
}

function collectFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, out);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (!MEDIA_EXTS.has(ext)) continue;
      const rel = path.relative(PUBLIC_DIR, full).replace(/\\/g, '/');
      const key = mapLocalToR2Key(rel);
      if (key) {
        out.push({
          localPath: full,
          localWebPath: '/' + rel,
          r2Key: key,
          publicUrl: getPublicUrl(key),
          ext,
          size: fs.statSync(full).size,
        });
      }
    }
  }
  return out;
}

async function uploadWithRetry(client, item, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await uploadFileToR2(client, item.localPath, item.r2Key, {
        skipIfSameSize: true,
      });
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 600 * attempt));
    }
  }
}

async function main() {
  const client = createR2Client();
  const items = collectFiles(PUBLIC_DIR);

  let imagesCount = 0;
  let audioCount = 0;
  let videosCount = 0;
  let uploadedCount = 0;
  let skippedCount = 0;
  let failedCount = 0;
  let transferredBytes = 0;
  const failures = [];

  for (const item of items) {
    if (['.mp3', '.wav', '.ogg'].includes(item.ext)) audioCount++;
    else if (item.ext === '.mp4') videosCount++;
    else imagesCount++;
  }

  console.log(
    `Starting R2 migration: ${items.length} files (${imagesCount} images, ${audioCount} audio, ${videosCount} videos)`
  );

  const CONCURRENCY = 16;
  for (let i = 0; i < items.length; i += CONCURRENCY) {
    const batch = items.slice(i, i + CONCURRENCY);
    const results = await Promise.allSettled(
      batch.map((item) => uploadWithRetry(client, item))
    );

    results.forEach((res, idx) => {
      const item = batch[idx];
      if (res.status === 'fulfilled') {
        if (res.value.status === 'uploaded') {
          uploadedCount++;
          transferredBytes += item.size;
        } else {
          skippedCount++;
        }
      } else {
        failedCount++;
        failures.push({ key: item.r2Key, error: res.reason?.message || String(res.reason) });
      }
    });

    if ((i / CONCURRENCY) % 15 === 0 || i + CONCURRENCY >= items.length) {
      console.log(
        `Progress: ${Math.min(i + CONCURRENCY, items.length)}/${items.length} | uploaded=${uploadedCount} skipped=${skippedCount} failed=${failedCount}`
      );
    }
  }

  const report = {
    totalIdentified: items.length,
    imagesCount,
    audioCount,
    videosCount,
    uploadedCount,
    skippedCount,
    failedCount,
    transferredMB: Number((transferredBytes / 1024 / 1024).toFixed(2)),
    totalMB: Number((items.reduce((s, x) => s + x.size, 0) / 1024 / 1024).toFixed(2)),
    failures,
    mappings: items.map((x) => ({
      localWebPath: x.localWebPath,
      r2Key: x.r2Key,
      publicUrl: x.publicUrl,
      size: x.size,
    })),
  };

  fs.mkdirSync(path.dirname(MANIFEST_OUT), { recursive: true });
  fs.writeFileSync(MANIFEST_OUT, JSON.stringify(report, null, 2));
  console.log('Migration complete:', {
    totalIdentified: report.totalIdentified,
    uploadedCount: report.uploadedCount,
    skippedCount: report.skippedCount,
    failedCount: report.failedCount,
    totalMB: report.totalMB,
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
