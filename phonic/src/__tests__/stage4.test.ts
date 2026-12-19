import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE4_CUMULATIVE_SOUNDS,
  STAGE4_ORDER,
  STAGE4_SOUND_CONFIGS,
} from '../components/stage4/stage4Config';
import {
  STAGE4_ALL_WORDS,
  STAGE4_WORD_GROUPS,
  STAGE4_WORD_PRACTICE,
  getStage4WordGroup,
} from '../components/stage4/stage4WordGroups';
import { STAGE4_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';
import {
  STAGE4_LEVEL15_PICTURE_QUESTIONS,
  buildRandomizedStage4PictureOptions,
} from '../components/stage4/stage4PictureRecognitionData';
import { STAGE4_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  defaultStage3Progress,
  defaultStage4Progress,
  isStage4Completed,
  isStage4LevelCompleted,
  isStage4LevelUnlocked,
  migrateStage4Progress,
  type Stage4AlphabetProgress,
  type Stage4RoadmapLevelNumber,
  type Stage4WordGroupId,
} from '../store/AppContext';

describe('Stage 4 – More Consonant Sounds Curriculum & Progression', () => {
  it('defines the exact 17-level Stage 4 roadmap in sequential order', () => {
    expect(STAGE4_ROADMAP_LEVELS.map((l) => l.level)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
    ]);
    expect(STAGE4_ROADMAP_LEVELS[0].title).toBe('Discover New Sounds');
    expect(STAGE4_ROADMAP_LEVELS[1].title).toBe('Trace My Letters');
    expect(STAGE4_ROADMAP_LEVELS[14].title).toBe('Picture Recognition');
    expect(STAGE4_ROADMAP_LEVELS[15].title).toBe('More Consonants Revision');
    expect(STAGE4_ROADMAP_LEVELS[16].title).toBe('Stage 4 Mastery');
    expect(STAGE4_WORD_GROUP_LEVELS).toHaveLength(12);
  });

  it('defines R, H, B, F, L sounds, cumulative 19 sounds, and tracing strokes', () => {
    expect(STAGE4_ORDER).toEqual(['r', 'h', 'b', 'f', 'l']);
    expect([...STAGE4_CUMULATIVE_SOUNDS]).toEqual([
      's', 'a', 't', 'p', 'i', 'n', 'm', 'd', 'g', 'o', 'c', 'k', 'e', 'u', 'r', 'h', 'b', 'f', 'l',
    ]);
    expect(STAGE4_SOUND_CONFIGS.r.sound).toBe('/r/');
    expect(STAGE4_SOUND_CONFIGS.h.sound).toBe('/h/');
    expect(STAGE4_SOUND_CONFIGS.b.sound).toBe('/b/');
    expect(STAGE4_SOUND_CONFIGS.f.sound).toBe('/f/');
    expect(STAGE4_SOUND_CONFIGS.l.sound).toBe('/l/');

    for (const id of STAGE4_ORDER) {
      const cfg = STAGE4_SOUND_CONFIGS[id];
      expect(cfg.tracingStrokes.length).toBeGreaterThanOrEqual(1);
      expect(cfg.upperTracingStrokes?.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('defines all 6 image-free word groups (24 words) with audio manifest entries', () => {
    expect(STAGE4_WORD_GROUPS).toHaveLength(6);
    expect(getStage4WordGroup(1).words.map((w) => w.display)).toEqual(['RAM', 'RAN', 'RAT', 'RIP']);
    expect(getStage4WordGroup(2).words.map((w) => w.display)).toEqual(['HAT', 'HAM', 'HIT', 'HEN']);
    expect(getStage4WordGroup(3).words.map((w) => w.display)).toEqual(['BAT', 'BAG', 'BED', 'BIG']);
    expect(getStage4WordGroup(4).words.map((w) => w.display)).toEqual(['FAN', 'FAT', 'FIT', 'FUN']);
    expect(getStage4WordGroup(5).words.map((w) => w.display)).toEqual(['LAP', 'LEG', 'LIP', 'LOT']);
    expect(getStage4WordGroup(6).words.map((w) => w.display)).toEqual(['RED', 'RUG', 'RUB', 'LOG']);
    expect(STAGE4_ALL_WORDS).toHaveLength(24);

    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    for (const group of STAGE4_WORD_GROUPS) {
      for (const w of group.words) {
        expect(w.imageUrl).toBeUndefined();
        const entry = items[`words:${w.word}`];
        expect(entry, `Missing manifest entry for ${w.word}`).toBeTruthy();
        expect(entry.url).toBe(`/audio/phonics/words/${w.word}.mp3`);
      }
    }
  });

  it('provides 5 Listen & Tap and 5 unambiguous Missing Letter questions per group', () => {
    for (const groupId of [1, 2, 3, 4, 5, 6] as Stage4WordGroupId[]) {
      const practice = STAGE4_WORD_PRACTICE[groupId];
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

  it('defines Level 15 Picture Recognition for RAT, HAT, BAG, FAN, LEG with 2x2 grids', () => {
    expect(STAGE4_LEVEL15_PICTURE_QUESTIONS.map((q) => q.word)).toEqual([
      'RAT', 'HAT', 'BAG', 'FAN', 'LEG',
    ]);
    const randomized = buildRandomizedStage4PictureOptions(STAGE4_LEVEL15_PICTURE_QUESTIONS);
    for (const q of STAGE4_LEVEL15_PICTURE_QUESTIONS) {
      const opts = randomized[q.id];
      expect(opts).toHaveLength(4);
      expect(opts.filter((o) => o.isCorrect)).toHaveLength(1);
      expect(q.imageUrl).toBeTruthy();
    }
  });

  it('enforces sequential unlocking and migrates legacy Stage 4 records safely', () => {
    const s3 = defaultStage3Progress();
    const s4 = defaultStage4Progress();

    expect(isStage4LevelUnlocked(1, s4, s3, false)).toBe(false);
    for (const l of ['c', 'k', 'e', 'u'] as const) {
      s3.letters[l] = {
        meetCompleted: true,
        drawCompleted: true,
        recognitionCompleted: true,
        attempts: 1,
        recognitionAccuracy: 100,
        timeSpentMs: 1000,
      };
    }
    for (const g of [1, 2, 3, 4, 5, 6] as const) {
      s3.wordLearning!.groups[g] = {
        completedEntryIds: [],
        lessonCompleted: true,
        completed: true,
      };
    }
    s3.imageChallenge = {
      completed: true,
      score: 100,
      correctCount: 5,
      firstAttemptCount: 5,
      retries: 0,
      timeSpentMs: 1000,
      questions: {},
    };
    s3.revisionCompleted = true;
    s3.masteryCompleted = true;

    expect(isStage4LevelUnlocked(1, s4, s3, false)).toBe(true);
    expect(isStage4LevelUnlocked(2, s4, s3, false)).toBe(false);
    expect(isStage4Completed(s4)).toBe(false);

    // Legacy Stage 4 record (currentSound: 'z') migrates safely without auto-completing new Stage 4 levels
    const legacyS4 = {
      ...defaultStage4Progress(),
      currentSound: 'z',
      completedSounds: ['z', 'w', 'v'],
    } as unknown as Stage4AlphabetProgress;

    const migrated = migrateStage4Progress(legacyS4);
    expect(migrated.currentSound).toBe('r');
    expect(migrated.completedSounds).toEqual([]);
    expect(isStage4LevelCompleted(1, migrated)).toBe(false);
    expect(isStage4LevelCompleted(16, migrated)).toBe(false);
    expect(isStage4LevelCompleted(17 as Stage4RoadmapLevelNumber, migrated)).toBe(false);
  });
});
