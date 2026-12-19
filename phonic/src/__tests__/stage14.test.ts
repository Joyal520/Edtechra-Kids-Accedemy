import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  defaultStage13Progress,
  defaultStage14Progress,
  isStage14Completed,
  isStage14LevelCompleted,
  isStage14LevelUnlocked,
  migrateStage14Progress,
  type Stage13Progress,
  type Stage14RoadmapLevelNumber,
} from '../store/AppContext';
import { STAGE14_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  STAGE14_COMPOUND_WORDS,
  STAGE14_PREFIXES,
  STAGE14_SCHWA_WORDS,
  STAGE14_SPELLING_RULES,
  STAGE14_SUFFIXES,
  STAGE14_SYLLABLE_WORDS,
} from '../components/stage14/stage14Config';
import {
  buildStage14PictureSessionQuestions,
  STAGE14_PICTURE_BANK,
} from '../components/stage14/stage14PictureData';
import {
  STAGE14_DETECTIVE_CHALLENGE_QUESTIONS,
  STAGE14_MASTERY_QUESTIONS,
  STAGE14_SCHWA_QUESTIONS,
  STAGE14_WORD_BUILDING_QUESTIONS,
} from '../components/stage14/Stage14SchwaAndCumulativeLevels';

describe('Stage 14 – Word Detective', () => {
  it('defines the exact 30-level roadmap in sequential order', () => {
    expect(STAGE14_ROADMAP_LEVELS).toHaveLength(30);
    expect(STAGE14_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 30 }, (_, i) => i + 1)
    );
  });

  it('includes all 6 curriculum sections with required examples', () => {
    expect(STAGE14_SYLLABLE_WORDS).toHaveLength(12);
    expect(STAGE14_COMPOUND_WORDS).toHaveLength(10);
    expect(STAGE14_PREFIXES.map((p) => p.prefix)).toEqual([
      'UN-', 'RE-', 'DIS-', 'MIS-', 'PRE-',
    ]);
    expect(STAGE14_SUFFIXES).toHaveLength(11);
    expect(STAGE14_SPELLING_RULES).toHaveLength(12);
    expect(STAGE14_SCHWA_WORDS).toHaveLength(8);
  });

  it('registers all Stage 14 audio words in manifest.json', () => {
    const items = manifest.items as Record<string, { url: string }>;
    const words = new Set<string>([
      ...STAGE14_SYLLABLE_WORDS.map((w) => w.word.toLowerCase()),
      ...STAGE14_COMPOUND_WORDS.map((w) => w.compound.toLowerCase()),
      ...STAGE14_PREFIXES.flatMap((p) => p.examples.map((e) => e.result.toLowerCase())),
      ...STAGE14_SUFFIXES.flatMap((s) => s.examples.map((e) => e.result.toLowerCase())),
      ...STAGE14_SPELLING_RULES.map((r) => r.result.toLowerCase()),
      ...STAGE14_SCHWA_WORDS.map((w) => w.word.toLowerCase()),
    ]);
    for (const slug of words) {
      expect(items[`words:${slug}`]).toBeDefined();
      expect(items[`words:${slug}`].url).toMatch(/\.mp3$/);
    }
  });

  it('has valid Picture Recognition, Schwa, Word Building, Detective Challenge, and Mastery sets', () => {
    expect(STAGE14_PICTURE_BANK).toHaveLength(8);
    expect(buildStage14PictureSessionQuestions()).toHaveLength(5);
    expect(STAGE14_SCHWA_QUESTIONS).toHaveLength(5);
    expect(STAGE14_WORD_BUILDING_QUESTIONS).toHaveLength(6);
    expect(STAGE14_DETECTIVE_CHALLENGE_QUESTIONS).toHaveLength(6);
    expect(STAGE14_MASTERY_QUESTIONS).toHaveLength(10);
  });

  it('enforces sequential unlocking and backward-compatible migration', () => {
    const emptyS13 = defaultStage13Progress();
    const s14 = migrateStage14Progress(undefined);
    expect(isStage14LevelUnlocked(1, s14, emptyS13, false)).toBe(false);

    const donePractice = {
      completed: true,
      score: 5,
      correctCount: 5,
      firstAttemptCount: 5,
      retries: 0,
      timeSpentMs: 1000,
      questions: {},
    };

    const doneS13: Stage13Progress = {
      ...emptyS13,
      level1Completed: true,
      level2Completed: true,
      wordLearning: {
        groups: Object.fromEntries(
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((gid) => [
            gid,
            {
              completed: true,
              completedEntryIds: ['x'],
              practice: { listenAndTap: donePractice, missingLetter: donePractice },
            },
          ])
        ),
      },
      pictureRecognition: donePractice,
      level28Completed: true,
      masteryCompleted: true,
    };

    expect(isStage14LevelUnlocked(1, s14, doneS13, false)).toBe(true);
    expect(isStage14LevelUnlocked(2, s14, doneS13, false)).toBe(false);

    const lvl1Done = {
      ...defaultStage14Progress(),
      completedLevels: [1] as Stage14RoadmapLevelNumber[],
    };
    expect(isStage14LevelCompleted(1, lvl1Done)).toBe(true);
    expect(isStage14LevelUnlocked(2, lvl1Done, doneS13, false)).toBe(true);
    expect(isStage14Completed(lvl1Done)).toBe(false);
  });
});
