import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE2_CUMULATIVE_SOUNDS,
  STAGE2_LETTER_CONFIGS,
  STAGE2_ORDER,
} from '../components/stage2/stage2Config';
import {
  STAGE2_ALL_WORDS,
  STAGE2_WORD_GROUPS,
  STAGE2_WORD_IMAGE_MAP,
  getStage2WordGroup,
} from '../components/stage2/stage2WordGroups';
import { STAGE2_WORD_PRACTICE } from '../components/stage2/stage2WordPracticeConfig';
import { STAGE2_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';
import {
  STAGE2_LEVEL15_PICTURE_QUESTIONS,
  buildRandomizedStage2PictureOptions,
} from '../components/stage2/stage2PictureData';
import { STAGE2_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  defaultStage2Progress,
  isStage2LevelCompleted,
  isStage2LevelUnlocked,
  isStage3LevelUnlocked,
  defaultStage3Progress,
  migrateStage2Progress,
  type Stage2AlphabetProgress,
  type Stage2RoadmapLevelNumber,
  type Stage2WordGroupId,
} from '../store/AppContext';

describe('Stage 2 – Growing Sounds Curriculum & Progression', () => {
  it('defines the exact 17-level Stage 2 roadmap in sequential order', () => {
    expect(STAGE2_ROADMAP_LEVELS.map((l) => l.level)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
    ]);
    expect(STAGE2_ROADMAP_LEVELS[0].title).toBe('Discover M, D, G, O');
    expect(STAGE2_ROADMAP_LEVELS[1].title).toBe('Trace My Letters');
    expect(STAGE2_ROADMAP_LEVELS[14].title).toBe('Picture Recognition');
    expect(STAGE2_ROADMAP_LEVELS[15].title).toBe('Growing Sounds Revision');
    expect(STAGE2_ROADMAP_LEVELS[16].title).toBe('Stage 2 Mastery');
    expect(STAGE2_WORD_GROUP_LEVELS).toHaveLength(12);
  });

  it('defines M, D, G, O sounds, British phonemes, cumulative 10 sounds, and tracing strokes', () => {
    expect(STAGE2_ORDER).toEqual(['m', 'd', 'g', 'o']);
    expect([...STAGE2_CUMULATIVE_SOUNDS]).toEqual([
      's', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o',
    ]);
    expect(STAGE2_LETTER_CONFIGS.m.sound).toBe('/m/');
    expect(STAGE2_LETTER_CONFIGS.d.sound).toBe('/d/');
    expect(STAGE2_LETTER_CONFIGS.g.sound).toBe('/g/');
    expect(STAGE2_LETTER_CONFIGS.o.sound).toBe('/ɒ/');

    for (const id of STAGE2_ORDER) {
      const cfg = STAGE2_LETTER_CONFIGS[id];
      expect(cfg.tracingStrokes.length).toBeGreaterThanOrEqual(1);
      expect(cfg.upperTracingStrokes?.length).toBeGreaterThanOrEqual(1);
      expect(cfg.examples).toHaveLength(3);
    }
  });

  it('defines all 6 word groups (22 words total) with audio manifest entries and illustrations', () => {
    expect(STAGE2_WORD_GROUPS).toHaveLength(6);
    expect(getStage2WordGroup(1).words.map((w) => w.display)).toEqual(['MAN', 'MAP', 'MAT', 'MAD']);
    expect(getStage2WordGroup(2).words.map((w) => w.display)).toEqual(['DAD', 'GAP', 'GAS']);
    expect(getStage2WordGroup(3).words.map((w) => w.display)).toEqual(['DID', 'DIM', 'DIP', 'DIG']);
    expect(getStage2WordGroup(4).words.map((w) => w.display)).toEqual(['DOG', 'DOT', 'GOT', 'MOP']);
    expect(getStage2WordGroup(5).words.map((w) => w.display)).toEqual(['PIG', 'POT', 'TOP', 'NOD']);
    expect(getStage2WordGroup(6).words.map((w) => w.display)).toEqual(['NOT', 'ON', 'AND']);
    expect(STAGE2_ALL_WORDS).toHaveLength(22);

    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    for (const word of STAGE2_ALL_WORDS) {
      const entry = items[`words:${word}`];
      expect(entry, `Missing manifest entry for ${word}`).toBeTruthy();
      expect(entry.url).toBe(`/audio/phonics/words/${word}.mp3`);
      expect(STAGE2_WORD_IMAGE_MAP[word]).toBeTruthy();
    }
  });

  it('provides 5 Listen & Tap and 5 unambiguous Missing Letter questions per group', () => {
    for (const groupId of [1, 2, 3, 4, 5, 6] as Stage2WordGroupId[]) {
      const practice = STAGE2_WORD_PRACTICE[groupId];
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

  it('defines Level 15 Picture Recognition for MAN, MAP, DOG, PIG, MAT with 2x2 grids', () => {
    expect(STAGE2_LEVEL15_PICTURE_QUESTIONS.map((q) => q.word)).toEqual([
      'MAN', 'MAP', 'DOG', 'PIG', 'MAT',
    ]);
    const randomized = buildRandomizedStage2PictureOptions(STAGE2_LEVEL15_PICTURE_QUESTIONS);
    for (const q of STAGE2_LEVEL15_PICTURE_QUESTIONS) {
      const opts = randomized[q.id];
      expect(opts).toHaveLength(4);
      expect(opts.filter((o) => o.isCorrect)).toHaveLength(1);
      expect(q.imageUrl).toBeTruthy();
    }
  });

  it('enforces sequential unlocking and migrates legacy Stage 2 records safely', () => {
    const fresh = defaultStage2Progress();
    const s3 = defaultStage3Progress();

    // New student / halfway Stage 1: Stage 2 Level 1 is locked
    expect(isStage2LevelUnlocked(1, fresh, ['letters', 'tracing'], false)).toBe(false);

    // Completed Stage 1 (all 14 steps): Stage 2 Level 1 unlocked, Level 2 locked
    const satpinDone = [
      'letters', 'tracing', 'g1-meet', 'g1-recognise', 'g2-meet', 'g2-recognise',
      'g3-blend', 'g3-recognise', 'g4-blend', 'g4-recognise', 'g5-blend', 'g5-recognise',
      'g6-revision', 'satpin-mastery',
    ];
    expect(isStage2LevelUnlocked(1, fresh, satpinDone, false)).toBe(true);
    expect(isStage2LevelUnlocked(2, fresh, satpinDone, false)).toBe(false);

    // Legacy Stage 2 record (currentLetter: 'c') does NOT unlock/auto-complete new Stage 2 or Stage 3
    const legacyS2 = {
      ...defaultStage2Progress(),
      currentLetter: 'c',
      completedLetters: ['c', 'k'],
      letters: { c: { meetCompleted: true, drawCompleted: true, recognitionCompleted: true } },
    } as unknown as Stage2AlphabetProgress;

    const migrated = migrateStage2Progress(legacyS2);
    expect(migrated.currentLetter).toBe('m');
    expect(migrated.completedLetters).toEqual([]);
    expect(isStage2LevelCompleted(1, migrated)).toBe(false);
    expect(isStage2LevelCompleted(16, migrated)).toBe(false);
    expect(isStage2LevelCompleted(17, migrated)).toBe(false);
    expect(isStage3LevelUnlocked(1, s3, migrated, false)).toBe(false);

    // Completing Level 17 unlocks Stage 3
    migrated.masteryCompleted = true;
    expect(isStage2LevelCompleted(17 as Stage2RoadmapLevelNumber, migrated)).toBe(true);
    expect(isStage3LevelUnlocked(1, s3, migrated, false)).toBe(true);
  });
});
