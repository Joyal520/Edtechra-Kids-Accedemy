/**
 * Generates natural, warm, slow British English female MP3 audio files for
 * Vocabulary Level 2 using the existing ElevenLabs integration:
 *   - public/assets/vocabulary/level2/audio/instructions/*.mp3
 *   - public/assets/vocabulary/level2/audio/questions/*.mp3
 *   - public/assets/vocabulary/level2/audio/feedback/*.mp3
 *   - public/assets/vocabulary/level2/audio/vocabulary/<id>.mp3 (for all Level 2 words missing audio)
 *
 * Also updates src/data/level2Vocabulary.ts so every Level 2 item has a valid
 * ElevenLabs audio URL (reusing the 166 existing ElevenLabs R2 word MP3s and
 * linking newly generated local MP3s for the 292 missing words).
 *
 * Usage:
 *   node scripts/generateLevel2Audio.mjs
 *   (Add --force to regenerate existing local MP3s.)
 */
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const API_KEY = process.env.ELEVENLABS_API_KEY;
// Alice — warm, clear British English female voice (consistent with Alphabet & Level 1)
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID || 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = process.env.ELEVENLABS_MODEL_ID || 'eleven_multilingual_v2';

const VOICE_SETTINGS = {
  stability: 0.70,
  similarity_boost: 0.80,
  style: 0.20,
  use_speaker_boost: true,
  speed: 0.82,
};

const force = process.argv.includes('--force');

const LEVEL2_DATA_PATH = path.resolve(process.cwd(), 'src/data/level2Vocabulary.ts');
const BASE_OUT_DIR = path.resolve(process.cwd(), 'public/assets/vocabulary/level2/audio');

const STATIC_CLIPS = [
  // Instructions
  { folder: 'instructions', file: 'this_is_a.mp3', text: 'This is a' },
  { folder: 'instructions', file: 'this_is_an.mp3', text: 'This is an' },
  { folder: 'instructions', file: 'listen_carefully.mp3', text: 'Listen carefully.' },
  { folder: 'instructions', file: 'match_word_picture.mp3', text: 'Match the word with the correct picture.' },
  { folder: 'instructions', file: 'find_matching_picture.mp3', text: 'Find the matching picture.' },
  { folder: 'instructions', file: 'find_matching_pair.mp3', text: 'Find the matching pair.' },
  { folder: 'instructions', file: 'try_another_card.mp3', text: 'Try another card.' },
  { folder: 'instructions', file: 'complete_the_word.mp3', text: 'Complete the word.' },
  { folder: 'instructions', file: 'which_letter_missing.mp3', text: 'Which letter is missing?' },
  // Questions
  { folder: 'questions', file: 'where_is_the.mp3', text: 'Where is the' },
  { folder: 'questions', file: 'find_the.mp3', text: 'Find the' },
  // Feedback
  { folder: 'feedback', file: 'well_done.mp3', text: 'Well done!' },
  { folder: 'feedback', file: 'excellent_work.mp3', text: 'Excellent work!' },
  { folder: 'feedback', file: 'try_again.mp3', text: 'Try again!' },
];

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function generateMp3(text, outPath, attempt = 1) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: VOICE_SETTINGS,
    }),
  });

  if (res.status === 429 && attempt <= 4) {
    const backoff = 1500 * attempt;
    console.warn(`[429] Rate limited on "${text}", retrying in ${backoff}ms...`);
    await sleep(backoff);
    return generateMp3(text, outPath, attempt + 1);
  }

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ElevenLabs error ${res.status} for "${text}": ${errText}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 500) {
    throw new Error(`Suspiciously small MP3 (${buf.length} bytes) for "${text}"`);
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, buf);
  return buf.length;
}

async function runPool(tasks, concurrency = 3) {
  const results = [];
  let nextIdx = 0;
  async function worker() {
    while (nextIdx < tasks.length) {
      const idx = nextIdx++;
      results[idx] = await tasks[idx]();
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, tasks.length) }, () => worker()));
  return results;
}

