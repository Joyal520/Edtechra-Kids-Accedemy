import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE7_FINAL_BLENDS,
  STAGE7_INITIAL_BLENDS,
  STAGE7_LEVEL2_EXAMPLES,
  STAGE7_SUFFIX_EXAMPLES,
} from '../components/stage7/stage7Config';
import {
  STAGE7_ALL_WORDS,
  STAGE7_SPECIAL_WORD_NOTES,
  STAGE7_WORD_GROUPS,
  STAGE7_WORD_PRACTICE,
  getStage7WordGroup,
} from '../components/stage7/stage7WordGroups';
import { STAGE7_WORD_GROUP_LEVELS } from '../components/stage2/wordGroupLevels';
import {
  STAGE7_LEVEL23_PICTURE_QUESTIONS,
  STAGE7_PICTURE_IMAGE_MAP,
  STAGE7_RECOMMENDED_PICTURE_WORDS,
  buildRandomizedStage7PictureOptions,
} from '../components/stage7/stage7PictureData';
import { STAGE7_MASTERY_QUESTIONS } from '../components/stage7/Stage7CumulativeLevels';
import { STAGE7_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  defaultStage6Progress,
  defaultStage7Progress,
  isStage7Completed,
  isStage7LevelCompleted,
  isStage7LevelUnlocked,
  migrateStage7Progress,
  type Stage7Progress,
  type Stage7RoadmapLevelNumber,
  type Stage7WordGroupId,
} from '../store/AppContext';

