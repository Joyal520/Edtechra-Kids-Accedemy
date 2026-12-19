import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const pub = path.resolve('public');
const manifestPath = path.join(pub, 'audio/phonics/manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

// Priority order for single-word MP3 directories (ElevenLabs stage-specific first, then general words, then poems)
const wordDirs = [
  { dir: 'assets/audio/phonics/stage-8/words', voice: 'elevenlabs_alice' },
  { dir: 'assets/audio/phonics/stage-9/words', voice: 'elevenlabs_alice' },
  { dir: 'assets/audio/phonics/stage-7/words', voice: 'elevenlabs_alice' },
  { dir: 'assets/audio/phonics/stage-6/words', voice: 'elevenlabs_alice' },
  { dir: 'assets/audio/phonics/stage-5/words', voice: 'elevenlabs_alice' },
  { dir: 'audio/phonics/words', voice: 'bf_emma' },
  { dir: 'audio/phonics/stage2-words', voice: 'elevenlabs_alice' },
  { dir: 'assets/audio/phonics/stage-5/poems/words', voice: 'elevenlabs_alice' },
  { dir: 'assets/audio/phonics/stage-6/poems/words', voice: 'elevenlabs_alice' },
  { dir: 'assets/audio/phonics/stage-7/poems/words', voice: 'elevenlabs_alice' },
  { dir: 'assets/audio/phonics/reading-adventures/words', voice: 'elevenlabs_alice' },
];

let added = 0;

for (const { dir, voice } of wordDirs) {
  const absDir = path.join(pub, dir);
  if (!fs.existsSync(absDir)) continue;
  for (const file of fs.readdirSync(absDir)) {
    if (!file.toLowerCase().endsWith('.mp3')) continue;
    const absFile = path.join(absDir, file);
    const stat = fs.statSync(absFile);
    if (stat.size < 500) continue;

    const rawStem = file.replace(/\.mp3$/i, '').toLowerCase();
    const cleanSlug = rawStem.replace(/-/g, '');
    const slugs = new Set([rawStem, cleanSlug]);

    const buf = fs.readFileSync(absFile);
    const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
    const url = '/' + dir.replace(/\\/g, '/') + '/' + file;

    for (const slug of slugs) {
      const id = `words:${slug}`;
      if (!manifest.items[id]) {
        manifest.items[id] = {
          id,
          category: 'words',
          label: slug,
          slug,
          url,
          voice,
          status: 'GENERATED',
          bytes: stat.size,
          sha256,
          updatedAt: new Date().toISOString(),
        };
        added += 1;
      }
    }
  }
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
console.log(`Synced ${added} missing single-word entries into manifest.json`);
