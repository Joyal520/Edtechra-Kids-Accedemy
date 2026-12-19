import fs from 'node:fs/promises';
import fssync from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { DEFAULT_MODEL_ID, DEFAULT_VOICE_ID, fetchElevenLabs } from './elevenlabs-client.mjs';

const execFileAsync = promisify(execFile);

// Consistent female British English teacher voice (ElevenLabs Alice)
const VOICE_ID = DEFAULT_VOICE_ID;
const MODEL_ID = DEFAULT_MODEL_ID;

const PUB_DIR = path.resolve('public');
const BACKUP_DIR = path.resolve('scripts/audio/backups');
const MANIFEST_PATH = path.join(PUB_DIR, 'audio/phonics/manifest.json');

const ENCOURAGEMENT_ITEMS = [
  // Correct answer feedback (short, warm, cheerful)
  { id: 'encouragement:correct_01', text: 'Great job!', url: '/audio/encouragement/correct/correct_great_job_01.mp3' },
  { id: 'encouragement:correct_02', text: 'Well done!', url: '/audio/encouragement/correct/correct_well_done_01.mp3' },
  { id: 'encouragement:correct_03', text: 'Brilliant!', url: '/audio/encouragement/correct/correct_brilliant_01.mp3' },
  { id: 'encouragement:correct_04', text: 'Fantastic!', url: '/audio/encouragement/correct/correct_fantastic_01.mp3' },
  { id: 'encouragement:correct_05', text: 'Excellent work!', url: '/audio/encouragement/correct/correct_excellent_work_01.mp3' },
  { id: 'encouragement:correct_06', text: 'You got it!', url: '/audio/encouragement/correct/correct_you_got_it_01.mp3' },
  { id: 'encouragement:correct_07', text: 'Amazing!', url: '/audio/encouragement/correct/correct_amazing_01.mp3' },
  { id: 'encouragement:correct_08', text: "That's correct!", url: '/audio/encouragement/correct/correct_thats_correct_01.mp3' },
  { id: 'encouragement:correct_09', text: 'Super!', url: '/audio/encouragement/correct/correct_super_01.mp3' },
  { id: 'encouragement:correct_10', text: "You're doing great!", url: '/audio/encouragement/correct/correct_youre_doing_great_01.mp3' },
  { id: 'encouragement:correct_11', text: 'Wonderful!', url: '/audio/encouragement/correct/correct_wonderful_01.mp3' },
  { id: 'encouragement:correct_12', text: 'Perfect!', url: '/audio/encouragement/correct/correct_perfect_01.mp3' },

  // Activity complete
  { id: 'encouragement:activity_01', text: 'You did it!', url: '/audio/encouragement/activity-complete/activity_completed_01.mp3' },
  { id: 'encouragement:activity_02', text: 'Fantastic work! You finished the activity!', url: '/audio/encouragement/activity-complete/activity_completed_02.mp3' },
  { id: 'encouragement:activity_03', text: 'Well done! You completed all the questions!', url: '/audio/encouragement/activity-complete/activity_completed_03.mp3' },
  { id: 'encouragement:activity_04', text: 'Amazing! You did a great job!', url: '/audio/encouragement/activity-complete/activity_completed_04.mp3' },
  { id: 'encouragement:activity_05', text: "You've finished! I'm so proud of you!", url: '/audio/encouragement/activity-complete/activity_completed_05.mp3' },
  { id: 'encouragement:activity_06', text: "Brilliant! Let's move to the next adventure!", url: '/audio/encouragement/activity-complete/activity_completed_06.mp3' },
  { id: 'encouragement:activity_07', text: 'Wonderful work! Keep learning!', url: '/audio/encouragement/activity-complete/activity_completed_07.mp3' },

  // Lesson complete
  { id: 'encouragement:lesson_01', text: 'Amazing! You finished your lesson!', url: '/audio/encouragement/lesson-complete/lesson_completed_01.mp3' },
  { id: 'encouragement:lesson_02', text: "Well done! You've completed today's lesson!", url: '/audio/encouragement/lesson-complete/lesson_completed_02.mp3' },
  { id: 'encouragement:lesson_03', text: "Fantastic work! You're becoming a great reader!", url: '/audio/encouragement/lesson-complete/lesson_completed_03.mp3' },
  { id: 'encouragement:lesson_04', text: 'You did it! Another step towards reading!', url: '/audio/encouragement/lesson-complete/lesson_completed_04.mp3' },
  { id: 'encouragement:lesson_05', text: "Brilliant! You've completed this learning adventure!", url: '/audio/encouragement/lesson-complete/lesson_completed_05.mp3' },
  { id: 'encouragement:lesson_06', text: "I'm so proud of you! Keep going!", url: '/audio/encouragement/lesson-complete/lesson_completed_06.mp3' },

  // Stage complete
  { id: 'encouragement:stage_01', text: 'Wow! You completed the whole stage!', url: '/audio/encouragement/stage-complete/stage_completed_01.mp3' },
  { id: 'encouragement:stage_02', text: "Fantastic! You've unlocked a new adventure!", url: '/audio/encouragement/stage-complete/stage_completed_02.mp3' },
  { id: 'encouragement:stage_03', text: "Amazing work! You're ready for the next level!", url: '/audio/encouragement/stage-complete/stage_completed_03.mp3' },
  { id: 'encouragement:stage_04', text: 'You are a phonics superstar!', url: '/audio/encouragement/stage-complete/stage_completed_04.mp3' },
  { id: 'encouragement:stage_05', text: "Look at you! You're learning so much!", url: '/audio/encouragement/stage-complete/stage_completed_05.mp3' },
  { id: 'encouragement:stage_06', text: "Well done! Let's explore the next stage!", url: '/audio/encouragement/stage-complete/stage_completed_06.mp3' },

  // Streaks & Achievements
  { id: 'encouragement:ach_01', text: "You're on fire!", url: '/audio/encouragement/achievements/achievement_01.mp3' },
  { id: 'encouragement:ach_02', text: 'What an amazing streak!', url: '/audio/encouragement/achievements/achievement_02.mp3' },
  { id: 'encouragement:ach_03', text: "You're a superstar!", url: '/audio/encouragement/achievements/achievement_03.mp3' },
  { id: 'encouragement:ach_04', text: 'Fantastic! You earned more stars!', url: '/audio/encouragement/achievements/achievement_04.mp3' },
  { id: 'encouragement:ach_05', text: 'Another achievement unlocked!', url: '/audio/encouragement/achievements/achievement_05.mp3' },
  { id: 'encouragement:ach_06', text: "You're making wonderful progress!", url: '/audio/encouragement/achievements/achievement_06.mp3' },
  { id: 'encouragement:ach_07', text: "Keep it up! You're doing brilliantly!", url: '/audio/encouragement/achievements/achievement_07.mp3' },
];

