import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  defaultStage10Progress,
  defaultStage11Progress,
  isStage11LevelCompleted,
  isStage11LevelUnlocked,
  migrateStage11Progress,
  type Stage10Progress,
  type Stage11RoadmapLevelNumber,
} from '../store/AppContext';
import { STAGE11_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  STAGE11_ADDITIONAL_PATTERNS,
  STAGE11_CONTRAST_PAIRS,
  STAGE11_SPLIT_DIGRAPHS,
  STAGE11_TRACING_ORDER,
} from '../components/stage11/stage11Config';
import {
  STAGE11_ALL_WORDS,
  STAGE11_WORD_GROUPS,
} from '../components/stage11/stage11WordGroups';
import {
  buildStage11PictureSessionQuestions,
  STAGE11_PICTURE_BANK,
} from '../components/stage11/stage11PictureData';
import {
  STAGE11_CONTRAST_QUESTIONS,
  STAGE11_MASTERY_QUESTIONS,
  STAGE11_REVISION_QUESTIONS,
} from '../components/stage11/Stage11CumulativeLevels';
import { STAGE11_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';

describe('Stage 11 – Magic E', () => {
  it('defines the exact 21-level roadmap in sequential order', () => {
    expect(STAGE11_ROADMAP_LEVELS).toHaveLength(21);
    expect(STAGE11_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 21 }, (_, i) => i + 1)
    );
    expect(STAGE11_WORD_GROUP_LEVELS).toHaveLength(14);
    expect(STAGE11_TRACING_ORDER).toEqual(['A-E', 'E-E', 'I-E', 'O-E', 'U-E']);
    expect(STAGE11_SPLIT_DIGRAPHS).toHaveLength(5);
  });

  it('keeps UE and EW explicitly separated from split digraphs', () => {
    expect(STAGE11_ADDITIONAL_PATTERNS.map((p) => p.id)).toEqual(['UE', 'EW']);
    for (const p of STAGE11_ADDITIONAL_PATTERNS) {
      expect(p.isSplitDigraph).toBe(false);
    }
    expect(STAGE11_WORD_GROUPS[5].isSplitDigraph).toBe(false);
    expect(STAGE11_WORD_GROUPS[6].isSplitDigraph).toBe(false);
  });

  it('has 7 image-free word groups (35 words) and valid audio manifest entries', () => {
    expect(STAGE11_WORD_GROUPS).toHaveLength(7);
    expect(STAGE11_ALL_WORDS).toHaveLength(35);

    const items = manifest.items as Record<string, { url: string }>;
    const allStage11Words = new Set<string>([
      ...STAGE11_ALL_WORDS.map((w) => w.word.toLowerCase()),
      ...STAGE11_CONTRAST_PAIRS.flatMap((p) => [
        p.shortWord.toLowerCase(),
        p.magicWord.toLowerCase(),
      ]),
    ]);

    for (const slug of allStage11Words) {
      expect(items[`words:${slug}`]).toBeDefined();
      expect(items[`words:${slug}`].url).toMatch(/\.mp3$/);
    }

    for (const wordEntry of STAGE11_ALL_WORDS) {
      expect((wordEntry as unknown as { imageUrl?: string }).imageUrl).toBeUndefined();
    }
  });

  it('has 5 Listen & Tap and 5 unambiguous Missing Sound questions per group', () => {
    for (const group of STAGE11_WORD_GROUPS) {
      expect(group.listenAndTap).toHaveLength(5);
      expect(group.missingLetter).toHaveLength(5);
      for (const q of group.missingLetter) {
        expect(q.options).toHaveLength(3);
        expect(new Set(q.options).size).toBe(3);
        expect(q.options).toContain(q.missingLetter);
      }
    }
  });

  it('has valid Level 18 Contrast Challenge, Level 19 Picture Recognition, Level 20 Revision, and Level 21 20-question Mastery', () => {
    expect(STAGE11_CONTRAST_QUESTIONS).toHaveLength(10);
    expect(STAGE11_REVISION_QUESTIONS).toHaveLength(14);
    expect(STAGE11_PICTURE_BANK).toHaveLength(7);
    expect(buildStage11PictureSessionQuestions()).toHaveLength(5);

    for (const item of STAGE11_PICTURE_BANK) {
      expect(item.imageUrl).toMatch(/^\/images\/stage(10|11)\/[a-z]+\.svg$/);
    }

    expect(STAGE11_MASTERY_QUESTIONS).toHaveLength(20);
    const counts = STAGE11_MASTERY_QUESTIONS.reduce<Record<string, number>>((acc, q) => {
      acc[q.category] = (acc[q.category] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts).toEqual({
      'A-E': 3,
      'E-E': 2,
      'I-E': 3,
      'O-E': 2,
      'U-E': 2,
      UE: 2,
      EW: 2,
      CONTRAST: 4,
    });
  });

  it('enforces sequential unlocking and preserves backward-compatible migration', () => {
    const emptyS10 = defaultStage10Progress();
    const s11 = migrateStage11Progress(undefined);
    expect(isStage11LevelUnlocked(1, s11, emptyS10, false)).toBe(false);

    const donePractice = {
      completed: true,
      score: 5,
      correctCount: 5,
      firstAttemptCount: 5,
      retries: 0,
      timeSpentMs: 1000,
      questions: {},
    };

    const doneS10: Stage10Progress = {
      ...emptyS10,
      graphemes: Object.fromEntries(
        ['ar', 'or', 'ur', 'er', 'ow', 'oi', 'ear', 'air', 'ure'].map((g) => [
          g,
          {
            meetCompleted: true,
            drawCompleted: true,
            recognitionCompleted: true,
            attempts: 1,
            recognitionAccuracy: 100,
            timeSpentMs: 1000,
          },
        ])
      ),
      wordLearning: {
        groups: Object.fromEntries(
          [1, 2, 3, 4, 5, 6, 7, 8, 9].map((gid) => [
            gid,
            {
              completed: true,
              completedEntryIds: ['x'],
              practice: {
                listenAndTap: donePractice,
                missingLetter: donePractice,
              },
            },
          ])
        ),
      },
      pictureRecognition: donePractice,
      level22Completed: true,
      level23Completed: true,
      level24Completed: true,
      masteryCompleted: true,
    };

    expect(isStage11LevelUnlocked(1, s11, doneS10, false)).toBe(true);
    expect(isStage11LevelUnlocked(2, s11, doneS10, false)).toBe(false);

    const lvl1Done = { ...defaultStage11Progress(), level1Completed: true };
    expect(isStage11LevelCompleted(1, lvl1Done)).toBe(true);
    expect(isStage11LevelUnlocked(2 as Stage11RoadmapLevelNumber, lvl1Done, doneS10, false)).toBe(true);
    expect(isStage11LevelUnlocked(3 as Stage11RoadmapLevelNumber, lvl1Done, doneS10, false)).toBe(false);
  });
});