async function main() {
  if (!API_KEY) {
    console.error('Missing ELEVENLABS_API_KEY in .env');
    process.exit(1);
  }

  // Ensure organised directory structure exists
  for (const sub of ['instructions', 'vocabulary', 'questions', 'feedback', 'meanings']) {
    fs.mkdirSync(path.join(BASE_OUT_DIR, sub), { recursive: true });
  }

  const rawTs = fs.readFileSync(LEVEL2_DATA_PATH, 'utf8');
  const match = rawTs.match(/(export const LEVEL2_COLLECTIONS[^=]*=\s*)(\[[\s\S]*?\n\])(;)/);
  if (!match) {
    throw new Error('Could not parse LEVEL2_COLLECTIONS in src/data/level2Vocabulary.ts');
  }
  const collections = JSON.parse(match[2]);

  // Identify unique words that already have audio vs missing audio
  const existingAudioById = new Map();
  const missingWordById = new Map();
  let totalItems = 0;

  for (const col of collections) {
    for (const unit of col.units) {
      for (const item of unit.items) {
        totalItems++;
        if (item.audio && typeof item.audio === 'string' && !item.audio.startsWith('/assets/vocabulary/level2/audio/')) {
          existingAudioById.set(item.id, item.audio);
        }
      }
    }
  }

  for (const col of collections) {
    for (const unit of col.units) {
      for (const item of unit.items) {
        if (!existingAudioById.has(item.id)) {
          missingWordById.set(item.id, item.name);
        }
      }
    }
  }

  console.log(`Level 2 audit: ${totalItems} items, ${existingAudioById.size} unique words reusing existing ElevenLabs R2 audio, ${missingWordById.size} unique words to generate.`);

  let generatedStatic = 0;
  let skippedStatic = 0;
  let generatedVocab = 0;
  let skippedVocab = 0;
  const failed = [];

  // 1. Generate static instruction / question / feedback clips
  const staticTasks = STATIC_CLIPS.map((clip) => async () => {
    const outPath = path.join(BASE_OUT_DIR, clip.folder, clip.file);
    if (fs.existsSync(outPath) && !force) {
      skippedStatic++;
      return;
    }
    try {
      const bytes = await generateMp3(clip.text, outPath);
      generatedStatic++;
      console.log(`[GEN] ${clip.folder}/${clip.file} — "${clip.text}" (${bytes} B)`);
    } catch (err) {
      failed.push({ kind: clip.folder, id: clip.file, text: clip.text, error: err.message });
      console.error(`[FAIL] ${clip.folder}/${clip.file}:`, err.message);
    }
  });
  await runPool(staticTasks, 3);

  // 2. Generate missing vocabulary word clips
  const vocabEntries = Array.from(missingWordById.entries());
  let doneCount = 0;
  const vocabTasks = vocabEntries.map(([id, name]) => async () => {
    const fileName = `${id}.mp3`;
    const outPath = path.join(BASE_OUT_DIR, 'vocabulary', fileName);
    if (fs.existsSync(outPath) && !force) {
      skippedVocab++;
      doneCount++;
      return;
    }
    try {
      const bytes = await generateMp3(`${name}.`, outPath);
      generatedVocab++;
      doneCount++;
      await sleep(350);
      if (doneCount % 15 === 0 || doneCount === vocabEntries.length) {
        console.log(`[VOCAB ${doneCount}/${vocabEntries.length}] Generated "${name}" -> ${fileName} (${bytes} B)`);
      }
    } catch (err) {
      doneCount++;
      failed.push({ kind: 'vocabulary', id, text: name, error: err.message });
      console.error(`[FAIL] vocabulary/${fileName}:`, err.message);
    }
  });
  await runPool(vocabTasks, 1);

  // 3. Update src/data/level2Vocabulary.ts with audio URLs for every item whose audio now exists
  let updatedItems = 0;
  let stillMissingAudio = 0;

  for (const col of collections) {
    for (const unit of col.units) {
      for (const item of unit.items) {
        if (existingAudioById.has(item.id)) {
          if (!item.audio) {
            item.audio = existingAudioById.get(item.id);
            updatedItems++;
          }
        } else {
          const localFile = path.join(BASE_OUT_DIR, 'vocabulary', `${item.id}.mp3`);
          if (fs.existsSync(localFile)) {
            const newUrl = `/assets/vocabulary/level2/audio/vocabulary/${item.id}.mp3`;
            if (item.audio !== newUrl) {
              item.audio = newUrl;
              updatedItems++;
            }
          } else {
            stillMissingAudio++;
          }
        }
      }
    }
  }

  const nextTs = rawTs.replace(
    /(export const LEVEL2_COLLECTIONS[^=]*=\s*)(\[[\s\S]*?\n\])(;)/,
    `$1${JSON.stringify(collections, null, 2)}$3`
  );
  fs.writeFileSync(LEVEL2_DATA_PATH, nextTs, 'utf8');

  // 4. Write manifest
  const manifest = {
    generatedAt: new Date().toISOString(),
    provider: 'elevenlabs',
    voiceId: VOICE_ID,
    voiceName: 'Alice (British English Female)',
    modelId: MODEL_ID,
    voiceSettings: VOICE_SETTINGS,
    stats: {
      totalItems,
      uniqueReusedR2: existingAudioById.size,
      staticClipsTotal: STATIC_CLIPS.length,
      generatedStatic,
      skippedStatic,
      generatedVocab,
      skippedVocab,
      updatedItems,
      stillMissingAudio,
      failedCount: failed.length,
    },
    failed,
  };
  fs.writeFileSync(path.join(BASE_OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));

  console.log('\n=== Level 2 Audio Generation Complete ===');
  console.log(JSON.stringify(manifest.stats, null, 2));
  if (failed.length > 0) {
    console.error('Failed clips:', failed.slice(0, 10));
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