function buildLetterIntroItems() {
  const items = [];
  for (const ch of 'abcdefghijklmnopqrstuvwxyz') {
    const spoken = ch === 'z' ? 'zed' : ch.toUpperCase();
    items.push({
      id: `letter-introductions:capital_${ch}`,
      text: `This is capital ${spoken}.`,
      url: `/audio/phonics/letter-introductions/intro_capital_${ch}.mp3`,
    });
    items.push({
      id: `letter-introductions:small_${ch}`,
      text: `This is small ${spoken}.`,
      url: `/audio/phonics/letter-introductions/intro_small_${ch}.mp3`,
    });
  }
  items.push({
    id: 'letter-introductions:write_them',
    text: "Now, let's learn to write them!",
    url: '/audio/phonics/letter-introductions/intro_write_them.mp3',
  });
  items.push({
    id: 'letter-introductions:capital_ng',
    text: 'This is capital N G.',
    url: '/audio/phonics/letter-introductions/intro_capital_ng.mp3',
  });
  items.push({
    id: 'letter-introductions:small_ng',
    text: 'This is small n g.',
    url: '/audio/phonics/letter-introductions/intro_small_ng.mp3',
  });
  return items;
}

function buildWritingFlowItems() {
  const items = [];
  for (const ch of 'abcdefghijklmnopqrstuvwxyz') {
    const spoken = ch === 'z' ? 'zed' : ch.toUpperCase();
    items.push({
      id: `letter-introductions:both_${ch}`,
      text: `Capital ${spoken} and small ${spoken}.`,
      url: `/audio/phonics/letter-introductions/flow_both_${ch}.mp3`,
    });
    items.push({
      id: `letter-introductions:write_capital_${ch}`,
      text: `Let's write capital ${spoken}. Follow the dot!`,
      url: `/audio/phonics/letter-introductions/flow_write_capital_${ch}.mp3`,
    });
    items.push({
      id: `letter-introductions:write_small_${ch}`,
      text: `Now let's write small ${spoken}. Follow the dot!`,
      url: `/audio/phonics/letter-introductions/flow_write_small_${ch}.mp3`,
    });
    items.push({
      id: `letter-introductions:finished_${ch}`,
      text: `Well done! You have finished writing ${spoken} and ${spoken}!`,
      url: `/audio/phonics/letter-introductions/flow_finished_${ch}.mp3`,
    });
  }
  items.push({
    id: 'letter-introductions:both_ng',
    text: 'Capital N G and small n g.',
    url: '/audio/phonics/letter-introductions/flow_both_ng.mp3',
  });
  items.push({
    id: 'letter-introductions:write_capital_ng',
    text: "Let's write capital N G. Follow the dot!",
    url: '/audio/phonics/letter-introductions/flow_write_capital_ng.mp3',
  });
  items.push({
    id: 'letter-introductions:write_small_ng',
    text: "Now let's write small n g. Follow the dot!",
    url: '/audio/phonics/letter-introductions/flow_write_small_ng.mp3',
  });
  items.push({
    id: 'letter-introductions:finished_ng',
    text: 'Well done! You have finished writing N G and n g!',
    url: '/audio/phonics/letter-introductions/flow_finished_ng.mp3',
  });
  return items;
}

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
    if (!Number.isFinite(dur) || dur < 0.15 || dur > 12.0) {
      throw new Error(`Invalid duration (${dur}s) for ${filePath}`);
    }
    return { bytes: stat.size, durationSec: Number(dur.toFixed(3)) };
  } catch (err) {
    if (err.code === 'ENOENT') return { bytes: stat.size, durationSec: null };
    throw err;
  }
}

