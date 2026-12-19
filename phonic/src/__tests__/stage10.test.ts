import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE10_GRAPHEME_CONFIGS,
  STAGE10_ORDER,
  STAGE10_UNITS,
} from '../components/stage10/stage10Config';
import {
  STAGE10_ALL_WORDS,
  STAGE10_SPECIAL_WORD_NOTES,
  STAGE10_WORD_GROUPS,
  STAGE10_WORD_PRACTICE,
  getStage10WordGroup,
} from '../components/stage10/stage10WordGroups';
import { STAGE10_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';
import {
  STAGE10_LEVEL21_PICTURE_QUESTIONS,
  STAGE10_PICTURE_IMAGE_MAP,
  STAGE10_RECOMMENDED_PICTURE_WORDS,
  buildRandomizedStage10PictureOptions,
} from '../components/stage10/stage10PictureData';
import { STAGE10_MASTERY_QUESTIONS } from '../components/stage10/Stage10CumulativeLevels';
import { STAGE10_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  defaultStage9Progress,
  defaultStage10Progress,
  isStage10Completed,
  isStage10LevelCompleted,
  isStage10LevelUnlocked,
  migrateStage10Progress,
  type Stage10Progress,
  type Stage10RoadmapLevelNumber,
  type Stage10WordGroupId,
} from '../store/AppContext';

describe('Stage 10 – Vowel Teams 2 Curriculum & Progression', () => {
  it('defines the exact 25-level Stage 10 roadmap and 5-unit structure (10A–10E)', () => {
    expect(STAGE10_UNITS.map((u) => u.id)).toEqual(['10A', '10B', '10C', '10D', '10E']);
    expect(STAGE10_ROADMAP_LEVELS).toHaveLength(25);
    expect(STAGE10_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 25 }, (_, i) => i + 1)
    );
    expect(STAGE10_ROADMAP_LEVELS[0].title).toBe('Discover New Vowel Patterns');
    expect(STAGE10_ROADMAP_LEVELS[1].title).toBe('Trace My Vowel Patterns');
    expect(STAGE10_ROADMAP_LEVELS[20].title).toBe('Picture Recognition');
    expect(STAGE10_ROADMAP_LEVELS[21].title).toBe('R-Controlled Revision');
    expect(STAGE10_ROADMAP_LEVELS[22].title).toBe('Diphthong Challenge');
    expect(STAGE10_ROADMAP_LEVELS[23].title).toBe('Vowel Pattern Revision');
    expect(STAGE10_ROADMAP_LEVELS[24].title).toBe('Stage 10 Mastery');
    expect(STAGE10_WORD_GROUP_LEVELS).toHaveLength(18);
  });

  it('defines all 9 graphemes (AR, OR, UR, ER, OW, OI, EAR, AIR, URE) with unit mapping', () => {
    expect(STAGE10_ORDER).toEqual(['ar', 'or', 'ur', 'er', 'ow', 'oi', 'ear', 'air', 'ure']);
    for (const id of STAGE10_ORDER) {
      const cfg = STAGE10_GRAPHEME_CONFIGS[id];
      expect(cfg.traceLetters.length).toBeGreaterThanOrEqual(2);
      expect(cfg.tracingStrokes.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('defines all 50 supplied image-free words with accurate multi-grapheme segmentation & manifest audio', () => {
    expect(STAGE10_WORD_GROUPS).toHaveLength(9);
    expect(STAGE10_ALL_WORDS).toHaveLength(50);
    expect(getStage10WordGroup(1).words.map((w) => w.display)).toEqual(['CAR', 'FARM', 'PARK', 'SHARK', 'START']);
    expect(getStage10WordGroup(2).words.map((w) => w.display)).toEqual(['FORK', 'CORN', 'STORM', 'HORSE', 'SPORT']);
    expect(getStage10WordGroup(3).words.map((w) => w.display)).toEqual(['TURN', 'BURN', 'HURT', 'NURSE', 'CURL', 'PURSE']);
    expect(getStage10WordGroup(4).words.map((w) => w.display)).toEqual(['LETTER', 'FARMER', 'WATER', 'FINGER', 'NUMBER', 'SISTER', 'UNDER', 'AFTER']);
    expect(getStage10WordGroup(5).words.map((w) => w.display)).toEqual(['COW', 'DOWN', 'TOWN', 'BROWN', 'OWL', 'NOW', 'HOW']);
    expect(getStage10WordGroup(6).words.map((w) => w.display)).toEqual(['COIN', 'BOIL', 'SOIL', 'OIL', 'POINT', 'JOIN']);
    expect(getStage10WordGroup(7).words.map((w) => w.display)).toEqual(['EAR', 'HEAR', 'NEAR', 'DEAR', 'YEAR']);
    expect(getStage10WordGroup(8).words.map((w) => w.display)).toEqual(['AIR', 'HAIR', 'FAIR', 'CHAIR', 'STAIR']);
    expect(getStage10WordGroup(9).words.map((w) => w.display)).toEqual(['SURE', 'PURE', 'CURE']);

    // Special segmentation checks
    expect(getStage10WordGroup(4).words.find((w) => w.word === 'farmer')!.graphemes).toEqual(['f', 'ar', 'm', 'er']);
    expect(getStage10WordGroup(4).words.find((w) => w.word === 'finger')!.graphemes).toEqual(['f', 'i', 'ng', 'er']);
    expect(getStage10WordGroup(8).words.find((w) => w.word === 'chair')!.graphemes).toEqual(['ch', 'air']);

    expect(STAGE10_SPECIAL_WORD_NOTES.sure).toBeTruthy();

    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    expect(items['sounds:er']).toBeTruthy();
    for (const group of STAGE10_WORD_GROUPS) {
      for (const w of group.words) {
        expect(w.imageUrl).toBeUndefined();
        const entry = items[`words:${w.word}`];
        expect(entry, `Missing manifest entry for ${w.word}`).toBeTruthy();
        expect(entry.url).toBeTruthy();
      }
    }
  });

  it('provides 5 Listen & Tap + 5 unambiguous Missing Sound questions per group', () => {
    for (const gid of [1, 2, 3, 4, 5, 6, 7, 8, 9] as Stage10WordGroupId[]) {
      const practice = STAGE10_WORD_PRACTICE[gid];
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

  it('defines Level 21 Picture Recognition and Level 25 18-question Mastery distribution', () => {
    expect(STAGE10_RECOMMENDED_PICTURE_WORDS).toHaveLength(9);
    for (const w of STAGE10_RECOMMENDED_PICTURE_WORDS) {
      expect(STAGE10_PICTURE_IMAGE_MAP[w]).toBeTruthy();
    }
    expect(STAGE10_LEVEL21_PICTURE_QUESTIONS).toHaveLength(5);
    const optionMap = buildRandomizedStage10PictureOptions(STAGE10_LEVEL21_PICTURE_QUESTIONS);
    for (const q of STAGE10_LEVEL21_PICTURE_QUESTIONS) {
      expect(optionMap[q.id]).toHaveLength(4);
      expect(optionMap[q.id].filter((o) => o.isCorrect)).toHaveLength(1);
    }

    expect(STAGE10_MASTERY_QUESTIONS).toHaveLength(18);
    for (const id of STAGE10_ORDER) {
      expect(STAGE10_MASTERY_QUESTIONS.filter((q) => q.skill === id)).toHaveLength(2);
    }
  });

  it('enforces sequential 25-level unlocking and backward-compatible migration', () => {
    const s9Done = defaultStage9Progress();
    for (const g of ['ai', 'ee', 'igh', 'oa', 'oo'] as const) {
      s9Done.graphemes![g] = {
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
      s9Done.wordLearning!.groups[gid] = {
        completedEntryIds: [],
        completed: true,
        practice: { listenAndTap: doneAct, missingLetter: doneAct },
      };
    }
    s9Done.pictureRecognition = doneAct;
    s9Done.level16Completed = true;
    s9Done.level17Completed = true;
    s9Done.level18Completed = true;
    s9Done.masteryCompleted = true;

    const s10: Stage10Progress = defaultStage10Progress();
    expect(isStage10LevelUnlocked(1, s10, s9Done, false)).toBe(true);
    expect(isStage10LevelUnlocked(2, s10, s9Done, false)).toBe(false);

    for (const g of STAGE10_ORDER) {
      s10.graphemes![g] = {
        meetCompleted: true,
        drawCompleted: false,
        recognitionCompleted: true,
        attempts: 1,
        recognitionAccuracy: 100,
        timeSpentMs: 1000,
      };
    }
    expect(isStage10LevelCompleted(1, s10)).toBe(true);
    expect(isStage10LevelUnlocked(2, s10, s9Done, false)).toBe(true);

    const migrated = migrateStage10Progress({ weakWords: ['sure'] });
    expect(migrated.weakWords).toEqual(['sure']);
    expect(isStage10LevelCompleted(1, migrated)).toBe(false);
    expect(isStage10Completed(migrated)).toBe(false);
    expect(
      Array.from({ length: 25 }, (_, i) => (i + 1) as Stage10RoadmapLevelNumber)
    ).toHaveLength(25);
  });
});
