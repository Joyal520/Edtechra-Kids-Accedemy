import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import { splitWordToPhonemes } from '../audio/phonemeMap';
import {
  defaultStage11Progress,
  defaultStage12Progress,
  isStage12LevelCompleted,
  isStage12LevelUnlocked,
  migrateStage12Progress,
  type Stage11Progress,
  type Stage12RoadmapLevelNumber,
} from '../store/AppContext';
import { STAGE12_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  STAGE12_SAME_SPELLING_COMPARISONS,
  STAGE12_SOUND_FAMILIES,
} from '../components/stage12/stage12Config';
import {
  STAGE12_ALL_WORDS,
  STAGE12_WORD_GROUPS,
} from '../components/stage12/stage12WordGroups';
import {
  buildStage12PictureSessionQuestions,
  STAGE12_PICTURE_BANK,
} from '../components/stage12/stage12PictureData';
import {
  STAGE12_MASTERY_QUESTIONS,
  STAGE12_REVISION_QUESTIONS,
} from '../components/stage12/Stage12CumulativeLevels';
import { STAGE12_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';

describe('Stage 12 – Alternative Spellings', () => {
  it('defines the exact 27-level roadmap in sequential order', () => {
    expect(STAGE12_ROADMAP_LEVELS).toHaveLength(27);
    expect(STAGE12_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 27 }, (_, i) => i + 1)
    );
    expect(STAGE12_WORD_GROUP_LEVELS).toHaveLength(22);
    expect(STAGE12_SOUND_FAMILIES).toHaveLength(5);
  });

  it('has 11 image-free sound groups (50 words) and valid audio manifest entries', () => {
    expect(STAGE12_WORD_GROUPS).toHaveLength(11);
    expect(STAGE12_ALL_WORDS).toHaveLength(50);

    const items = manifest.items as Record<string, { url: string }>;
    const allWords = new Set<string>([
      ...STAGE12_ALL_WORDS.map((w) => w.word.toLowerCase()),
      ...STAGE12_SAME_SPELLING_COMPARISONS.map((c) => c.word.toLowerCase()),
    ]);

    for (const slug of allWords) {
      expect(items[`words:${slug}`]).toBeDefined();
      expect(items[`words:${slug}`].url).toMatch(/\.mp3$/);
    }

    for (const wordEntry of STAGE12_ALL_WORDS) {
      expect((wordEntry as unknown as { imageUrl?: string }).imageUrl).toBeUndefined();
    }
  });

  it('has 5 Listen & Tap (4 options) and 5 Missing Spelling (4 options) per group including split digraph dual blanks', () => {
    for (const group of STAGE12_WORD_GROUPS) {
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
        if (q.missingLetter.includes('-')) {
          expect(q.template.split(' ').filter((t) => t === '_')).toHaveLength(2);
        }
      }
    }
  });

  it('supports Stage 12 grapheme segmentation and same-spelling comparisons', () => {
    expect(splitWordToPhonemes('eight')).toEqual(['eigh', 't']);
    expect(splitWordToPhonemes('more')).toEqual(['m', 'ore']);
    expect(splitWordToPhonemes('door')).toEqual(['d', 'oor']);
    expect(splitWordToPhonemes('four')).toEqual(['f', 'our']);
    expect(splitWordToPhonemes('deer')).toEqual(['d', 'eer']);
    expect(STAGE12_SAME_SPELLING_COMPARISONS).toHaveLength(9);
    expect(STAGE12_PICTURE_BANK).toHaveLength(11);
    expect(buildStage12PictureSessionQuestions()).toHaveLength(5);
    expect(STAGE12_REVISION_QUESTIONS).toHaveLength(11);
    expect(STAGE12_MASTERY_QUESTIONS).toHaveLength(12);
  });

  it('enforces sequential unlocking and backward-compatible migration', () => {
    const emptyS11 = defaultStage11Progress();
    const s12 = migrateStage12Progress(undefined);
    expect(isStage12LevelUnlocked(1, s12, emptyS11, false)).toBe(false);

    const donePractice = {
      completed: true,
      score: 5,
      correctCount: 5,
      firstAttemptCount: 5,
      retries: 0,
      timeSpentMs: 1000,
      questions: {},
    };

    const doneS11: Stage11Progress = {
      ...emptyS11,
      level1Completed: true,
      level2Completed: true,
      level3Completed: true,
      wordLearning: {
        groups: Object.fromEntries(
          [1, 2, 3, 4, 5, 6, 7].map((gid) => [
            gid,
            {
              completed: true,
              completedEntryIds: ['x'],
              practice: { listenAndTap: donePractice, missingLetter: donePractice },
            },
          ])
        ),
      },
      level18Completed: true,
      pictureRecognition: donePractice,
      level20Completed: true,
      masteryCompleted: true,
    };

    expect(isStage12LevelUnlocked(1, s12, doneS11, false)).toBe(true);
    expect(isStage12LevelUnlocked(2, s12, doneS11, false)).toBe(false);

    const lvl1Done = { ...defaultStage12Progress(), level1Completed: true };
    expect(isStage12LevelCompleted(1, lvl1Done)).toBe(true);
    expect(isStage12LevelUnlocked(2 as Stage12RoadmapLevelNumber, lvl1Done, doneS11, false)).toBe(true);
  });
});
