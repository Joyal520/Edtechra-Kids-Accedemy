import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { DEFAULT_MODEL_ID, DEFAULT_VOICE_ID, fetchElevenLabs } from './elevenlabs-client.mjs';

const PUB_DIR = path.resolve(process.cwd(), 'public');
const OUT_URL = '/audio/encouragement/letters-complete/letters_completed_01.mp3';
const OUT_PATH = path.join(PUB_DIR, OUT_URL.slice(1));
const MANIFEST_PATH = path.join(PUB_DIR, 'audio/phonics/manifest.json');
const PROMPT_TEXT = "Well done! You have learned all the letters. Great job! Let's move on!";

async function main() {
  await fs.mkdir(path.dirname(OUT_PATH), { recursive: true });
  const { res, keyLabel } = await fetchElevenLabs(`/v1/text-to-speech/${DEFAULT_VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: PROMPT_TEXT,
      model_id: DEFAULT_MODEL_ID,
      voice_settings: {
        stability: 0.72,
        similarity_boost: 0.78,
        style: 0.22,
        use_speaker_boost: true,
        speed: 0.90,
      },
    }),
  });

  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length <= 3000) {
    throw new Error(`Generated MP3 is unexpectedly small (${buf.length} bytes)`);
  }
  await fs.writeFile(OUT_PATH, buf);

  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  manifest.items['encouragement:letters_completed_01'] = {
    id: 'encouragement:letters_completed_01',
    category: 'encouragement',
    label: PROMPT_TEXT,
    slug: 'letters_completed_01',
    url: OUT_URL,
    voice: 'elevenlabs_alice',
    status: 'GENERATED',
    bytes: buf.length,
    sha256,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Generated ${OUT_PATH} (${buf.length} bytes, key=${keyLabel}) and registered in manifest.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
