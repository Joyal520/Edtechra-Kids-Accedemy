import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE6_GRAPHEME_CONFIGS,
  STAGE6_ORDER,
} from '../components/stage6/stage6Config';
import {
  STAGE6_ALL_WORDS,
  STAGE6_SPECIAL_WORD_NOTES,
  STAGE6_WORD_GROUPS,
  STAGE6_WORD_PRACTICE,
  getStage6WordGroup,
} from '../components/stage6/stage6WordGroups';
import { STAGE6_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';
import {
  STAGE6_LEVEL15_PICTURE_QUESTIONS,
  buildRandomizedStage6PictureOptions,
} from '../components/stage6/stage6PictureData';
import { STAGE6_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  defaultStage5Progress,
  defaultStage6Progress,
  isStage6Completed,
  isStage6LevelCompleted,
  isStage6LevelUnlocked,
  migrateStage5Progress,
  migrateStage6Progress,
  type Stage6Progress,
  type Stage6RoadmapLevelNumber,
  type Stage6VowelId,
  type Stage6WordGroupId,
} from '../store/AppContext';

describe('Stage 6 – Double Trouble Curriculum & Progression', () => {
  it('defines the exact 17-level Stage 6 roadmap in sequential order', () => {
    expect(STAGE6_ROADMAP_LEVELS.map((l) => l.level)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
    ]);
    expect(STAGE6_ROADMAP_LEVELS[0].title).toBe('Discover Double Letters');
    expect(STAGE6_ROADMAP_LEVELS[1].title).toBe('Trace My Double Letters');
    expect(STAGE6_ROADMAP_LEVELS[12].title).toBe('Double Letter Revision');
    expect(STAGE6_ROADMAP_LEVELS[13].title).toBe('Sound and Spelling Challenge');
    expect(STAGE6_ROADMAP_LEVELS[14].title).toBe('Picture Recognition');
    expect(STAGE6_ROADMAP_LEVELS[15].title).toBe('Double Trouble Revision');
    expect(STAGE6_ROADMAP_LEVELS[16].title).toBe('Stage 6 Mastery');
    expect(STAGE6_WORD_GROUP_LEVELS).toHaveLength(10);
  });

  it('defines FF, LL, SS, ZZ, CK as two-letter graphemes each representing ONE consonant sound', () => {
    expect(STAGE6_ORDER).toEqual(['ff', 'll', 'ss', 'zz', 'ck']);
    expect(STAGE6_GRAPHEME_CONFIGS.ff.audio).toBe('ff');
    expect(STAGE6_GRAPHEME_CONFIGS.ll.audio).toBe('ll');
    expect(STAGE6_GRAPHEME_CONFIGS.ss.audio).toBe('ss');
    expect(STAGE6_GRAPHEME_CONFIGS.zz.audio).toBe('zz');
    expect(STAGE6_GRAPHEME_CONFIGS.ck.audio).toBe('ck');

    for (const id of STAGE6_ORDER) {
      const cfg = STAGE6_GRAPHEME_CONFIGS[id];
      expect(cfg.traceLetters).toHaveLength(2);
      expect(cfg.tracingStrokes.length).toBeGreaterThanOrEqual(1);
      expect(cfg.upperTracingStrokes?.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('defines all 5 image-free word groups (20 words) with double-letter graphemes grouped & audio registered', () => {
    expect(STAGE6_WORD_GROUPS).toHaveLength(5);
    expect(getStage6WordGroup(1).words.map((w) => w.display)).toEqual(['PUFF', 'HUFF', 'OFF', 'CUFF']);
    expect(getStage6WordGroup(2).words.map((w) => w.display)).toEqual(['BELL', 'HILL', 'DOLL', 'FULL']);
    expect(getStage6WordGroup(3).words.map((w) => w.display)).toEqual(['KISS', 'MISS', 'BOSS', 'MESS']);
    expect(getStage6WordGroup(4).words.map((w) => w.display)).toEqual(['BUZZ', 'FIZZ', 'JAZZ', 'FUZZ']);
    expect(getStage6WordGroup(5).words.map((w) => w.display)).toEqual(['DUCK', 'NECK', 'SOCK', 'LOCK']);
    expect(STAGE6_ALL_WORDS).toHaveLength(20);
    expect(STAGE6_SPECIAL_WORD_NOTES.full).toBeTruthy();

    const expectedEnding: Record<Stage6WordGroupId, string> = {
      1: 'ff',
      2: 'll',
      3: 'ss',
      4: 'zz',
      5: 'ck',
    };

    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    for (const group of STAGE6_WORD_GROUPS) {
      for (const w of group.words) {
        expect(w.imageUrl).toBeUndefined();
        expect(w.graphemes[w.graphemes.length - 1]).toBe(expectedEnding[group.id]);
        const entry = items[`words:${w.word}`];
        expect(entry, `Missing manifest entry for ${w.word}`).toBeTruthy();
        expect(entry.url).toBe(`/audio/phonics/words/${w.word}.mp3`);
      }
    }
  });

  it('provides 5 Listen & Tap + 5 unambiguous Missing Sound questions per group with complete two-letter grapheme options', () => {
    for (const gid of [1, 2, 3, 4, 5] as Stage6WordGroupId[]) {
      const practice = STAGE6_WORD_PRACTICE[gid];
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

  it('defines Level 15 Picture Recognition for PUFF, BELL, KISS, DUCK, SOCK with 4 randomized options', () => {
    expect(STAGE6_LEVEL15_PICTURE_QUESTIONS).toHaveLength(5);
    expect(STAGE6_LEVEL15_PICTURE_QUESTIONS.map((q) => q.word)).toEqual([
      'PUFF',
      'BELL',
      'KISS',
      'DUCK',
      'SOCK',
    ]);
    const optionMap = buildRandomizedStage6PictureOptions(STAGE6_LEVEL15_PICTURE_QUESTIONS);
    for (const q of STAGE6_LEVEL15_PICTURE_QUESTIONS) {
      const opts = optionMap[q.id];
      expect(opts).toHaveLength(4);
      expect(opts.filter((o) => o.isCorrect)).toHaveLength(1);
    }
  });

  it('enforces sequential 17-level unlocking and preserves backward-compatible migration', () => {
    const s5Done = defaultStage5Progress();
    for (const g of ['j', 'v', 'w', 'y', 'z', 'x', 'qu'] as const) {
      s5Done.graphemes![g] = {
        meetCompleted: true,
        drawCompleted: true,
        recognitionCompleted: true,
        attempts: 1,
        recognitionAccuracy: 100,
        timeSpentMs: 1000,
      };
    }
    const emptyAct = (completed: boolean) => ({
      completed,
      score: completed ? 100 : 0,
      correctCount: completed ? 5 : 0,
      firstAttemptCount: completed ? 5 : 0,
      retries: 0,
      timeSpentMs: 1000,
      questions: {},
    });
    for (const gid of [1, 2, 3, 4, 5, 6, 7] as const) {
      s5Done.wordLearning!.groups[gid] = {
        completedEntryIds: [],
        completed: true,
        practice: {
          listenAndTap: emptyAct(true),
          missingLetter: emptyAct(true),
          listenAndSpell: emptyAct(false),
        },
      };
    }
    s5Done.pictureRecognition = emptyAct(true);
    s5Done.revisionCompleted = true;
    s5Done.masteryCompleted = true;

    const s6: Stage6Progress = defaultStage6Progress();
    expect(isStage6LevelUnlocked(1, s6, s5Done, false)).toBe(true);
    expect(isStage6LevelUnlocked(2, s6, s5Done, false)).toBe(false);

    for (const g of STAGE6_ORDER) {
      s6.graphemes![g] = {
        meetCompleted: true,
        drawCompleted: false,
        recognitionCompleted: true,
        attempts: 1,
        recognitionAccuracy: 100,
        timeSpentMs: 1000,
      };
    }
    expect(isStage6LevelCompleted(1, s6)).toBe(true);
    expect(isStage6LevelUnlocked(2, s6, s5Done, false)).toBe(true);

    for (const g of STAGE6_ORDER) {
      s6.graphemes![g]!.drawCompleted = true;
    }
    expect(isStage6LevelCompleted(2, s6)).toBe(true);
    expect(isStage6LevelUnlocked(3, s6, s5Done, false)).toBe(true);

    // Migrating legacy Stage 6 progress initializes missing 17-level fields safely
    const migrated = migrateStage6Progress({
      completedPatterns: ['ai' as unknown as Stage6VowelId],
      exploredWords: [],
    } as Stage6Progress);
    expect(migrated.completedPatterns).toEqual([]);
    expect(isStage6LevelCompleted(1, migrated)).toBe(false);
    expect(migrated.wordLearning?.groups).toBeDefined();
    expect(isStage6LevelCompleted(3, migrated)).toBe(false);
    expect(isStage6LevelCompleted(17, migrated)).toBe(false);
    expect(isStage6Completed(migrated)).toBe(false);
    expect(
      Array.from({ length: 17 }, (_, i) => (i + 1) as Stage6RoadmapLevelNumber)
    ).toHaveLength(17);
  });
});
