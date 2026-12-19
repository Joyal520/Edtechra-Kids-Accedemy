import fs from 'node:fs/promises';
import fssync from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { DEFAULT_MODEL_ID, DEFAULT_VOICE_ID, fetchElevenLabs } from './elevenlabs-client.mjs';

const execFileAsync = promisify(execFile);

const VOICE_ID = DEFAULT_VOICE_ID;
const MODEL_ID = DEFAULT_MODEL_ID;

const PUB_DIR = path.resolve('public');
const OUT_DIR = path.join(PUB_DIR, 'audio/phonics/words');
const BACKUP_DIR = path.resolve('scripts/audio/backups');
const MANIFEST_PATH = path.join(PUB_DIR, 'audio/phonics/manifest.json');

// Never touch protected pure phoneme files
const PROTECTED_PREFIX = '/audio/phonics/pure-phonemes/';

async function validateMp3(filePath) {
  const stat = await fs.stat(filePath);
  if (stat.size < 1200) {
    throw new Error(`File too small (${stat.size} bytes): ${filePath}`);
  }
  try {
    const { stdout } = await execFileAsync('ffprobe', [
      '-v', 'error',
      '-show_entries', 'format=duration',
      '-of', 'default=noprint_wrappers=1:nokey=1',
      filePath,
    ]);
    const dur = parseFloat(stdout.trim());
    if (!Number.isFinite(dur) || dur < 0.15 || dur > 5.0) {
      throw new Error(`Invalid duration (${dur}s) for ${filePath}`);
    }
    return { bytes: stat.size, durationSec: Number(dur.toFixed(3)) };
  } catch (err) {
    if (err.code === 'ENOENT') {
      return { bytes: stat.size, durationSec: null };
    }
    throw err;
  }
}

async function generateSingleWord(word, outPath) {
  const prompt = `${word.charAt(0).toUpperCase()}${word.slice(1)}.`;
  const { res } = await fetchElevenLabs(`/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: prompt,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.78,
        similarity_boost: 0.78,
        style: 0.12,
        use_speaker_boost: true,
        speed: 0.88,
      },
    }),
  });

  const buf = Buffer.from(await res.arrayBuffer());
  const tmpPath = `${outPath}.tmp`;
  await fs.writeFile(tmpPath, buf);
  const meta = await validateMp3(tmpPath);

  if (fssync.existsSync(outPath)) {
    await fs.mkdir(BACKUP_DIR, { recursive: true });
    await fs.copyFile(outPath, path.join(BACKUP_DIR, `${path.basename(outPath)}.bak`));
  }
  await fs.rename(tmpPath, outPath);
  return { ...meta, sha256: crypto.createHash('sha256').update(buf).digest('hex') };
}

async function main() {
  const args = process.argv.slice(2);
  const targetWords = args.filter((a) => !a.startsWith('--'));
  if (targetWords.length === 0) {
    console.log('Usage: node scripts/generate-missing-words-elevenlabs.mjs <word1> <word2> ...');
    process.exit(0);
  }

  await fs.mkdir(OUT_DIR, { recursive: true });
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));

  for (const raw of targetWords) {
    const slug = raw.toLowerCase().replace(/[^a-z0-9'-]/g, '');
    if (!slug) continue;
    const id = `words:${slug}`;
    const existing = manifest.items[id];
    if (existing?.url?.startsWith(PROTECTED_PREFIX)) {
      console.warn(`SKIPPED protected asset: ${id}`);
      continue;
    }

    const outPath = path.join(OUT_DIR, `${slug}.mp3`);
    console.log(`Generating "${slug}" via ElevenLabs...`);
    const result = await generateSingleWord(slug, outPath);
    manifest.items[id] = {
      id,
      category: 'words',
      label: slug,
      slug,
      url: `/audio/phonics/words/${slug}.mp3`,
      voice: 'elevenlabs_alice',
      status: 'GENERATED',
      bytes: result.bytes,
      sha256: result.sha256,
      updatedAt: new Date().toISOString(),
    };
    console.log(`  OK: ${slug}.mp3 (${result.bytes} bytes, ${result.durationSec ?? '?'}s)`);
  }

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log('Updated manifest.json');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
