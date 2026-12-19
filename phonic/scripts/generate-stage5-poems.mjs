import fs from 'node:fs/promises';
import path from 'node:path';

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('Error: ELEVENLABS_API_KEY environment variable is required.');
  process.exit(1);
}

// Alice (Xb7hH8MSUJpSbSDYk0k2): warm, natural British English storyteller/teacher voice
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

const AUDIO_ROOT = path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-5/poems');
const WORDS_DIR = path.join(AUDIO_ROOT, 'words');
const DATA_OUT = path.resolve(process.cwd(), 'src/components/stage5/stage5PoemData.ts');

const POEMS = [
  {
    level: 5,
    id: 'level5',
    title: 'The Fish and the Ship',
    emoji: '🐟',
    lines: [
      'A fish can swim and hop.',
      'It sees a ship at sea.',
      'The ship is big and fast.',
      'The fish swims back to its nest.',
    ],
  },
  {
    level: 6,
    id: 'level6',
    title: 'The Cat and the Hat',
    emoji: '🐱',
    lines: [
      'A cat has a hat.',
      'The hat is on the cat.',
      'The cat can hop and sit.',
      'The cat naps in the hat.',
    ],
  },
  {
    level: 7,
    id: 'level7',
    title: 'The Big Shop',
    emoji: '🏪',
    lines: [
      'This is a big shop.',
      'A man has a bag.',
      'He puts cash in the bag.',
      'Then he can go home.',
    ],
  },
];

function extractWordsWithLetterTimings(text, alignment) {
  const chars = alignment.characters;
  const starts = alignment.character_start_times_seconds;
  const ends = alignment.character_end_times_seconds;

  const words = [];
  let i = 0;
  let wordIdx = 0;

  while (i < chars.length) {
    while (i < chars.length && /\s/.test(chars[i])) i++;
    if (i >= chars.length) break;

    const wordStartIdx = i;
    const letters = [];
    let rawWord = '';

    while (i < chars.length && !/\s/.test(chars[i])) {
      rawWord += chars[i];
      if (/[a-zA-Z]/.test(chars[i])) {
        letters.push({
          char: chars[i],
          startSec: Number(starts[i].toFixed(3)),
          endSec: Number(ends[i].toFixed(3)),
        });
      }
      i++;
    }

    const startSec = Number(starts[wordStartIdx].toFixed(3));
    const endSec = Number(ends[i - 1].toFixed(3));
    const clean = rawWord.replace(/[^a-zA-Z]/g, '').toLowerCase();

    words.push({
      id: `w-${++wordIdx}`,
      text: rawWord,
      clean,
      startSec,
      endSec,
      letters,
    });
  }

  return words;
}

async function generateLine(text, speed, outPath) {
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/with-timestamps`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: {
          stability: 0.68,
          similarity_boost: 0.78,
          style: 0.25,
          use_speaker_boost: true,
          speed,
        },
      }),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ElevenLabs failed (${res.status}) for "${text}": ${errText}`);
  }

  const data = await res.json();
  const buf = Buffer.from(data.audio_base64, 'base64');
  await fs.writeFile(outPath, buf);

  return {
    bytes: buf.length,
    words: extractWordsWithLetterTimings(text, data.alignment),
    durationSec: Number(
      (
        data.alignment.character_end_times_seconds[
          data.alignment.character_end_times_seconds.length - 1
        ] ?? 2.0
      ).toFixed(3)
    ),
  };
}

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
        speed: 0.82,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ElevenLabs word TTS failed (${res.status}) for "${word}": ${errText}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(outPath, buf);
  return { bytes: buf.length, cached: false };
}

async function main() {
  await fs.mkdir(WORDS_DIR, { recursive: true });
  const generatedPoems = [];
  const uniqueWords = new Set();

  for (const poem of POEMS) {
    const poemDir = path.join(AUDIO_ROOT, poem.id);
    const slowDir = path.join(poemDir, 'slow');
    await fs.mkdir(poemDir, { recursive: true });
    await fs.mkdir(slowDir, { recursive: true });

    console.log(`Generating Level ${poem.level}: ${poem.title}...`);
    const linesData = [];

    for (let idx = 0; idx < poem.lines.length; idx++) {
      const lineNum = idx + 1;
      const lineText = poem.lines[idx];

      const normalPath = path.join(poemDir, `line${lineNum}.mp3`);
      const slowPath = path.join(slowDir, `line${lineNum}.mp3`);

      const normalRes = await generateLine(lineText, 0.92, normalPath);
      console.log(`  ${poem.id}/line${lineNum}.mp3 (${normalRes.bytes} bytes, ${normalRes.durationSec}s)`);

      // Dedicated slow beginner-reader delivery (0.70x)
      const slowRes = await generateLine(lineText, 0.70, slowPath);
      console.log(`  ${poem.id}/slow/line${lineNum}.mp3 (${slowRes.bytes} bytes, ${slowRes.durationSec}s)`);

      for (const w of normalRes.words) {
        if (w.clean) uniqueWords.add(w.clean);
      }

      linesData.push({
        lineNumber: lineNum,
        text: lineText,
        normalAudioUrl: `/assets/audio/phonics/stage-5/poems/${poem.id}/line${lineNum}.mp3`,
        slowAudioUrl: `/assets/audio/phonics/stage-5/poems/${poem.id}/slow/line${lineNum}.mp3`,
        normalDurationSec: normalRes.durationSec,
        slowDurationSec: slowRes.durationSec,
        normalWords: normalRes.words,
        slowWords: slowRes.words,
      });
    }

    generatedPoems.push({
      level: poem.level,
      id: poem.id,
      title: poem.title,
      emoji: poem.emoji,
      lines: linesData,
    });
  }

  console.log(`Generating shared word audio library (${uniqueWords.size} unique words)...`);
  const wordAudioMap = {};
  for (const word of Array.from(uniqueWords).sort()) {
    const outPath = path.join(WORDS_DIR, `${word}.mp3`);
    const res = await generateWordMp3(word, outPath);
    wordAudioMap[word] = `/assets/audio/phonics/stage-5/poems/words/${word}.mp3`;
    console.log(`  words/${word}.mp3 (${res.bytes} bytes${res.cached ? ', cached' : ''})`);
  }

  const tsContent = `// Auto-generated by scripts/generate-stage5-poems.mjs with ElevenLabs character timestamps
export interface Stage5PoemLetterTiming {
  char: string;
  startSec: number;
  endSec: number;
}

export interface Stage5PoemWordTiming {
  id: string;
  text: string;
  clean: string;
  startSec: number;
  endSec: number;
  letters: Stage5PoemLetterTiming[];
}

export interface Stage5PoemLine {
  lineNumber: number;
  text: string;
  normalAudioUrl: string;
  slowAudioUrl: string;
  normalDurationSec: number;
  slowDurationSec: number;
  normalWords: Stage5PoemWordTiming[];
  slowWords: Stage5PoemWordTiming[];
}

export interface Stage5Poem {
  level: 5 | 6 | 7;
  id: string;
  title: string;
  emoji: string;
  lines: Stage5PoemLine[];
}

export const STAGE5_POEM_WORD_AUDIO: Record<string, string> = ${JSON.stringify(
    wordAudioMap,
    null,
    2
  )};

export const STAGE5_POEMS: Record<5 | 6 | 7, Stage5Poem> = ${JSON.stringify(
    Object.fromEntries(generatedPoems.map((p) => [p.level, p])),
    null,
    2
  )} as Record<5 | 6 | 7, Stage5Poem>;
`;

  await fs.writeFile(DATA_OUT, tsContent, 'utf8');
  console.log(`Wrote ${DATA_OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