describe('Stage 7 – Blend Builders Curriculum & Progression', () => {
  it('defines the exact 26-level Stage 7 roadmap in sequential order', () => {
    expect(STAGE7_ROADMAP_LEVELS).toHaveLength(26);
    expect(STAGE7_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 26 }, (_, i) => i + 1)
    );
    expect(STAGE7_ROADMAP_LEVELS[0].title).toBe('Discover Consonant Blends');
    expect(STAGE7_ROADMAP_LEVELS[1].title).toBe("Let's Blend Sounds");
    expect(STAGE7_ROADMAP_LEVELS[22].title).toBe('Picture Recognition');
    expect(STAGE7_ROADMAP_LEVELS[23].title).toBe('Blend Builders Revision');
    expect(STAGE7_ROADMAP_LEVELS[24].title).toBe('Suffix Challenge');
    expect(STAGE7_ROADMAP_LEVELS[25].title).toBe('Stage 7 Mastery');
    expect(STAGE7_WORD_GROUP_LEVELS).toHaveLength(20);
  });

  it('introduces 16 initial blends, 9 final blends, 4 Level 2 blending examples, and 9 suffix examples', () => {
    expect(STAGE7_INITIAL_BLENDS).toHaveLength(16);
    expect(STAGE7_FINAL_BLENDS).toHaveLength(9);
    expect(STAGE7_LEVEL2_EXAMPLES.map((e) => e.word)).toEqual(['stop', 'frog', 'hand', 'plant']);
    expect(STAGE7_SUFFIX_EXAMPLES).toHaveLength(9);
  });

  it('includes all 47 supplied words image-free with separate blend consonant tiles and manifest audio', () => {
    expect(STAGE7_WORD_GROUPS).toHaveLength(10);
    expect(STAGE7_ALL_WORDS).toHaveLength(47);

    // CCVC (17 words)
    expect(getStage7WordGroup(1).words.map((w) => w.display)).toEqual([
      'STOP', 'STEP', 'SPIN', 'SNAP', 'SKIP', 'SWIM',
    ]);
    expect(getStage7WordGroup(2).words.map((w) => w.display)).toEqual([
      'FROG', 'GRIP', 'DRUM', 'CLAP', 'FLAG', 'PLAN',
    ]);
    expect(getStage7WordGroup(3).words.map((w) => w.display)).toEqual([
      'SLIP', 'TRIP', 'CRAB', 'TWIN', 'GLAD',
    ]);

    // CVCC (12 words)
    expect(getStage7WordGroup(4).words.map((w) => w.display)).toEqual([
      'HAND', 'MILK', 'TENT', 'JUMP', 'NEST', 'LAMP',
    ]);
    expect(getStage7WordGroup(5).words.map((w) => w.display)).toEqual([
      'BELT', 'GIFT', 'HELP', 'SAND', 'DESK', 'TUSK',
    ]);

    // CCVCC (9 words)
    expect(getStage7WordGroup(6).words.map((w) => w.display)).toEqual([
      'PLANT', 'STAMP', 'BLEND', 'CRISP', 'TRUST',
    ]);
    expect(getStage7WordGroup(7).words.map((w) => w.display)).toEqual([
      'STAND', 'CLAMP', 'FROST', 'GRUNT',
    ]);

    // Suffixes (9 words)
    expect(getStage7WordGroup(8).words.map((w) => w.display)).toEqual([
      'CATS', 'DOGS', 'KICKS', 'TENTS', 'JUMPS',
    ]);
    expect(getStage7WordGroup(9).words.map((w) => w.display)).toEqual(['BOXES', 'KISSES']);
    expect(getStage7WordGroup(10).words.map((w) => w.display)).toEqual(['JUMPING', 'HELPING']);

    // Consonants in blends retain individual tiles (e.g. STOP -> s,t,o,p; PLANT -> p,l,a,n,t)
    const stop = getStage7WordGroup(1).words.find((w) => w.word === 'stop')!;
    expect(stop.graphemes).toEqual(['s', 't', 'o', 'p']);
    const plant = getStage7WordGroup(6).words.find((w) => w.word === 'plant')!;
    expect(plant.graphemes).toEqual(['p', 'l', 'a', 'n', 't']);

    expect(STAGE7_SPECIAL_WORD_NOTES.plant).toBeTruthy();
    expect(STAGE7_SPECIAL_WORD_NOTES.dogs).toBeTruthy();

    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    for (const group of STAGE7_WORD_GROUPS) {
      for (const w of group.words) {
        expect(w.imageUrl).toBeUndefined();
        const entry = items[`words:${w.word}`];
        expect(entry, `Missing manifest entry for ${w.word}`).toBeTruthy();
        expect(entry.url).toBe(`/audio/phonics/words/${w.word}.mp3`);
      }
    }
  });

  it('provides 5 Listen & Tap + 5 unambiguous Missing Sound/Ending questions per group', () => {
    for (const gid of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as Stage7WordGroupId[]) {
      const practice = STAGE7_WORD_PRACTICE[gid];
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

  it('defines Level 23 Picture Recognition and Level 26 15-question Mastery distribution', () => {
    expect(STAGE7_RECOMMENDED_PICTURE_WORDS).toHaveLength(10);
    for (const w of STAGE7_RECOMMENDED_PICTURE_WORDS) {
      expect(STAGE7_PICTURE_IMAGE_MAP[w]).toBeTruthy();
    }
    expect(STAGE7_LEVEL23_PICTURE_QUESTIONS).toHaveLength(5);
    const optionMap = buildRandomizedStage7PictureOptions(STAGE7_LEVEL23_PICTURE_QUESTIONS);
    for (const q of STAGE7_LEVEL23_PICTURE_QUESTIONS) {
      expect(optionMap[q.id]).toHaveLength(4);
      expect(optionMap[q.id].filter((o) => o.isCorrect)).toHaveLength(1);
    }

    expect(STAGE7_MASTERY_QUESTIONS).toHaveLength(15);
    expect(STAGE7_MASTERY_QUESTIONS.filter((q) => q.skill === 'initial')).toHaveLength(3);
    expect(STAGE7_MASTERY_QUESTIONS.filter((q) => q.skill === 'final')).toHaveLength(3);
    expect(STAGE7_MASTERY_QUESTIONS.filter((q) => q.skill === 'ccvcc')).toHaveLength(3);
    expect(STAGE7_MASTERY_QUESTIONS.filter((q) => q.skill === 'suffix_s')).toHaveLength(2);
    expect(STAGE7_MASTERY_QUESTIONS.filter((q) => q.skill === 'suffix_es')).toHaveLength(2);
    expect(STAGE7_MASTERY_QUESTIONS.filter((q) => q.skill === 'suffix_ing')).toHaveLength(2);
  });

  it('enforces sequential 26-level unlocking and backward-compatible migration', () => {
    const s6Done = defaultStage6Progress();
    for (const g of ['ff', 'll', 'ss', 'zz', 'ck'] as const) {
      s6Done.graphemes![g] = {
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
    for (const gid of [1, 2, 3, 4, 5] as const) {
      s6Done.wordLearning!.groups[gid] = {
        completedEntryIds: [],
        completed: true,
        practice: { listenAndTap: doneAct, missingLetter: doneAct },
      };
    }
    s6Done.level13Completed = true;
    s6Done.level14Completed = true;
    s6Done.pictureRecognition = doneAct;
    s6Done.revisionCompleted = true;
    s6Done.masteryCompleted = true;

    const s7: Stage7Progress = defaultStage7Progress();
    expect(isStage7LevelUnlocked(1, s7, s6Done, false)).toBe(true);
    expect(isStage7LevelUnlocked(2, s7, s6Done, false)).toBe(false);

    s7.level1Completed = true;
    expect(isStage7LevelCompleted(1, s7)).toBe(true);
    expect(isStage7LevelUnlocked(2, s7, s6Done, false)).toBe(true);

    s7.level2Completed = true;
    expect(isStage7LevelCompleted(2, s7)).toBe(true);
    expect(isStage7LevelUnlocked(3, s7, s6Done, false)).toBe(true);

    // Migrating legacy vowel-adventure saves does not auto-complete new Stage 7 levels
    const migrated = migrateStage7Progress({
      completedPatterns: ['oo_short', 'oo_long'],
      exploredWords: ['book'],
    });
    expect(migrated.completedPatterns).toEqual([]);
    expect(isStage7LevelCompleted(1, migrated)).toBe(false);
    expect(isStage7Completed(migrated)).toBe(false);
    expect(
      Array.from({ length: 26 }, (_, i) => (i + 1) as Stage7RoadmapLevelNumber)
    ).toHaveLength(26);
  });
});
