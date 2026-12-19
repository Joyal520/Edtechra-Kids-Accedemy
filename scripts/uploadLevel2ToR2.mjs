import fs from 'node:fs';
import path from 'node:path';
import { createR2Client, uploadFileToR2 } from '../server/r2Client.mjs';

const SRC_DIR =
  'C:/Users/hecsb/.gemini/antigravity/brain/dd7f3d2f-2d7c-4211-aa07-47d4f92bf84f/scratch/level2_pngs';

function collect(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) collect(full, out);
    else if (e.name.endsWith('.png')) {
      const rel = path.relative(SRC_DIR, full).replace(/\\/g, '/');
      out.push({
        full,
        key: `edtechra-kids/images/vocabulary/level-2/${rel}`,
      });
    }
  }
  return out;
}

async function main() {
  const client = createR2Client();
  const files = collect(SRC_DIR);
  console.log(`Uploading ${files.length} Level 2 PNGs to R2...`);

  let uploaded = 0;
  let skipped = 0;
  let failed = 0;
  const CONCURRENCY = 16;

  for (let i = 0; i < files.length; i += CONCURRENCY) {
    const batch = files.slice(i, i + CONCURRENCY);
    const res = await Promise.allSettled(
      batch.map((f) => uploadFileToR2(client, f.full, f.key, { skipIfSameSize: true }))
    );
    for (const r of res) {
      if (r.status === 'fulfilled') {
        if (r.value.status === 'uploaded') uploaded++;
        else skipped++;
      } else {
        failed++;
        console.error('Upload failed:', r.reason?.message || r.reason);
      }
    }
    if ((i / CONCURRENCY) % 5 === 0 || i + CONCURRENCY >= files.length) {
      console.log(`Progress: ${Math.min(i + CONCURRENCY, files.length)}/${files.length} | up=${uploaded} skip=${skipped} fail=${failed}`);
    }
  }
  console.log('Done:', { total: files.length, uploaded, skipped, failed });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
