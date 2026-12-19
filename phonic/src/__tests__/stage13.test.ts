import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import { splitWordToPhonemes } from '../audio/phonemeMap';
import {
  defaultStage12Progress,
  defaultStage13Progress,
  isStage13LevelCompleted,
  isStage13LevelUnlocked,
  migrateStage13Progress,
  type Stage12Progress,
  type Stage13RoadmapLevelNumber,
} from '../store/AppContext';
import { STAGE13_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  STAGE13_CONSONANT_FAMILIES,
  STAGE13_SAME_SPELLING_COMPARISONS,
} from '../components/stage13/stage13Config';
import {
  STAGE13_ALL_WORDS,
  STAGE13_WORD_GROUPS,
} from '../components/stage13/stage13WordGroups';
import {
  buildStage13PictureSessionQuestions,
  STAGE13_PICTURE_BANK,
} from '../components/stage13/stage13PictureData';
import {
  STAGE13_MASTERY_QUESTIONS,
  STAGE13_REVISION_QUESTIONS,
} from '../components/stage13/Stage13CumulativeLevels';
import { STAGE13_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';

describe('Stage 13 – Alternative Consonant Spellings', () => {
  it('defines the exact 29-level roadmap in sequential order', () => {
    expect(STAGE13_ROADMAP_LEVELS).toHaveLength(29);
    expect(STAGE13_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 29 }, (_, i) => i + 1)
    );
    expect(STAGE13_WORD_GROUP_LEVELS).toHaveLength(24);
    expect(STAGE13_CONSONANT_FAMILIES).toHaveLength(12);
  });

  it('has 12 image-free consonant groups (38 words) and valid audio manifest entries', () => {
    expect(STAGE13_WORD_GROUPS).toHaveLength(12);
    expect(STAGE13_ALL_WORDS).toHaveLength(38);

    const items = manifest.items as Record<string, { url: string }>;
    for (const wordEntry of STAGE13_ALL_WORDS) {
      const slug = wordEntry.word.toLowerCase();
      expect(items[`words:${slug}`]).toBeDefined();
      expect(items[`words:${slug}`].url).toMatch(/\.mp3$/);
      expect((wordEntry as unknown as { imageUrl?: string }).imageUrl).toBeUndefined();
    }
  });

  it('has 5 Listen & Tap (4 options) and 5 Missing Spelling (4 options) per group', () => {
    for (const group of STAGE13_WORD_GROUPS) {
      expect(group.listenAndTap).toHaveLength(5);
      expect(group.missingLetter).toHaveLength(5);
      for (const q of group.listenAndTap) {
        expect(q.options).toHaveLength(4);
        expect(q.options).toContain(q.targetWord);
      }
      for (const q of group.missingLetter) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.options).toContain(q.missingLetter);
      }
    }
  });

  it('supports Stage 13 grapheme segmentation and same-spelling comparisons', () => {
    expect(splitWordToPhonemes('bridge')).toEqual(['b', 'r', 'i', 'dge']);
    expect(splitWordToPhonemes('knee')).toEqual(['kn', 'ee']);
    expect(splitWordToPhonemes('mission')).toEqual(['m', 'i', 'ssion']);
    expect(splitWordToPhonemes('cheque')).toEqual(['ch', 'e', 'que']);
    expect(splitWordToPhonemes('table')).toEqual(['t', 'a', 'b', 'le']);
    expect(STAGE13_SAME_SPELLING_COMPARISONS).toHaveLength(6);
    expect(STAGE13_PICTURE_BANK).toHaveLength(14);
    expect(buildStage13PictureSessionQuestions()).toHaveLength(5);
    expect(STAGE13_REVISION_QUESTIONS).toHaveLength(12);
    expect(STAGE13_MASTERY_QUESTIONS).toHaveLength(12);
  });

  it('enforces sequential unlocking and backward-compatible migration', () => {
    const emptyS12 = defaultStage12Progress();
    const s13 = migrateStage13Progress(undefined);
    expect(isStage13LevelUnlocked(1, s13, emptyS12, false)).toBe(false);

    const donePractice = {
      completed: true,
      score: 5,
      correctCount: 5,
      firstAttemptCount: 5,
      retries: 0,
      timeSpentMs: 1000,
      questions: {},
    };

    const doneS12: Stage12Progress = {
      ...emptyS12,
      level1Completed: true,
      level2Completed: true,
      wordLearning: {
        groups: Object.fromEntries(
          [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((gid) => [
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
      level26Completed: true,
      masteryCompleted: true,
    };

    expect(isStage13LevelUnlocked(1, s13, doneS12, false)).toBe(true);
    expect(isStage13LevelUnlocked(2, s13, doneS12, false)).toBe(false);

    const lvl1Done = { ...defaultStage13Progress(), level1Completed: true };
    expect(isStage13LevelCompleted(1, lvl1Done)).toBe(true);
    expect(isStage13LevelUnlocked(2 as Stage13RoadmapLevelNumber, lvl1Done, doneS12, false)).toBe(true);
  });
});
