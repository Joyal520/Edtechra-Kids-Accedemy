import fs from 'node:fs';
import path from 'node:path';
import { createR2Client, uploadFileToR2, getPublicUrl } from '../server/r2Client.mjs';

const PHONIC_PUBLIC_DIR = path.resolve(process.cwd(), 'phonic', 'public');
const R2_PREFIX = 'edtechra-kids/phonics';
const CONCURRENCY = 24;

function collectFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, out);
    } else {
      const rel = path.relative(PHONIC_PUBLIC_DIR, full).replace(/\\/g, '/');
      out.push({
        full,
        rel,
        key: `${R2_PREFIX}/${rel}`,
        size: fs.statSync(full).size,
      });
    }
  }
  return out;
}

async function uploadWithRetry(client, item, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await uploadFileToR2(client, item.full, item.key, { skipIfSameSize: true });
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 500 * attempt));
    }
  }
}

async function main() {
  const client = createR2Client();
  const files = collectFiles(PHONIC_PUBLIC_DIR);
  const totalMB = (files.reduce((s, f) => s + f.size, 0) / 1024 / 1024).toFixed(2);
  console.log(`Starting Phonics public upload to R2: ${files.length} files (${totalMB} MB) -> ${R2_PREFIX}/`);

  let uploaded = 0;
  let skipped = 0;
  let failed = 0;
  let uploadedBytes = 0;
  const failures = [];

  for (let i = 0; i < files.length; i += CONCURRENCY) {
    const batch = files.slice(i, i + CONCURRENCY);
    const results = await Promise.allSettled(
      batch.map((item) => uploadWithRetry(client, item))
    );

    results.forEach((res, idx) => {
      const item = batch[idx];
      if (res.status === 'fulfilled') {
        if (res.value.status === 'uploaded') {
          uploaded++;
          uploadedBytes += item.size;
        } else {
          skipped++;
        }
      } else {
        failed++;
        failures.push({ key: item.key, error: res.reason?.message || String(res.reason) });
      }
    });

    const done = Math.min(i + CONCURRENCY, files.length);
    if ((i / CONCURRENCY) % 10 === 0 || done === files.length) {
      console.log(
        `Progress: ${done}/${files.length} | uploaded=${uploaded} skipped=${skipped} failed=${failed} (${(uploadedBytes / 1024 / 1024).toFixed(2)} MB)`
      );
    }
  }

  console.log('Upload finished:', {
    total: files.length,
    uploaded,
    skipped,
    failed,
    totalMB,
    uploadedMB: (uploadedBytes / 1024 / 1024).toFixed(2),
    sampleUrl: getPublicUrl(`${R2_PREFIX}/audio/phonics/manifest.json`),
  });

  if (failures.length > 0) {
    console.error('First 10 failures:', failures.slice(0, 10));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
