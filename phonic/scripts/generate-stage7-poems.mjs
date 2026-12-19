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

const AUDIO_ROOT = path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-7/poems');
const WORDS_DIR = path.join(AUDIO_ROOT, 'words');
const SEARCH_WORD_DIRS = [
  { dir: path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-5/poems/words'), urlPrefix: '/assets/audio/phonics/stage-5/poems/words' },
  { dir: path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-6/poems/words'), urlPrefix: '/assets/audio/phonics/stage-6/poems/words' },
  { dir: path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-6/words'), urlPrefix: '/assets/audio/phonics/stage-6/words' },
  { dir: path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-7/words'), urlPrefix: '/assets/audio/phonics/stage-7/words' },
  { dir: path.resolve(process.cwd(), 'public/audio/phonics/words'), urlPrefix: '/audio/phonics/words' },
];
const DATA_OUT = path.resolve(process.cwd(), 'src/components/stage7/stage7PoemData.ts');

const POEMS = [
  {
    level: 6,
    id: 'level6',
    title: 'The Cat and the Rat',
    emoji: '🐱',
    lines: [
      'The cat sat on a mat.',
      'A rat ran to the cat.',
      'The cat said, "Can you tap?"',
      'The rat said, "Yes! Tap, tap!"',
      'They sat and had a nap.',
    ],
  },
  {
    level: 7,
    id: 'level7',
    title: 'The Pig in the Mud',
    emoji: '🐷',
    lines: [
      'A pig is in the mud.',
      'A bug is on the pig.',
      'The pig can dig and dig.',
      'The bug can hop and hop.',
      'The pig and bug stop.',
    ],
  },
  {
    level: 8,
    id: 'level8',
    title: 'The Boy and the Bone',
    emoji: '🐶',
    lines: [
      'A boy has a big pup.',
      'He puts food in a dish.',
      'The pup wags and hops.',
      'The boy says, "Good dog!"',
      'They play out in the sun.',
    ],
  },
];

function extractWordsWithLetterTimings(alignment) {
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
    const clean = rawWord.replace(/[^a-zA-Z']/g, '').toLowerCase();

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
    words: extractWordsWithLetterTimings(data.alignment),
    durationSec: Number(
      (
        data.alignment.character_end_times_seconds[
          data.alignment.character_end_times_seconds.length - 1
        ] ?? 2.0
      ).toFixed(3)
    ),
  };
}

async function fileExists(p) {
  try {
    const st = await fs.stat(p);
    return st.size > 500;
  } catch {
    return false;
  }
}

async function generateWordMp3(word, outPath) {
  if (await fileExists(outPath)) return { cached: true };
  const promptText = `${word.charAt(0).toUpperCase()}${word.slice(1)}.`;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text: promptText,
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
  return { cached: false };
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

    console.log(`Generating Stage 7 Level ${poem.level}: ${poem.title}...`);
    const linesData = [];

    for (let idx = 0; idx < poem.lines.length; idx++) {
      const lineNum = idx + 1;
      const lineText = poem.lines[idx];

      const normalPath = path.join(poemDir, `line${lineNum}.mp3`);
      const slowPath = path.join(slowDir, `line${lineNum}.mp3`);

      const normalRes = await generateLine(lineText, 0.92, normalPath);
      console.log(`  ${poem.id}/line${lineNum}.mp3 (${normalRes.bytes} bytes, ${normalRes.durationSec}s)`);

      const slowRes = await generateLine(lineText, 0.70, slowPath);
      console.log(`  ${poem.id}/slow/line${lineNum}.mp3 (${slowRes.bytes} bytes, ${slowRes.durationSec}s)`);

      for (const w of normalRes.words) {
        if (w.clean) uniqueWords.add(w.clean);
      }

      linesData.push({
        lineNumber: lineNum,
        text: lineText,
        normalAudioUrl: `/assets/audio/phonics/stage-7/poems/${poem.id}/line${lineNum}.mp3`,
        slowAudioUrl: `/assets/audio/phonics/stage-7/poems/${poem.id}/slow/line${lineNum}.mp3`,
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

  console.log(`Resolving/generating word audio (${uniqueWords.size} unique words)...`);
  const wordAudioMap = {};
  for (const word of Array.from(uniqueWords).sort()) {
    if (word === 'the') {
      wordAudioMap[word] = '/assets/audio/phonics/stage-6/poems/words/the_consonant.mp3';
      continue;
    }

    const slug = word.replace(/'/g, '');
    let foundUrl = null;
    for (const loc of SEARCH_WORD_DIRS) {
      if (await fileExists(path.join(loc.dir, `${slug}.mp3`))) {
        foundUrl = `${loc.urlPrefix}/${slug}.mp3`;
        break;
      }
    }

    if (foundUrl) {
      wordAudioMap[word] = foundUrl;
      console.log(`  reused: ${word} -> ${foundUrl}`);
    } else {
      const outPath = path.join(WORDS_DIR, `${slug}.mp3`);
      const res = await generateWordMp3(word, outPath);
      wordAudioMap[word] = `/assets/audio/phonics/stage-7/poems/words/${slug}.mp3`;
      console.log(`  generated: words/${slug}.mp3${res.cached ? ' (cached)' : ''}`);
    }
  }

  const tsContent = `// Auto-generated by scripts/generate-stage7-poems.mjs with ElevenLabs character timestamps
import type { Stage5Poem } from '../stage5/stage5PoemData';

export type Stage7Poem = Omit<Stage5Poem, 'level'> & { level: 6 | 7 | 8 };

export const STAGE7_POEM_WORD_AUDIO: Record<string, string> = ${JSON.stringify(
    wordAudioMap,
    null,
    2
  )};

export const STAGE7_POEMS: Record<6 | 7 | 8, Stage7Poem> = ${JSON.stringify(
    Object.fromEntries(generatedPoems.map((p) => [p.level, p])),
    null,
    2
  )} as Record<6 | 7 | 8, Stage7Poem>;
`;

  await fs.writeFile(DATA_OUT, tsContent, 'utf8');
  console.log(`Wrote ${DATA_OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
