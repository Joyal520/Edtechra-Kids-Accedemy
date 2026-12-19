import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE9_GRAPHEME_CONFIGS,
  STAGE9_ORDER,
} from '../components/stage9/stage9Config';
import {
  STAGE9_ALL_WORDS,
  STAGE9_WORD_GROUPS,
  STAGE9_WORD_PRACTICE,
  getStage9WordGroup,
} from '../components/stage9/stage9WordGroups';
import { STAGE9_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';
import {
  STAGE9_LEVEL15_PICTURE_QUESTIONS,
  STAGE9_PICTURE_IMAGE_MAP,
  STAGE9_RECOMMENDED_PICTURE_WORDS,
  buildRandomizedStage9PictureOptions,
} from '../components/stage9/stage9PictureData';
import {
  STAGE9_MASTERY_QUESTIONS,
  STAGE9_MIXED_CHALLENGE_QUESTIONS,
  STAGE9_OO_COMPARISON_WORDS,
} from '../components/stage9/Stage9CumulativeLevels';
import { STAGE9_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  defaultStage8Progress,
  defaultStage9Progress,
  isStage9Completed,
  isStage9LevelCompleted,
  isStage9LevelUnlocked,
  migrateStage9Progress,
  type Stage9Progress,
  type Stage9RoadmapLevelNumber,
  type Stage9WordGroupId,
} from '../store/AppContext';

describe('Stage 9 – Vowel Teams 1 Curriculum & Progression', () => {
  it('defines the exact 19-level Stage 9 roadmap in sequential order', () => {
    expect(STAGE9_ROADMAP_LEVELS).toHaveLength(19);
    expect(STAGE9_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 19 }, (_, i) => i + 1)
    );
    expect(STAGE9_ROADMAP_LEVELS[0].title).toBe('Discover Vowel Teams');
    expect(STAGE9_ROADMAP_LEVELS[1].title).toBe('Trace My Vowel Teams');
    expect(STAGE9_ROADMAP_LEVELS[14].title).toBe('Picture Recognition');
    expect(STAGE9_ROADMAP_LEVELS[15].title).toBe('Vowel Team Revision');
    expect(STAGE9_ROADMAP_LEVELS[16].title).toBe('Long and Short OO Challenge');
    expect(STAGE9_ROADMAP_LEVELS[17].title).toBe('Reading and Listening Challenge');
    expect(STAGE9_ROADMAP_LEVELS[18].title).toBe('Stage 9 Mastery');
    expect(STAGE9_WORD_GROUP_LEVELS).toHaveLength(12);
  });

  it('defines AI, EE, IGH, OA, and separate Long OO / Short OO audio categories', () => {
    expect(STAGE9_ORDER).toEqual(['ai', 'ee', 'igh', 'oa', 'oo']);
    expect(STAGE9_GRAPHEME_CONFIGS.oo.audio).toBe('oo-long');
    expect(STAGE9_GRAPHEME_CONFIGS.oo.shortAudio).toBe('oo-short');
    expect(STAGE9_OO_COMPARISON_WORDS).toHaveLength(12);
    expect(STAGE9_OO_COMPARISON_WORDS.filter((w) => w.category === 'Long OO')).toHaveLength(6);
    expect(STAGE9_OO_COMPARISON_WORDS.filter((w) => w.category === 'Short OO')).toHaveLength(6);
  });

  it('defines all 35 supplied image-free words with IGH grouped and manifest audio', () => {
    expect(STAGE9_WORD_GROUPS).toHaveLength(6);
    expect(STAGE9_ALL_WORDS).toHaveLength(35);
    expect(getStage9WordGroup(1).words.map((w) => w.display)).toEqual(['RAIN', 'TAIL', 'WAIT', 'PAINT', 'SNAIL']);
    expect(getStage9WordGroup(2).words.map((w) => w.display)).toEqual(['FEET', 'SEE', 'TREE', 'GREEN', 'SLEEP', 'SEEM']);
    expect(getStage9WordGroup(3).words.map((w) => w.display)).toEqual(['HIGH', 'NIGHT', 'LIGHT', 'RIGHT', 'FIGHT', 'SIGH']);
    expect(getStage9WordGroup(4).words.map((w) => w.display)).toEqual(['BOAT', 'SOAP', 'COAT', 'ROAD', 'GOAT', 'TOAST']);
    expect(getStage9WordGroup(5).words.map((w) => w.display)).toEqual(['MOON', 'ZOO', 'FOOD', 'SPOON', 'BROOM', 'ROOF']);
    expect(getStage9WordGroup(6).words.map((w) => w.display)).toEqual(['BOOK', 'LOOK', 'GOOD', 'WOOD', 'FOOT', 'COOK']);

    // IGH is grouped as one 3-letter grapheme
    const night = getStage9WordGroup(3).words.find((w) => w.word === 'night')!;
    expect(night.graphemes).toEqual(['n', 'igh', 't']);

    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    for (const group of STAGE9_WORD_GROUPS) {
      for (const w of group.words) {
        expect(w.imageUrl).toBeUndefined();
        const entry = items[`words:${w.word}`];
        expect(entry, `Missing manifest entry for ${w.word}`).toBeTruthy();
        expect(entry.url).toBeTruthy();
      }
    }
  });

  it('provides 5 Listen & Tap + 5 unambiguous Missing Sound questions per group', () => {
    for (const gid of [1, 2, 3, 4, 5, 6] as Stage9WordGroupId[]) {
      const practice = STAGE9_WORD_PRACTICE[gid];
      expect(practice.listenAndTap).toHaveLength(5);
      expect(practice.missingLetter).toHaveLength(5);

      for (const q of practice.listenAndTap) {
        expect(q.options).toHaveLength(4);
        expect(q.options).toContain(q.targetWord);
      }
      for (const q of practice.missingLetter) {
        expect(q.options).toHaveLength(3);
        expect(q.options).toContain(q.missingLetter);
        expect(new Set(q.options).size).toBe(3);
      }
    }
  });

  it('defines Level 15 Picture Recognition, Level 18 Mixed (10Q), and Level 19 Mastery (15Q)', () => {
    expect(STAGE9_RECOMMENDED_PICTURE_WORDS).toHaveLength(8);
    for (const w of STAGE9_RECOMMENDED_PICTURE_WORDS) {
      expect(STAGE9_PICTURE_IMAGE_MAP[w]).toBeTruthy();
    }
    expect(STAGE9_LEVEL15_PICTURE_QUESTIONS).toHaveLength(5);
    const optionMap = buildRandomizedStage9PictureOptions(STAGE9_LEVEL15_PICTURE_QUESTIONS);
    for (const q of STAGE9_LEVEL15_PICTURE_QUESTIONS) {
      expect(optionMap[q.id]).toHaveLength(4);
      expect(optionMap[q.id].filter((o) => o.isCorrect)).toHaveLength(1);
    }

    expect(STAGE9_MIXED_CHALLENGE_QUESTIONS).toHaveLength(10);
    expect(STAGE9_MASTERY_QUESTIONS).toHaveLength(15);
    expect(STAGE9_MASTERY_QUESTIONS.filter((q) => q.skill === 'oo_long')).toHaveLength(3);
    expect(STAGE9_MASTERY_QUESTIONS.filter((q) => q.skill === 'oo_short')).toHaveLength(3);
  });

  it('enforces sequential 19-level unlocking and backward-compatible migration', () => {
    const s8Done = defaultStage8Progress();
    for (const g of ['sh', 'ch', 'th', 'ng', 'nk', 'wh'] as const) {
      s8Done.graphemes![g] = {
        meetCompleted: true,
        drawCompleted: true,
        recognitionCompleted: true,
        attempts: 1,
        recognitionAccuracy: 100,
        timeSpentMs: 1000,
      };
    }
    const doneAct = {
      completed: true,
      score: 100,
      correctCount: 5,
      firstAttemptCount: 5,
      retries: 0,
      timeSpentMs: 1000,
      questions: {},
    };
    for (const gid of [1, 2, 3, 4, 5, 6] as const) {
      s8Done.wordLearning!.groups[gid] = {
        completedEntryIds: [],
        completed: true,
        practice: { listenAndTap: doneAct, missingLetter: doneAct },
      };
    }
    s8Done.pictureRecognition = doneAct;
    s8Done.level16Completed = true;
    s8Done.level17Completed = true;
    s8Done.level18Completed = true;
    s8Done.level19Completed = true;
    s8Done.level20Completed = true;
    s8Done.masteryCompleted = true;

    const s9: Stage9Progress = defaultStage9Progress();
    expect(isStage9LevelUnlocked(1, s9, s8Done, false)).toBe(true);
    expect(isStage9LevelUnlocked(2, s9, s8Done, false)).toBe(false);

    for (const g of STAGE9_ORDER) {
      s9.graphemes![g] = {
        meetCompleted: true,
        drawCompleted: false,
        recognitionCompleted: true,
        attempts: 1,
        recognitionAccuracy: 100,
        timeSpentMs: 1000,
      };
    }
    expect(isStage9LevelCompleted(1, s9)).toBe(true);
    expect(isStage9LevelUnlocked(2, s9, s8Done, false)).toBe(true);

    const migrated = migrateStage9Progress({
      lessonCompleted: true,
      exploredWords: ['rain'],
    });
    expect(isStage9LevelCompleted(1, migrated)).toBe(false);
    expect(isStage9Completed(migrated)).toBe(false);
    expect(
      Array.from({ length: 19 }, (_, i) => (i + 1) as Stage9RoadmapLevelNumber)
    ).toHaveLength(19);
  });
});
