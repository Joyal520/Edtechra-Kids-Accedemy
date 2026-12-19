import fs from 'node:fs/promises';
import fssync from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { build } from 'esbuild';
import {
  DEFAULT_MODEL_ID,
  DEFAULT_VOICE_ID,
  fetchElevenLabs,
} from './elevenlabs-client.mjs';

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const PUB_DIR = path.resolve(ROOT, 'public');
const AUDIO_OUT_ROOT = path.join(PUB_DIR, 'assets/audio/phonics/reading-adventures');
const WORDS_OUT_DIR = path.join(AUDIO_OUT_ROOT, 'words');
const MANIFEST_PATH = path.join(PUB_DIR, 'audio/phonics/manifest.json');
const CACHE_PATH = path.resolve(ROOT, 'scripts/audio/reading-adventures-cache.json');
const TS_OUT_PATH = path.resolve(ROOT, 'src/components/reading/readingAdventuresAudio.ts');

const SEARCH_WORD_DIRS = [
  { dir: 'assets/audio/phonics/stage-8/words', urlPrefix: '/assets/audio/phonics/stage-8/words' },
  { dir: 'assets/audio/phonics/stage-9/words', urlPrefix: '/assets/audio/phonics/stage-9/words' },
  { dir: 'assets/audio/phonics/stage-7/words', urlPrefix: '/assets/audio/phonics/stage-7/words' },
  { dir: 'assets/audio/phonics/stage-6/words', urlPrefix: '/assets/audio/phonics/stage-6/words' },
  { dir: 'assets/audio/phonics/stage-5/words', urlPrefix: '/assets/audio/phonics/stage-5/words' },
  { dir: 'assets/audio/phonics/stage-5/poems/words', urlPrefix: '/assets/audio/phonics/stage-5/poems/words' },
  { dir: 'assets/audio/phonics/stage-6/poems/words', urlPrefix: '/assets/audio/phonics/stage-6/poems/words' },
  { dir: 'assets/audio/phonics/stage-7/poems/words', urlPrefix: '/assets/audio/phonics/stage-7/poems/words' },
  { dir: 'audio/phonics/stage2-words', urlPrefix: '/audio/phonics/stage2-words' },
  { dir: 'audio/phonics/words', urlPrefix: '/audio/phonics/words' },
  { dir: 'assets/audio/phonics/word-connect', urlPrefix: '/assets/audio/phonics/word-connect' },
];