async function synthesizeAndSave(text, outPath, speed = 0.88) {
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  const { res } = await fetchElevenLabs(`/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.76,
        similarity_boost: 0.78,
        style: 0.18,
        use_speaker_boost: true,
        speed,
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
  const catArg = args.find((a) => a.startsWith('--category='))?.split('=')[1];
  const runAll = args.includes('--all');
  const force = args.includes('--force');

  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  const queue = [];

  if (runAll || catArg === 'encouragement') {
    for (const item of ENCOURAGEMENT_ITEMS) {
      queue.push({ ...item, category: 'encouragement', speed: 0.92 });
    }
  }
  if (runAll || catArg === 'intros') {
    for (const item of buildLetterIntroItems()) {
      queue.push({ ...item, category: 'letter-introductions', speed: 0.85 });
    }
  }
  if (runAll || catArg === 'flow') {
    for (const item of buildWritingFlowItems()) {
      queue.push({ ...item, category: 'letter-introductions', speed: 0.86 });
    }
  }
  if (runAll || catArg === 'words') {
    // Upgrade all Kokoro bf_emma single-word assets (including tip, nip, naps, taps, pins)
    for (const item of Object.values(manifest.items)) {
      if (item.category === 'words' && item.voice === 'bf_emma' && !item.url.includes('/pure-phonemes/')) {
        queue.push({
          id: item.id,
          category: 'words',
          text: `${item.label.charAt(0).toUpperCase()}${item.label.slice(1)}.`,
          url: item.url,
          speed: 0.88,
        });
      }
    }
  }

  if (queue.length === 0) {
    console.log('Usage: node scripts/generate-elevenlabs-voice-library.mjs [--all | --category=encouragement|intros|words] [--force]');
    process.exit(0);
  }

  let generated = 0;
  for (const job of queue) {
    const outPath = path.join(PUB_DIR, job.url.slice(1));
    if (!force && fssync.existsSync(outPath) && manifest.items[job.id]?.voice === 'elevenlabs_alice') {
      continue;
    }
    console.log(`[ElevenLabs] ${job.id} -> "${job.text}"`);
    const meta = await synthesizeAndSave(job.text, outPath, job.speed);
    manifest.items[job.id] = {
      id: job.id,
      category: job.category,
      label: job.text,
      slug: job.id.split(':')[1],
      url: job.url,
      voice: 'elevenlabs_alice',
      status: 'GENERATED',
      bytes: meta.bytes,
      sha256: meta.sha256,
      updatedAt: new Date().toISOString(),
    };
    generated += 1;
  }

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Done. Generated/upgraded ${generated} ElevenLabs audio assets.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
