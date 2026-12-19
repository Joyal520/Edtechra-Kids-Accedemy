import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE5_CUMULATIVE_ALPHABET,
  STAGE5_GRAPHEME_CONFIGS,
  STAGE5_ORDER,
} from '../components/stage5/stage5Config';
import {
  STAGE5_ALL_WORDS,
  STAGE5_WORD_GROUPS,
  STAGE5_WORD_PRACTICE,
  getStage5WordGroup,
} from '../components/stage5/stage5WordGroups';
import { STAGE5_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';
import {
  STAGE5_LEVEL17_PICTURE_QUESTIONS,
  buildRandomizedStage5PictureOptions,
} from '../components/stage5/stage5PictureData';
import { STAGE5_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  defaultStage4Progress,
  defaultStage5Progress,
  isStage5Completed,
  isStage5LevelCompleted,
  isStage5LevelUnlocked,
  migrateStage5Progress,
  type Stage5Progress,
  type Stage5RoadmapLevelNumber,
  type Stage5WordGroupId,
} from '../store/AppContext';

describe('Stage 5 – Rare Letters Curriculum & Progression', () => {
  it('defines the exact 19-level Stage 5 roadmap in sequential order', () => {
    expect(STAGE5_ROADMAP_LEVELS.map((l) => l.level)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
    ]);
    expect(STAGE5_ROADMAP_LEVELS[0].title).toBe('Discover Rare Letters');
    expect(STAGE5_ROADMAP_LEVELS[1].title).toBe('Trace My Letters');
    expect(STAGE5_ROADMAP_LEVELS[16].title).toBe('Picture Recognition');
    expect(STAGE5_ROADMAP_LEVELS[17].title).toBe('Rare Letters Revision');
    expect(STAGE5_ROADMAP_LEVELS[18].title).toBe('Stage 5 Mastery');
    expect(STAGE5_WORD_GROUP_LEVELS).toHaveLength(14);
  });

  it('defines J, V, W, Y, Z, X, QU with two-phoneme sequences for X (/k/+/s/) and QU (/k/+/w/)', () => {
    expect(STAGE5_ORDER).toEqual(['j', 'v', 'w', 'y', 'z', 'x', 'qu']);
    expect(STAGE5_CUMULATIVE_ALPHABET).toHaveLength(26);
    expect(STAGE5_GRAPHEME_CONFIGS.x.phonemeSequence).toEqual(['k', 's']);
    expect(STAGE5_GRAPHEME_CONFIGS.qu.phonemeSequence).toEqual(['k', 'w']);

    for (const id of STAGE5_ORDER) {
      const cfg = STAGE5_GRAPHEME_CONFIGS[id];
      expect(cfg.tracingStrokes.length).toBeGreaterThanOrEqual(1);
      expect(cfg.upperTracingStrokes?.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('defines all 7 image-free word groups (28 words) with QU grouped and audio manifest entries', () => {
    expect(STAGE5_WORD_GROUPS).toHaveLength(7);
    expect(getStage5WordGroup(1).words.map((w) => w.display)).toEqual(['JAM', 'JET', 'JIG', 'JOG']);
    expect(getStage5WordGroup(2).words.map((w) => w.display)).toEqual(['VAN', 'VET', 'VEST', 'VANS']);
    expect(getStage5WordGroup(3).words.map((w) => w.display)).toEqual(['WET', 'WIN', 'WIG', 'WAG']);
    expect(getStage5WordGroup(4).words.map((w) => w.display)).toEqual(['YES', 'YET', 'YAM', 'YAP']);
    expect(getStage5WordGroup(5).words.map((w) => w.display)).toEqual(['ZIP', 'ZAP', 'ZIG', 'ZAG']);
    expect(getStage5WordGroup(6).words.map((w) => w.display)).toEqual(['SIX', 'MIX', 'FIX', 'BOX']);
    expect(getStage5WordGroup(7).words.map((w) => w.display)).toEqual(['QUIT', 'QUIZ', 'QUIP', 'QUILT']);
    expect(STAGE5_ALL_WORDS).toHaveLength(28);

    // QU is grouped as one tile in QUIT, QUIZ, QUIP, QUILT
    for (const w of getStage5WordGroup(7).words) {
      expect(w.graphemes[0]).toBe('qu');
    }

    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    for (const group of STAGE5_WORD_GROUPS) {
      for (const w of group.words) {
        expect(w.imageUrl).toBeUndefined();
        const entry = items[`words:${w.word}`];
        expect(entry, `Missing manifest entry for ${w.word}`).toBeTruthy();
        expect(entry.url).toBe(`/audio/phonics/words/${w.word}.mp3`);
      }
    }
  });

  it('provides 5 Listen & Tap and 5 unambiguous Missing Letter/Sound questions per group', () => {
    for (const groupId of [1, 2, 3, 4, 5, 6, 7] as Stage5WordGroupId[]) {
      const practice = STAGE5_WORD_PRACTICE[groupId];
      expect(practice.listenAndTap).toHaveLength(5);
      expect(practice.missingLetter).toHaveLength(5);

      for (const q of practice.listenAndTap) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.options).toContain(q.targetWord);
      }

      for (const q of practice.missingLetter) {
        expect(q.options).toHaveLength(3);
        expect(new Set(q.options).size).toBe(3);
        expect(q.options).toContain(q.missingLetter);
        expect(q.template.replace(/\s+/g, '').replace('_', q.missingLetter)).toBe(q.targetWord);
      }
    }

    // Group 7 Q1-Q4 use single QU tile; Q5 uses U after Q
    expect(STAGE5_WORD_PRACTICE[7].missingLetter.slice(0, 4).map((q) => q.missingLetter)).toEqual([
      'QU', 'QU', 'QU', 'QU',
    ]);
    expect(STAGE5_WORD_PRACTICE[7].missingLetter[4].missingLetter).toBe('U');
  });

  it('defines Level 17 Picture Recognition for JAM, VAN, WIG, ZIP, BOX, QUILT with 2x2 grids', () => {
    expect(STAGE5_LEVEL17_PICTURE_QUESTIONS.map((q) => q.word)).toEqual([
      'JAM', 'VAN', 'WIG', 'ZIP', 'BOX', 'QUILT',
    ]);
    const randomized = buildRandomizedStage5PictureOptions(STAGE5_LEVEL17_PICTURE_QUESTIONS);
    for (const q of STAGE5_LEVEL17_PICTURE_QUESTIONS) {
      const opts = randomized[q.id];
      expect(opts).toHaveLength(4);
      expect(opts.filter((o) => o.isCorrect)).toHaveLength(1);
      expect(q.imageUrl).toBeTruthy();
    }
  });

  it('enforces sequential unlocking and migrates legacy Stage 5 records safely', () => {
    const s4 = defaultStage4Progress();
    const s5 = defaultStage5Progress();

    expect(isStage5LevelUnlocked(1, s5, s4, false)).toBe(false);
    for (const s of ['r', 'h', 'b', 'f', 'l'] as const) {
      s4.sounds[s] = {
        meetCompleted: true,
        drawCompleted: true,
        recognitionCompleted: true,
        attempts: 1,
        recognitionAccuracy: 100,
        timeSpentMs: 1000,
      };
    }
    for (const g of [1, 2, 3, 4, 5, 6] as const) {
      s4.wordLearning!.groups[g] = {
        completedEntryIds: [],
        lessonCompleted: true,
        completed: true,
      };
    }
    s4.imageChallenge = {
      completed: true,
      score: 100,
      correctCount: 5,
      firstAttemptCount: 5,
      retries: 0,
      timeSpentMs: 1000,
      questions: {},
    };
    s4.revisionCompleted = true;
    s4.masteryCompleted = true;

    expect(isStage5LevelUnlocked(1, s5, s4, false)).toBe(true);
    expect(isStage5LevelUnlocked(2, s5, s4, false)).toBe(false);
    expect(isStage5Completed(s5)).toBe(false);

    // Legacy Stage 5 record (sh/ch) migrates safely without auto-completing new Rare Letters levels
    const legacyS5 = {
      ...defaultStage5Progress(),
      completedSounds: ['sh', 'ch'],
    } as unknown as Stage5Progress;

    const migrated = migrateStage5Progress(legacyS5);
    expect(migrated.completedSounds).toEqual([]);
    expect(isStage5LevelCompleted(1, migrated)).toBe(false);
    expect(isStage5LevelCompleted(18, migrated)).toBe(false);
    expect(isStage5LevelCompleted(19 as Stage5RoadmapLevelNumber, migrated)).toBe(false);
  });
});
