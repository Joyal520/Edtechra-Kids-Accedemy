import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE3_CUMULATIVE_SOUNDS,
  STAGE3_LETTER_CONFIGS,
  STAGE3_ORDER,
} from '../components/stage3/stage3Config';
import {
  STAGE3_ALL_WORDS,
  STAGE3_WORD_GROUPS,
  STAGE3_WORD_PRACTICE,
  getStage3WordGroup,
} from '../components/stage3/stage3WordGroups';
import { STAGE3_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';
import {
  STAGE3_LEVEL15_PICTURE_QUESTIONS,
  buildRandomizedStage3PictureOptions,
} from '../components/stage3/stage3PictureRecognitionData';
import { STAGE3_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  defaultStage2Progress,
  defaultStage3Progress,
  isStage3Completed,
  isStage3LevelCompleted,
  isStage3LevelUnlocked,
  migrateStage3Progress,
  type Stage3AlphabetProgress,
  type Stage3RoadmapLevelNumber,
  type Stage3WordGroupId,
} from '../store/AppContext';

describe('Stage 3 – More Sounds Curriculum & Progression', () => {
  it('defines the exact 17-level Stage 3 roadmap in sequential order', () => {
    expect(STAGE3_ROADMAP_LEVELS.map((l) => l.level)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
    ]);
    expect(STAGE3_ROADMAP_LEVELS[0].title).toBe('Discover More Sounds');
    expect(STAGE3_ROADMAP_LEVELS[1].title).toBe('Trace My Letters');
    expect(STAGE3_ROADMAP_LEVELS[14].title).toBe('Picture Recognition');
    expect(STAGE3_ROADMAP_LEVELS[15].title).toBe('More Sounds Revision');
    expect(STAGE3_ROADMAP_LEVELS[16].title).toBe('Stage 3 Mastery');
    expect(STAGE3_WORD_GROUP_LEVELS).toHaveLength(12);
  });

  it('defines C, K, E, U sounds, cumulative 14 sounds, and tracing strokes', () => {
    expect(STAGE3_ORDER).toEqual(['c', 'k', 'e', 'u']);
    expect([...STAGE3_CUMULATIVE_SOUNDS]).toEqual([
      's', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o', 'c', 'k', 'e', 'u',
    ]);
    expect(STAGE3_LETTER_CONFIGS.c.sound).toBe('/k/');
    expect(STAGE3_LETTER_CONFIGS.k.sound).toBe('/k/');
    expect(STAGE3_LETTER_CONFIGS.c.audio).toBe('k');
    expect(STAGE3_LETTER_CONFIGS.k.audio).toBe('k');
    expect(STAGE3_LETTER_CONFIGS.e.sound).toBe('/e/');
    expect(STAGE3_LETTER_CONFIGS.u.sound).toBe('/ʌ/');

    for (const id of STAGE3_ORDER) {
      const cfg = STAGE3_LETTER_CONFIGS[id];
      expect(cfg.tracingStrokes.length).toBeGreaterThanOrEqual(1);
      expect(cfg.upperTracingStrokes?.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('defines all 6 image-free word groups (24 words) with audio manifest entries', () => {
    expect(STAGE3_WORD_GROUPS).toHaveLength(6);
    expect(getStage3WordGroup(1).words.map((w) => w.display)).toEqual(['CAT', 'CAN', 'CAP', 'CAB']);
    expect(getStage3WordGroup(2).words.map((w) => w.display)).toEqual(['KIT', 'KID', 'KEG', 'KEN']);
    expect(getStage3WordGroup(3).words.map((w) => w.display)).toEqual(['PET', 'PEN', 'TEN', 'NET']);
    expect(getStage3WordGroup(4).words.map((w) => w.display)).toEqual(['CUP', 'CUT', 'CUB', 'BUG']);
    expect(getStage3WordGroup(5).words.map((w) => w.display)).toEqual(['SUN', 'RUN', 'FUN', 'GUM']);
    expect(getStage3WordGroup(6).words.map((w) => w.display)).toEqual(['MEN', 'MET', 'MUD', 'NUT']);
    expect(STAGE3_ALL_WORDS).toHaveLength(24);

    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    for (const group of STAGE3_WORD_GROUPS) {
      for (const w of group.words) {
        expect(w.imageUrl).toBeUndefined();
        const entry = items[`words:${w.word}`];
        expect(entry, `Missing manifest entry for ${w.word}`).toBeTruthy();
        expect(entry.url).toBe(`/audio/phonics/words/${w.word}.mp3`);
      }
    }
  });

  it('provides 5 Listen & Tap and 5 unambiguous Missing Letter questions per group', () => {
    for (const groupId of [1, 2, 3, 4, 5, 6] as Stage3WordGroupId[]) {
      const practice = STAGE3_WORD_PRACTICE[groupId];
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
  });

  it('defines Level 15 Picture Recognition for CAT, KID, PEN, CUP, SUN with 2x2 grids', () => {
    expect(STAGE3_LEVEL15_PICTURE_QUESTIONS.map((q) => q.word)).toEqual([
      'CAT', 'KID', 'PEN', 'CUP', 'SUN',
    ]);
    const randomized = buildRandomizedStage3PictureOptions(STAGE3_LEVEL15_PICTURE_QUESTIONS);
    for (const q of STAGE3_LEVEL15_PICTURE_QUESTIONS) {
      const opts = randomized[q.id];
      expect(opts).toHaveLength(4);
      expect(opts.filter((o) => o.isCorrect)).toHaveLength(1);
      expect(q.imageUrl).toBeTruthy();
    }
  });

  it('enforces sequential unlocking and migrates legacy Stage 3 records safely', () => {
    const s2 = defaultStage2Progress();
    const s3 = defaultStage3Progress();

    expect(isStage3LevelUnlocked(1, s3, s2, false)).toBe(false);
    s2.masteryCompleted = true;
    expect(isStage3LevelUnlocked(1, s3, s2, false)).toBe(true);
    expect(isStage3LevelUnlocked(2, s3, s2, false)).toBe(false);
    expect(isStage3Completed(s3)).toBe(false);

    // Legacy Stage 3 record (currentLetter: 'g') migrates safely without auto-completing new Stage 3 levels
    const legacyS3 = {
      ...defaultStage3Progress(),
      currentLetter: 'g',
      completedLetters: ['g', 'o', 'l'],
    } as unknown as Stage3AlphabetProgress;

    const migrated = migrateStage3Progress(legacyS3);
    expect(migrated.currentLetter).toBe('c');
    expect(migrated.completedLetters).toEqual([]);
    expect(isStage3LevelCompleted(1, migrated)).toBe(false);
    expect(isStage3LevelCompleted(16, migrated)).toBe(false);
    expect(isStage3LevelCompleted(17 as Stage3RoadmapLevelNumber, migrated)).toBe(false);
  });
});
