import fs from 'node:fs/promises';
import path from 'node:path';

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('Error: ELEVENLABS_API_KEY environment variable is required.');
  process.exit(1);
}

// Alice (Xb7hH8MSUJpSbSDYk0k2): clear, warm British educator voice
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

const OUT_BASE = path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-5');

const SOUND_FILES = [
  {
    filename: 'sh.mp3',
    text: 'Shhh. S and H work together to make one sound: shhh, as in ship.',
  },
  {
    filename: 'ch.mp3',
    text: 'Ch! C and H work together to make one sound: ch, as in chip.',
  },
  {
    filename: 'th_unvoiced.mp3',
    text: 'Unvoiced T H is a soft, quiet breath sound, as in thin, and thick.',
  },
  {
    filename: 'th_voiced.mp3',
    text: 'Voiced T H has a gentle buzz, as in this, and that.',
  },
  {
    filename: 'wh.mp3',
    text: 'Wuh. W and H work together to make the wuh sound, as in when, and which.',
  },
];

const WORDS = [
  'ship',
  'shop',
  'fish',
  'cash',
  'chip',
  'chin',
  'rich',
  'chat',
  'bath',
  'thin',
  'thick',
  'this',
  'that',
  'when',
  'which',
];

async function generateMp3(text, outPath) {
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
      voice_settings: {
        stability: 0.78,
        similarity_boost: 0.78,
        style: 0.15,
        use_speaker_boost: true,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ElevenLabs TTS failed (${res.status}) for "${text}": ${errText}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(outPath, buf);
  return buf.length;
}

async function main() {
  const soundsDir = path.join(OUT_BASE, 'sounds');
  const wordsDir = path.join(OUT_BASE, 'words');
  await fs.mkdir(soundsDir, { recursive: true });
  await fs.mkdir(wordsDir, { recursive: true });

  console.log('Generating Stage 5 sound team audio files...');
  for (const item of SOUND_FILES) {
    const outPath = path.join(soundsDir, item.filename);
    const bytes = await generateMp3(item.text, outPath);
    console.log(`  sounds/${item.filename} (${bytes} bytes)`);
  }

  console.log('Generating Stage 5 word audio files...');
  for (const word of WORDS) {
    const outPath = path.join(wordsDir, `${word}.mp3`);
    // Capitalize with trailing period for natural standalone word pronunciation
    const prompt = `${word.charAt(0).toUpperCase()}${word.slice(1)}.`;
    const bytes = await generateMp3(prompt, outPath);
    console.log(`  words/${word}.mp3 (${bytes} bytes)`);
  }

  console.log('Done! Generated all 20 Stage 5 audio files.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
