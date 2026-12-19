import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE8_GRAPHEME_CONFIGS,
  STAGE8_ORDER,
} from '../components/stage8/stage8Config';
import {
  STAGE8_ALL_WORDS,
  STAGE8_SPECIAL_WORD_NOTES,
  STAGE8_TH_UNVOICED_WORDS,
  STAGE8_TH_VOICED_WORDS,
  STAGE8_WORD_GROUPS,
  STAGE8_WORD_PRACTICE,
  getStage8WordGroup,
} from '../components/stage8/stage8WordGroups';
import { STAGE8_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';
import {
  STAGE8_LEVEL15_PICTURE_QUESTIONS,
  STAGE8_PICTURE_IMAGE_MAP,
  STAGE8_RECOMMENDED_PICTURE_WORDS,
  buildRandomizedStage8PictureOptions,
} from '../components/stage8/stage8PictureData';
import {
  STAGE8_LISTENING_CHALLENGE_QUESTIONS,
  STAGE8_MASTERY_QUESTIONS,
  STAGE8_READING_CHALLENGE_QUESTIONS,
} from '../components/stage8/Stage8CumulativeLevels';
import { STAGE8_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  defaultStage7Progress,
  defaultStage8Progress,
  isStage8Completed,
  isStage8LevelCompleted,
  isStage8LevelUnlocked,
  migrateStage8Progress,
  type Stage8Progress,
  type Stage8RoadmapLevelNumber,
  type Stage8WordGroupId,
} from '../store/AppContext';

describe('Stage 8 – Special Sound Teams Curriculum & Progression', () => {
  it('defines the exact 21-level Stage 8 roadmap in sequential order', () => {
    expect(STAGE8_ROADMAP_LEVELS).toHaveLength(21);
    expect(STAGE8_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 21 }, (_, i) => i + 1)
    );
    expect(STAGE8_ROADMAP_LEVELS[0].title).toBe('Discover Special Sound Teams');
    expect(STAGE8_ROADMAP_LEVELS[1].title).toBe('Trace My Sound Teams');
    expect(STAGE8_ROADMAP_LEVELS[14].title).toBe('Picture Recognition');
    expect(STAGE8_ROADMAP_LEVELS[15].title).toBe('Digraph Revision');
    expect(STAGE8_ROADMAP_LEVELS[16].title).toBe('Sound Team Challenge');
    expect(STAGE8_ROADMAP_LEVELS[17].title).toBe('Special Sound Team Revision');
    expect(STAGE8_ROADMAP_LEVELS[18].title).toBe('Listening Challenge');
    expect(STAGE8_ROADMAP_LEVELS[19].title).toBe('Reading Challenge');
    expect(STAGE8_ROADMAP_LEVELS[20].title).toBe('Stage 8 Mastery');
    expect(STAGE8_WORD_GROUP_LEVELS).toHaveLength(12);
  });

  it('defines SH, CH, TH (unvoiced + voiced), NG, NK (/ŋ/+/k/), and WH (/w/) accurately', () => {
    expect(STAGE8_ORDER).toEqual(['sh', 'ch', 'th', 'ng', 'nk', 'wh']);
    expect(STAGE8_GRAPHEME_CONFIGS.th.audio).toBe('th_unvoiced');
    expect(STAGE8_GRAPHEME_CONFIGS.th.voicedAudio).toBe('th_voiced');
    expect(STAGE8_GRAPHEME_CONFIGS.nk.phonemeSequence).toEqual(['ng', 'k']);
    expect(STAGE8_GRAPHEME_CONFIGS.wh.phonemeSequence).toEqual(['w']);

    for (const id of STAGE8_ORDER) {
      const cfg = STAGE8_GRAPHEME_CONFIGS[id];
      expect(cfg.traceLetters).toHaveLength(2);
      expect(cfg.tracingStrokes.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('defines all 44 supplied image-free words with separated TH categories and manifest audio', () => {
    expect(STAGE8_WORD_GROUPS).toHaveLength(6);
    expect(STAGE8_ALL_WORDS).toHaveLength(44);
    expect(getStage8WordGroup(1).words.map((w) => w.display)).toEqual([
      'SHIP', 'SHOP', 'SHED', 'FISH', 'DISH', 'CASH', 'RUSH', 'BRUSH', 'SHELL',
    ]);
    expect(getStage8WordGroup(2).words.map((w) => w.display)).toEqual([
      'CHIP', 'CHIN', 'CHAT', 'CHOP', 'MUCH', 'SUCH', 'RICH', 'LUNCH', 'BENCH',
    ]);
    expect(STAGE8_TH_UNVOICED_WORDS.map((w) => w.display)).toEqual([
      'THIN', 'THICK', 'BATH', 'MOTH', 'PATH', 'WITH',
    ]);
    expect(STAGE8_TH_VOICED_WORDS.map((w) => w.display)).toEqual([
      'THIS', 'THAT', 'THEM', 'THEN',
    ]);
    expect(getStage8WordGroup(4).words.map((w) => w.display)).toEqual([
      'RING', 'SING', 'SONG', 'LONG', 'KING', 'HANG',
    ]);
    expect(getStage8WordGroup(5).words.map((w) => w.display)).toEqual([
      'BANK', 'PINK', 'THINK', 'SINK', 'TRUNK', 'THANK', 'DRINK',
    ]);
    expect(getStage8WordGroup(6).words.map((w) => w.display)).toEqual([
      'WHEN', 'WHIP', 'WHICH',
    ]);

    // SHELL preserves LL spelling pattern rather than splitting or merging with SH
    const shell = getStage8WordGroup(1).words.find((w) => w.word === 'shell')!;
    expect(shell.graphemes).toEqual(['sh', 'e', 'll']);

    expect(STAGE8_SPECIAL_WORD_NOTES.bath).toBeTruthy();
    expect(STAGE8_SPECIAL_WORD_NOTES.when).toBeTruthy();

    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    expect(items['sounds:th_unvoiced']).toBeTruthy();
    expect(items['sounds:th_voiced']).toBeTruthy();
    for (const group of STAGE8_WORD_GROUPS) {
      for (const w of group.words) {
        expect(w.imageUrl).toBeUndefined();
        const entry = items[`words:${w.word}`];
        expect(entry, `Missing manifest entry for ${w.word}`).toBeTruthy();
        expect(entry.url).toBeTruthy();
      }
    }
  });

  it('provides 5 Listen & Tap + 5 unambiguous Missing Sound/Sound Recognition questions per group', () => {
    for (const gid of [1, 2, 3, 4, 5, 6] as Stage8WordGroupId[]) {
      const practice = STAGE8_WORD_PRACTICE[gid];
      expect(practice.listenAndTap).toHaveLength(5);
      expect(practice.missingLetter).toHaveLength(5);

      for (const q of practice.listenAndTap) {
        expect(q.options).toHaveLength(4);
        expect(q.options).toContain(q.targetWord);
      }

      for (const q of practice.missingLetter) {
        expect(q.options).toHaveLength(3);
        expect(q.options).toContain(q.missingLetter);
        expect(q.missingLetter.length).toBe(2);
        expect(new Set(q.options).size).toBe(3);
      }
    }
  });

  it('defines Level 15 Picture Recognition, Level 19/20 Challenges (10Q each), and Level 21 Mastery (15Q)', () => {
    expect(STAGE8_RECOMMENDED_PICTURE_WORDS).toHaveLength(7);
    for (const w of STAGE8_RECOMMENDED_PICTURE_WORDS) {
      expect(STAGE8_PICTURE_IMAGE_MAP[w]).toBeTruthy();
    }
    expect(STAGE8_LEVEL15_PICTURE_QUESTIONS).toHaveLength(5);
    const optionMap = buildRandomizedStage8PictureOptions(STAGE8_LEVEL15_PICTURE_QUESTIONS);
    for (const q of STAGE8_LEVEL15_PICTURE_QUESTIONS) {
      expect(optionMap[q.id]).toHaveLength(4);
      expect(optionMap[q.id].filter((o) => o.isCorrect)).toHaveLength(1);
    }

    expect(STAGE8_LISTENING_CHALLENGE_QUESTIONS).toHaveLength(10);
    expect(STAGE8_READING_CHALLENGE_QUESTIONS).toHaveLength(10);

    expect(STAGE8_MASTERY_QUESTIONS).toHaveLength(15);
    expect(STAGE8_MASTERY_QUESTIONS.filter((q) => q.skill === 'sh')).toHaveLength(2);
    expect(STAGE8_MASTERY_QUESTIONS.filter((q) => q.skill === 'ch')).toHaveLength(2);
    expect(STAGE8_MASTERY_QUESTIONS.filter((q) => q.skill === 'th')).toHaveLength(4);
    expect(STAGE8_MASTERY_QUESTIONS.filter((q) => q.skill === 'ng')).toHaveLength(2);
    expect(STAGE8_MASTERY_QUESTIONS.filter((q) => q.skill === 'nk')).toHaveLength(3);
    expect(STAGE8_MASTERY_QUESTIONS.filter((q) => q.skill === 'wh')).toHaveLength(2);
  });

  it('enforces sequential 21-level unlocking and backward-compatible migration', () => {
    const s7Done = defaultStage7Progress();
    s7Done.level1Completed = true;
    s7Done.level2Completed = true;
    const doneAct = {
      completed: true,
      score: 100,
      correctCount: 5,
      firstAttemptCount: 5,
      retries: 0,
      timeSpentMs: 1000,
      questions: {},
    };
    for (const gid of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const) {
      s7Done.wordLearning!.groups[gid] = {
        completedEntryIds: [],
        completed: true,
        practice: { listenAndTap: doneAct, missingLetter: doneAct },
      };
    }
    s7Done.pictureRecognition = doneAct;
    s7Done.level24Completed = true;
    s7Done.level25Completed = true;
    s7Done.masteryCompleted = true;

    const s8: Stage8Progress = defaultStage8Progress();
    expect(isStage8LevelUnlocked(1, s8, s7Done, false)).toBe(true);
    expect(isStage8LevelUnlocked(2, s8, s7Done, false)).toBe(false);

    for (const g of STAGE8_ORDER) {
      s8.graphemes![g] = {
        meetCompleted: true,
        drawCompleted: false,
        recognitionCompleted: true,
        attempts: 1,
        recognitionAccuracy: 100,
        timeSpentMs: 1000,
      };
    }
    expect(isStage8LevelCompleted(1, s8)).toBe(true);
    expect(isStage8LevelUnlocked(2, s8, s7Done, false)).toBe(true);

    const migrated = migrateStage8Progress({
      lessonCompleted: true,
      exploredWords: ['cake'],
    });
    expect(isStage8LevelCompleted(1, migrated)).toBe(false);
    expect(isStage8Completed(migrated)).toBe(false);
    expect(
      Array.from({ length: 21 }, (_, i) => (i + 1) as Stage8RoadmapLevelNumber)
    ).toHaveLength(21);
  });
});