async function loadReadingMaterials() {
  const result = await build({
    entryPoints: [path.resolve(ROOT, 'src/components/reading/readingAdventuresData.ts')],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  const mod = await import(dataUrl);
  return mod.READING_MATERIALS;
}

async function fileValid(filePath, minBytes = 800) {
  try {
    const st = await fs.stat(filePath);
    return st.size >= minBytes;
  } catch {
    return false;
  }
}

function extractWordsWithLetterTimings(alignment) {
  const chars = alignment.characters || [];
  const starts = alignment.character_start_times_seconds || [];
  const ends = alignment.character_end_times_seconds || [];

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
          startSec: Number((starts[i] ?? 0).toFixed(3)),
          endSec: Number((ends[i] ?? 0).toFixed(3)),
        });
      }
      i++;
    }

    const startSec = Number((starts[wordStartIdx] ?? 0).toFixed(3));
    const endSec = Number((ends[i - 1] ?? startSec + 0.25).toFixed(3));
    const clean = rawWord
      .replace(/[^a-zA-Z']/g, '')
      .replace(/^'+|'+$/g, '')
      .toLowerCase();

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

function buildEstimatedWords(text, durationSec) {
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  const activeDur = Math.max(0.4, durationSec * 0.9);
  const totalChars = Math.max(1, tokens.reduce((s, t) => s + t.length, 0));
  let cursor = 0.04;
  return tokens.map((rawWord, idx) => {
    const share = (rawWord.length / totalChars) * activeDur;
    const startSec = Number(cursor.toFixed(3));
    const endSec = Number((cursor + share).toFixed(3));
    const alphaChars = rawWord.split('').filter((c) => /[a-zA-Z]/.test(c));
    const letterDur = share / Math.max(1, alphaChars.length);
    let lIdx = 0;
    const letters = [];
    for (const ch of rawWord) {
      if (/[a-zA-Z]/.test(ch)) {
        letters.push({
          char: ch,
          startSec: Number((cursor + lIdx * letterDur).toFixed(3)),
          endSec: Number((cursor + (lIdx + 1) * letterDur).toFixed(3)),
        });
        lIdx++;
      }
    }
    cursor += share;
    const clean = rawWord
      .replace(/[^a-zA-Z']/g, '')
      .replace(/^'+|'+$/g, '')
      .toLowerCase();
    return {
      id: `w-${idx + 1}`,
      text: rawWord,
      clean,
      startSec,
      endSec,
      letters,
    };
  });
}

async function probeDurationSec(filePath) {
  const ffprobeBins = [
    'ffprobe',
    'C:\\Users\\hecsb\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-8.1-full_build\\bin\\ffprobe.exe',
  ];
  for (const bin of ffprobeBins) {
    try {
      const { stdout } = await execFileAsync(bin, [
        '-v', 'error',
        '-show_entries', 'format=duration',
        '-of', 'default=noprint_wrappers=1:nokey=1',
        filePath,
      ]);
      const dur = parseFloat(stdout.trim());
      if (Number.isFinite(dur) && dur > 0) return Number(dur.toFixed(3));
    } catch {
      // try next
    }
  }
  return 2.0;
}

// Local offline British Kokoro fallback ONLY if all ElevenLabs keys hit quota exhaustion
let kokoroExhaustedMode = false;
async function synthesizeWithKokoroBatch(jobs) {
  if (jobs.length === 0) return;
  const pyBin = 'C:\\Users\\hecsb\\kokoro\\venv\\Scripts\\python.exe';
  const ffmpegBin =
    'C:\\Users\\hecsb\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\\ffmpeg-8.1-full_build\\bin\\ffmpeg.exe';
  const tmpJson = path.resolve(ROOT, 'scripts/audio/kokoro-reading-jobs.tmp.json');
  await fs.writeFile(tmpJson, JSON.stringify(jobs), 'utf8');

  const pyCode = `
import json, os, subprocess, tempfile
os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["TRANSFORMERS_OFFLINE"] = "1"
import numpy as np, soundfile as sf
from kokoro import KPipeline

jobs = json.load(open(${JSON.stringify(tmpJson)}, "r", encoding="utf-8"))
pipe = KPipeline(lang_code="b", repo_id="hexgrad/Kokoro-82M")
ffmpeg = ${JSON.stringify(ffmpegBin)}

for j in jobs:
    os.makedirs(os.path.dirname(j["outPath"]), exist_ok=True)
    chunks = []
    for _, _, audio in pipe(j["text"], voice="bf_emma", speed=j["speed"]):
        if audio is not None:
            chunks.append(np.asarray(audio, dtype=np.float32))
    if not chunks:
        continue
    wav = np.concatenate(chunks)
    peak = float(np.max(np.abs(wav))) if len(wav) else 0.0
    if peak > 1e-4:
        wav = wav * (0.85 / peak)
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tf:
        tmp_wav = tf.name
    sf.write(tmp_wav, wav, 24000)
    subprocess.run([ffmpeg, "-y", "-loglevel", "error", "-i", tmp_wav, "-ac", "1", "-ar", "24000", "-b:a", "64k", j["outPath"]], check=True)
    os.remove(tmp_wav)
`;
  await execFileAsync(pyBin, ['-c', pyCode], { maxBuffer: 20 * 1024 * 1024 });
  await fs.unlink(tmpJson).catch(() => {});
}

async function generateLineWithTimestamps(text, speed, outPath, textDedupeMap) {
  const dedupeKey = `${speed}::${text}`;
  if (textDedupeMap.has(dedupeKey)) {
    const prev = textDedupeMap.get(dedupeKey);
    if (prev.outPath !== outPath && fssync.existsSync(prev.outPath)) {
      await fs.mkdir(path.dirname(outPath), { recursive: true });
      await fs.copyFile(prev.outPath, outPath);
    }
    return {
      bytes: prev.bytes,
      durationSec: prev.durationSec,
      words: prev.words,
      reused: true,
    };
  }

  await fs.mkdir(path.dirname(outPath), { recursive: true });
  const { res } = await fetchElevenLabs(`/v1/text-to-speech/${DEFAULT_VOICE_ID}/with-timestamps`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      model_id: DEFAULT_MODEL_ID,
      voice_settings: {
        stability: 0.68,
        similarity_boost: 0.78,
        style: 0.24,
        use_speaker_boost: true,
        speed,
      },
    }),
  });

  const data = await res.json();
  const buf = Buffer.from(data.audio_base64, 'base64');
  await fs.writeFile(outPath, buf);

  const endTimes = data.alignment?.character_end_times_seconds || [];
  const durationSec = Number((endTimes[endTimes.length - 1] ?? 2.0).toFixed(3));
  const words = extractWordsWithLetterTimings(data.alignment);

  const entry = { outPath, bytes: buf.length, durationSec, words };
  textDedupeMap.set(dedupeKey, entry);
  return { bytes: buf.length, durationSec, words, reused: false };
}

async function generatePlainMp3(text, speed, outPath, style = 0.16) {
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  const { res } = await fetchElevenLabs(`/v1/text-to-speech/${DEFAULT_VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: DEFAULT_MODEL_ID,
      voice_settings: {
        stability: 0.76,
        similarity_boost: 0.78,
        style,
        use_speaker_boost: true,
        speed,
      },
    }),
  });
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(outPath, buf);
  return buf;
}

async function runPool(items, concurrency, worker) {
  let idx = 0;
  const runners = Array.from({ length: concurrency }, async () => {
    while (idx < items.length) {
      const cur = idx++;
      await worker(items[cur], cur);
    }
  });
  await Promise.all(runners);
}

async function main() {
  const force = process.argv.includes('--force');
  const materials = await loadReadingMaterials();
  console.log(`Loaded ${materials.length} Reading Adventures materials.`);

  await fs.mkdir(WORDS_OUT_DIR, { recursive: true });
  await fs.mkdir(path.dirname(CACHE_PATH), { recursive: true });

  let cache = { lines: {} };
  if (!force && fssync.existsSync(CACHE_PATH)) {
    try {
      cache = JSON.parse(await fs.readFile(CACHE_PATH, 'utf8'));
      if (!cache.lines) cache.lines = {};
    } catch {
      cache = { lines: {} };
    }
  }

  const textDedupeMap = new Map();
  // Seed dedupe map from valid cached files
  for (const [, val] of Object.entries(cache.lines)) {
    if (val?.text && val?.speed && val?.outPath && fssync.existsSync(val.outPath)) {
      textDedupeMap.set(`${val.speed}::${val.text}`, val);
    }
  }

  // -------------------------------------------------------------------------
  // PHASE 1: Generate Normal (0.92x) & Slow (0.70x) Line Voiceovers + Timings
  // -------------------------------------------------------------------------
  const lineTasks = [];
  for (const mat of materials) {
    const matDir = path.join(AUDIO_OUT_ROOT, mat.id);
    const slowDir = path.join(matDir, 'slow');
    for (let i = 0; i < mat.lines.length; i++) {
      const lineNum = i + 1;
      const text = mat.lines[i];
      lineTasks.push({
        cacheKey: `${mat.id}:normal:${lineNum}`,
        matId: mat.id,
        lineNum,
        mode: 'normal',
        speed: 0.92,
        text,
        outPath: path.join(matDir, `line${lineNum}.mp3`),
        url: `/assets/audio/phonics/reading-adventures/${mat.id}/line${lineNum}.mp3`,
      });
      lineTasks.push({
        cacheKey: `${mat.id}:slow:${lineNum}`,
        matId: mat.id,
        lineNum,
        mode: 'slow',
        speed: 0.70,
        text,
        outPath: path.join(slowDir, `line${lineNum}.mp3`),
        url: `/assets/audio/phonics/reading-adventures/${mat.id}/slow/line${lineNum}.mp3`,
      });
    }
  }

  const pendingKokoroLines = [];
  let completedLines = 0;

  // Run sequential or small pool=2 so dedupe map catches identical lines deterministically
  await runPool(lineTasks, 2, async (task) => {
    const cached = cache.lines[task.cacheKey];
    if (
      !force &&
      cached &&
      cached.text === task.text &&
      Array.isArray(cached.words) &&
      (await fileValid(task.outPath))
    ) {
      completedLines++;
      return;
    }

    if (kokoroExhaustedMode) {
      pendingKokoroLines.push(task);
      return;
    }

    try {
      const res = await generateLineWithTimestamps(
        task.text,
        task.speed,
        task.outPath,
        textDedupeMap
      );
      cache.lines[task.cacheKey] = {
        text: task.text,
        speed: task.speed,
        outPath: task.outPath,
        bytes: res.bytes,
        durationSec: res.durationSec,
        words: res.words,
      };
      completedLines++;
      if (completedLines % 20 === 0 || completedLines === lineTasks.length) {
        console.log(`  [Lines] ${completedLines}/${lineTasks.length} ready`);
        await fs.writeFile(CACHE_PATH, JSON.stringify(cache, null, 2), 'utf8');
      }
    } catch (err) {
      if (/quota_exceeded|No usable ElevenLabs/i.test(String(err))) {
        console.warn(`[Fallback] ElevenLabs quota reached during lines; queuing remaining for British Kokoro fallback.`);
        kokoroExhaustedMode = true;
        pendingKokoroLines.push(task);
      } else {
        throw err;
      }
    }
  });

  if (pendingKokoroLines.length > 0) {
    console.log(`Synthesizing ${pendingKokoroLines.length} remaining lines via local British Kokoro (bf_emma)...`);
    await synthesizeWithKokoroBatch(
      pendingKokoroLines.map((t) => ({
        text: t.text,
        speed: t.mode === 'slow' ? 0.74 : 0.94,
        outPath: t.outPath,
      }))
    );
    for (const t of pendingKokoroLines) {
      const dur = await probeDurationSec(t.outPath);
      const st = await fs.stat(t.outPath);
      cache.lines[t.cacheKey] = {
        text: t.text,
        speed: t.speed,
        outPath: t.outPath,
        bytes: st.size,
        durationSec: dur,
        words: buildEstimatedWords(t.text, dur),
      };
    }
  }
  await fs.writeFile(CACHE_PATH, JSON.stringify(cache, null, 2), 'utf8');

  // -------------------------------------------------------------------------
  // PHASE 2: Resolve & Generate All Unique Tap-to-Hear Word MP3s + Sync Manifest
  // -------------------------------------------------------------------------
  const uniqueWords = new Set();
  for (const mat of materials) {
    for (const line of mat.lines) {
      for (const tok of line.split(/\s+/)) {
        const clean = tok
          .toLowerCase()
          .replace(/[^a-z']/g, '')
          .replace(/^'+|'+$/g, '');
        if (clean) uniqueWords.add(clean);
      }
    }
  }

  const wordAudioMap = {};
  const missingWordTasks = [];
  for (const word of Array.from(uniqueWords).sort()) {
    if (word === 'the') {
      const theCons = path.join(PUB_DIR, 'assets/audio/phonics/stage-6/poems/words/the_consonant.mp3');
      if (await fileValid(theCons, 500)) {
        wordAudioMap[word] = '/assets/audio/phonics/stage-6/poems/words/the_consonant.mp3';
        continue;
      }
    }

    const slug = word.replace(/'/g, '');
    let existingUrl = null;
    for (const loc of SEARCH_WORD_DIRS) {
      const p1 = path.join(PUB_DIR, loc.dir, `${word}.mp3`);
      const p2 = path.join(PUB_DIR, loc.dir, `${slug}.mp3`);
      if (await fileValid(p1, 500)) {
        existingUrl = `${loc.urlPrefix}/${word}.mp3`;
        break;
      }
      if (await fileValid(p2, 500)) {
        existingUrl = `${loc.urlPrefix}/${slug}.mp3`;
        break;
      }
    }

    if (existingUrl) {
      wordAudioMap[word] = existingUrl;
    } else {
      const outPath = path.join(WORDS_OUT_DIR, `${slug}.mp3`);
      const url = `/assets/audio/phonics/reading-adventures/words/${slug}.mp3`;
      wordAudioMap[word] = url;
      if (force || !(await fileValid(outPath, 500))) {
        missingWordTasks.push({ word, slug, outPath, url });
      }
    }
  }

  console.log(
    `[Words] ${uniqueWords.size} unique words (${uniqueWords.size - missingWordTasks.length} cached/reused, ${missingWordTasks.length} to generate)`
  );

  const pendingKokoroWords = [];
  await runPool(missingWordTasks, 2, async (task) => {
    if (kokoroExhaustedMode) {
      pendingKokoroWords.push(task);
      return;
    }
    try {
      const prompt = `${task.word.charAt(0).toUpperCase()}${task.word.slice(1)}.`;
      await generatePlainMp3(prompt, 0.84, task.outPath, 0.14);
    } catch (err) {
      if (/quota_exceeded|No usable ElevenLabs/i.test(String(err))) {
        kokoroExhaustedMode = true;
        pendingKokoroWords.push(task);
      } else {
        throw err;
      }
    }
  });

  if (pendingKokoroWords.length > 0) {
    console.log(`Synthesizing ${pendingKokoroWords.length} remaining words via local British Kokoro (bf_emma)...`);
    await synthesizeWithKokoroBatch(
      pendingKokoroWords.map((t) => ({
        text: `${t.word.charAt(0).toUpperCase()}${t.word.slice(1)}.`,
        speed: 0.88,
        outPath: t.outPath,
      }))
    );
  }

  // Update manifest.json with any newly generated reading-adventures words (never touching pure-phonemes)
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  let manifestAdded = 0;
  for (const [word, url] of Object.entries(wordAudioMap)) {
    const slug = word.replace(/[^a-z0-9'-]/g, '');
    const id = `words:${slug}`;
    if (!manifest.items[id]) {
      const diskPath = path.join(PUB_DIR, url.slice(1));
      if (await fileValid(diskPath, 500)) {
        const buf = await fs.readFile(diskPath);
        manifest.items[id] = {
          id,
          category: 'words',
          label: word,
          slug,
          url,
          voice: url.includes('/reading-adventures/') && kokoroExhaustedMode ? 'bf_emma' : 'elevenlabs_alice',
          status: 'GENERATED',
          bytes: buf.length,
          sha256: crypto.createHash('sha256').update(buf).digest('hex'),
          updatedAt: new Date().toISOString(),
        };
        manifestAdded++;
      }
    }
  }
  if (manifestAdded > 0) {
    await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    console.log(`Synced ${manifestAdded} new Reading Adventures words into manifest.json.`);
  }

  // -------------------------------------------------------------------------
  // PHASE 3: Generate Comprehension Question Voiceovers (100 Questions)
  // -------------------------------------------------------------------------
  const questionTasks = [];
  for (const mat of materials) {
    const qDir = path.join(AUDIO_OUT_ROOT, mat.id, 'questions');
    for (const q of mat.questions) {
      const outPath = path.join(qDir, `${q.id}.mp3`);
      const url = `/assets/audio/phonics/reading-adventures/${mat.id}/questions/${q.id}.mp3`;
      questionTasks.push({
        matId: mat.id,
        qId: q.id,
        prompt: q.prompt,
        outPath,
        url,
      });
    }
  }

  const pendingKokoroQuestions = [];
  let qDone = 0;
  await runPool(questionTasks, 2, async (task) => {
    if (!force && (await fileValid(task.outPath, 800))) {
      qDone++;
      return;
    }
    if (kokoroExhaustedMode) {
      pendingKokoroQuestions.push(task);
      return;
    }
    try {
      await generatePlainMp3(task.prompt, 0.90, task.outPath, 0.18);
      qDone++;
      if (qDone % 25 === 0 || qDone === questionTasks.length) {
        console.log(`  [Questions] ${qDone}/${questionTasks.length} ready`);
      }
    } catch (err) {
      if (/quota_exceeded|No usable ElevenLabs/i.test(String(err))) {
        console.warn(`[Fallback] ElevenLabs quota reached during comprehension questions; completing remaining via British Kokoro (bf_emma).`);
        kokoroExhaustedMode = true;
        pendingKokoroQuestions.push(task);
      } else {
        throw err;
      }
    }
  });

  if (pendingKokoroQuestions.length > 0) {
    console.log(`Synthesizing ${pendingKokoroQuestions.length} remaining comprehension questions via local British Kokoro (bf_emma)...`);
    await synthesizeWithKokoroBatch(
      pendingKokoroQuestions.map((t) => ({
        text: t.prompt,
        speed: 0.92,
        outPath: t.outPath,
      }))
    );
  }

  // -------------------------------------------------------------------------
  // PHASE 4: Write Typed Audio & Timestamp Manifest for ReadingPassagePlayer
  // -------------------------------------------------------------------------
  const audioByMaterial = {};
  for (const mat of materials) {
    const lines = mat.lines.map((text, idx) => {
      const lineNum = idx + 1;
      const norm = cache.lines[`${mat.id}:normal:${lineNum}`];
      const slow = cache.lines[`${mat.id}:slow:${lineNum}`];
      return {
        lineNumber: lineNum,
        text,
        normalAudioUrl: `/assets/audio/phonics/reading-adventures/${mat.id}/line${lineNum}.mp3`,
        slowAudioUrl: `/assets/audio/phonics/reading-adventures/${mat.id}/slow/line${lineNum}.mp3`,
        normalDurationSec: norm?.durationSec ?? 2.0,
        slowDurationSec: slow?.durationSec ?? 2.6,
        normalWords: norm?.words ?? buildEstimatedWords(text, 2.0),
        slowWords: slow?.words ?? buildEstimatedWords(text, 2.6),
      };
    });

    const questionAudioUrls = {};
    for (const q of mat.questions) {
      questionAudioUrls[q.id] = `/assets/audio/phonics/reading-adventures/${mat.id}/questions/${q.id}.mp3`;
    }

    audioByMaterial[mat.id] = {
      id: mat.id,
      lines,
      questionAudioUrls,
    };
  }

  const tsContent = `// Auto-generated by scripts/generate-reading-adventures-audio.mjs
export interface ReadingAdventureLetterTiming {
  char: string;
  startSec: number;
  endSec: number;
}

export interface ReadingAdventureWordTiming {
  id: string;
  text: string;
  clean: string;
  startSec: number;
  endSec: number;
  letters: ReadingAdventureLetterTiming[];
}

export interface ReadingAdventureLineAudio {
  lineNumber: number;
  text: string;
  normalAudioUrl: string;
  slowAudioUrl: string;
  normalDurationSec: number;
  slowDurationSec: number;
  normalWords: ReadingAdventureWordTiming[];
  slowWords: ReadingAdventureWordTiming[];
}

export interface ReadingAdventureMaterialAudio {
  id: string;
  lines: ReadingAdventureLineAudio[];
  questionAudioUrls: Record<string, string>;
}

export const READING_ADVENTURE_WORD_AUDIO: Record<string, string> = ${JSON.stringify(
    wordAudioMap,
    null,
    2
  )};

export const READING_ADVENTURE_AUDIO: Record<string, ReadingAdventureMaterialAudio> = ${JSON.stringify(
    audioByMaterial,
    null,
    2
  )};
`;

  await fs.writeFile(TS_OUT_PATH, tsContent, 'utf8');
  console.log(`Successfully wrote ${TS_OUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
