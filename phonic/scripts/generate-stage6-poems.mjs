import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('Error: ELEVENLABS_API_KEY environment variable is required.');
  process.exit(1);
}

// Alice (Xb7hH8MSUJpSbSDYk0k2): warm, natural British English storyteller/teacher voice
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

const AUDIO_ROOT = path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-6/poems');
const WORDS_DIR = path.join(AUDIO_ROOT, 'words');
const STAGE5_WORDS_DIR = path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-5/poems/words');
const STAGE6_WORDS_DIR = path.resolve(process.cwd(), 'public/assets/audio/phonics/stage-6/words');
const CORE_WORDS_DIR = path.resolve(process.cwd(), 'public/audio/phonics/words');
const DATA_OUT = path.resolve(process.cwd(), 'src/components/stage6/stage6PoemData.ts');

const POEMS = [
  {
    level: 6,
    id: 'level6',
    title: 'The Rainy Day',
    emoji: '🌧️',
    lines: [
      'Rain, rain, rain all day,',
      'A snail is on the way.',
      'He sees a bee in a tree,',
      'The bee says, "Come and play!"',
      'They eat and sleep all day.',
    ],
  },
  {
    level: 7,
    id: 'level7',
    title: 'The Goat and the Boat',
    emoji: '🐐',
    lines: [
      'A goat is in a boat,',
      'He has a big red coat.',
      'He sees a crow in the snow,',
      'The goat says, "Hello!"',
      'The crow says, "Let\'s go!"',
    ],
  },
  {
    level: 8,
    id: 'level8',
    title: 'The Boy and the Coin',
    emoji: '🪙',
    lines: [
      'A boy has a coin,',
      'A toy and a pie.',
      'He puts them in a box,',
      'Then says, "Oh, my!"',
      'He finds them and jumps for joy!',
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

  const cleanFile = word.replace(/[^a-z']/g, '');
  const promptText =
    cleanFile === 'lets' || cleanFile === "let's"
      ? "Let's."
      : `${cleanFile.charAt(0).toUpperCase()}${cleanFile.slice(1)}.`;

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

    console.log(`Generating Stage 6 Level ${poem.level}: ${poem.title}...`);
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
        normalAudioUrl: `/assets/audio/phonics/stage-6/poems/${poem.id}/line${lineNum}.mp3`,
        slowAudioUrl: `/assets/audio/phonics/stage-6/poems/${poem.id}/slow/line${lineNum}.mp3`,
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

  // Extract contextual unstressed "the" (/ðə/, before consonant) from Level 7 slow line 4 ("The goat says...")
  const lvl7Line4Slow = path.join(AUDIO_ROOT, 'level7/slow/line4.mp3');
  const lvl7Line4Words = generatedPoems[1].lines[3].slowWords;
  const theWord = lvl7Line4Words[0];
  const theOut = path.join(WORDS_DIR, 'the_consonant.mp3');
  if (theWord) {
    await execFileAsync('ffmpeg', [
      '-y',
      '-loglevel',
      'error',
      '-ss',
      String(Math.max(0, theWord.startSec)),
      '-to',
      String(theWord.endSec + 0.04),
      '-i',
      lvl7Line4Slow,
      '-af',
      'afade=t=out:st=' + Math.max(0, theWord.endSec - theWord.startSec) + ':d=0.04',
      theOut,
    ]);
    console.log('  Extracted contextual unstressed "the" (/ðə/) -> words/the_consonant.mp3');
  }

  console.log(`Resolving/generating word audio (${uniqueWords.size} unique words)...`);
  const wordAudioMap = {};
  for (const word of Array.from(uniqueWords).sort()) {
    if (word === 'the') {
      wordAudioMap[word] = '/assets/audio/phonics/stage-6/poems/words/the_consonant.mp3';
      continue;
    }

    const slug = word.replace(/'/g, '');
    const s5Path = path.join(STAGE5_WORDS_DIR, `${slug}.mp3`);
    const s6Path = path.join(STAGE6_WORDS_DIR, `${slug}.mp3`);
    const corePath = path.join(CORE_WORDS_DIR, `${slug}.mp3`);

    if (await fileExists(s5Path)) {
      wordAudioMap[word] = `/assets/audio/phonics/stage-5/poems/words/${slug}.mp3`;
      console.log(`  reused stage-5 poem word: ${word}`);
    } else if (await fileExists(s6Path)) {
      wordAudioMap[word] = `/assets/audio/phonics/stage-6/words/${slug}.mp3`;
      console.log(`  reused stage-6 word: ${word}`);
    } else if (await fileExists(corePath)) {
      wordAudioMap[word] = `/audio/phonics/words/${slug}.mp3`;
      console.log(`  reused core word: ${word}`);
    } else {
      const outPath = path.join(WORDS_DIR, `${slug}.mp3`);
      const res = await generateWordMp3(word, outPath);
      wordAudioMap[word] = `/assets/audio/phonics/stage-6/poems/words/${slug}.mp3`;
      console.log(`  generated words/${slug}.mp3${res.cached ? ' (cached)' : ''}`);
    }
  }

  const tsContent = `// Auto-generated by scripts/generate-stage6-poems.mjs with ElevenLabs character timestamps
import type { Stage5Poem } from '../stage5/stage5PoemData';

export type Stage6Poem = Omit<Stage5Poem, 'level'> & { level: 6 | 7 | 8 };

export const STAGE6_POEM_WORD_AUDIO: Record<string, string> = ${JSON.stringify(
    wordAudioMap,
    null,
    2
  )};

export const STAGE6_POEMS: Record<6 | 7 | 8, Stage6Poem> = ${JSON.stringify(
    Object.fromEntries(generatedPoems.map((p) => [p.level, p])),
    null,
    2
  )} as Record<6 | 7 | 8, Stage6Poem>;
`;

  await fs.writeFile(DATA_OUT, tsContent, 'utf8');
  console.log(`Wrote ${DATA_OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
