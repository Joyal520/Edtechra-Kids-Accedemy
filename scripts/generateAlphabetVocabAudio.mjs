/**
 * Generates natural British English female-voice MP3 audio files for ALL 78
 * Alphabet Adventure vocabulary words (A–Z) using ElevenLabs Text-to-Speech,
 * saves them locally under public/assets/alphabets/audio/vocab/, and uploads them
 * to Cloudflare R2 under edtechra-kids/audio/alphabet/vocab/.
 *
 * Usage:
 *   1. Add ELEVENLABS_API_KEY (and optional ELEVENLABS_VOICE_ID) to .env
 *   2. Run: node scripts/generateAlphabetVocabAudio.mjs
 *   (Add --local-only to skip R2 upload, or --force to regenerate existing MP3s.)
 */
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { createR2Client, getPublicUrl, uploadFileToR2 } from '../server/r2Client.mjs';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const API_KEY = process.env.ELEVENLABS_API_KEY;
// Default: Alice (warm, clear British English female premade voice)
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = process.env.ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';

const args = new Set(process.argv.slice(2));
const localOnly = args.has('--local-only');
const force = args.has('--force');

const APP_JS_PATH = path.resolve(process.cwd(), 'public/assets/alphabets/app.js');
const OUT_DIR = path.resolve(process.cwd(), 'public/assets/alphabets/audio/vocab');
const R2_PREFIX = 'edtechra-kids/audio/alphabet/vocab';

const slug = (w) =>
  w
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');

function loadVocabFromApp() {
  const src = fs.readFileSync(APP_JS_PATH, 'utf8');
  const match = src.match(/const VOC=(\{.*?\});/);
  if (!match) {
    throw new Error('Could not find VOC table in public/assets/alphabets/app.js');
  }
  return JSON.parse(match[1]);
}

async function generateMp3(text, outPath) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: `${text}.`,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.62,
        similarity_boost: 0.8,
        style: 0.25,
        use_speaker_boost: true,
        speed: 0.88,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ElevenLabs error ${res.status} for "${text}": ${errText}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outPath, buf);
  return buf.length;
}

async function main() {
  if (!API_KEY) {
    console.error(
      'Missing ELEVENLABS_API_KEY in .env (or shell environment). Add it and re-run:\n  node scripts/generateAlphabetVocabAudio.mjs'
    );
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const voc = loadVocabFromApp();
  const r2Client = localOnly ? null : createR2Client();

  const manifest = {};
  let generated = 0;
  let skipped = 0;
  let uploaded = 0;

  for (const [letter, entries] of Object.entries(voc)) {
    manifest[letter] = [];
    for (const [word, imgSlug] of entries) {
      const s = slug(word);
      const fileName = `w_${s}.mp3`;
      const localPath = path.join(OUT_DIR, fileName);
      const r2Key = `${R2_PREFIX}/${fileName}`;

      if (!fs.existsSync(localPath) || force) {
        const bytes = await generateMp3(word, localPath);
        generated++;
        console.log(`[GEN] ${letter} — "${word}" -> ${fileName} (${bytes} bytes)`);
      } else {
        skipped++;
        console.log(`[SKIP] ${letter} — "${word}" (already exists locally)`);
      }

      if (r2Client) {
        const up = await uploadFileToR2(r2Client, localPath, r2Key, { skipIfSameSize: !force });
        if (up.status === 'uploaded') uploaded++;
      }

      manifest[letter].push({
        word,
        slug: s,
        imgSlug,
        file: fileName,
        url: r2Client ? getPublicUrl(r2Key) : `/assets/alphabets/audio/vocab/${fileName}`,
      });
    }
  }

  const manifestPath = path.join(OUT_DIR, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify({ voiceId: VOICE_ID, modelId: MODEL_ID, letters: manifest }, null, 2));
  console.log(`\nDone! Generated: ${generated}, Skipped: ${skipped}, Uploaded to R2: ${uploaded}`);
  console.log(`Manifest written to ${manifestPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
