import fs from 'node:fs/promises';
import path from 'node:path';

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('Error: ELEVENLABS_API_KEY environment variable is required.');
  process.exit(1);
}

// Alice (Xb7hH8MSUJpSbSDYk0k2): warm, natural British English educator voice
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

const OUT_DIR = path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-6/words');

// Only the 18 Stage 6 words not already present in public/audio/phonics/words/
const MISSING_WORDS = [
  'tail',
  'pain',
  'day',
  'play',
  'stay',
  'tree',
  'see',
  'eat',
  'sea',
  'read',
  'road',
  'snow',
  'grow',
  'pie',
  'tie',
  'soil',
  'cloud',
  'shout',
];

async function generateWordMp3(word, outPath) {
  try {
    const st = await fs.stat(outPath);
    if (st.size > 1000) return { bytes: st.size, cached: true };
  } catch {
    // not cached yet
  }

  const prompt = `${word.charAt(0).toUpperCase()}${word.slice(1)}.`;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: prompt,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.78,
        similarity_boost: 0.78,
        style: 0.15,
        use_speaker_boost: true,
        speed: 0.85,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ElevenLabs TTS failed (${res.status}) for "${word}": ${errText}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(outPath, buf);
  return { bytes: buf.length, cached: false };
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  console.log(`Generating ${MISSING_WORDS.length} Stage 6 word audio files...`);
  for (const word of MISSING_WORDS) {
    const outPath = path.join(OUT_DIR, `${word}.mp3`);
    const res = await generateWordMp3(word, outPath);
    console.log(`  words/${word}.mp3 (${res.bytes} bytes${res.cached ? ', cached' : ''})`);
  }
  console.log('Done!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
