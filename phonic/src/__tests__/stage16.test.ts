import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  defaultStage15Progress,
  defaultStage16Progress,
  isStage16Completed,
  isStage16LevelCompleted,
  isStage16LevelUnlocked,
  migrateStage16Progress,
  type Stage15Progress,
  type Stage16RoadmapLevelNumber,
} from '../store/AppContext';
import { STAGE16_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  STAGE16_ALL_WORDS,
  STAGE16_GROUPS,
  STAGE16_VALIDATION_NOTES,
} from '../components/stage16/stage16Config';
import {
  STAGE16_LEVEL25_MIXED_SILENT,
  STAGE16_LEVEL26_LISTEN_CHOOSE,
  STAGE16_LEVEL27_BUILD_WORDS,
  STAGE16_READING_PASSAGES,
  buildGroupFindSilent,
  buildGroupListenTap,
} from '../components/stage16/stage16ActivitiesData';
import { STAGE16_MASTERY_QUESTIONS } from '../components/stage16/Stage16PracticeAndMasteryLevels';

describe('Stage 16 – Silent Letters', () => {
  it('defines the exact 30-level roadmap in sequential order', () => {
    expect(STAGE16_ROADMAP_LEVELS).toHaveLength(30);
    expect(STAGE16_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 30 }, (_, i) => i + 1)
    );
  });

  it('validates all 11 silent-letter groups and excludes VEHICLE / variant words', () => {
    expect(STAGE16_GROUPS).toHaveLength(11);
    const wordSet = new Set(STAGE16_ALL_WORDS.map((w) => w.word));
    expect(wordSet.has('VEHICLE')).toBe(false);
    expect(wordSet.has('HYMN')).toBe(true);
    expect(STAGE16_VALIDATION_NOTES.length).toBeGreaterThanOrEqual(3);

    for (const entry of STAGE16_ALL_WORDS) {
      expect(entry.word[entry.silentIndex]).toBe(entry.silentLetter);
    }
  });

  it('registers all Stage 16 audio words in manifest.json', () => {
    const items = manifest.items as Record<string, { url: string }>;
    for (const entry of STAGE16_ALL_WORDS) {
      const slug = entry.word.toLowerCase();
      expect(items[`words:${slug}`]).toBeDefined();
      expect(items[`words:${slug}`].url).toMatch(/\.mp3$/);
    }
  });

  it('builds 5-question Listen & Tap and Find the Silent Letter activities for all 11 groups and Levels 25–30', () => {
    for (let g = 1; g <= 11; g++) {
      const lt = buildGroupListenTap(g);
      const fs = buildGroupFindSilent(g);
      expect(lt).toHaveLength(5);
      expect(fs).toHaveLength(5);
      for (const q of lt) {
        expect(q.options).toHaveLength(4);
        expect(q.options).toContain(q.targetWord);
      }
      for (const q of fs) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.options).toContain(q.silentLetter);
      }
    }
    expect(STAGE16_LEVEL25_MIXED_SILENT).toHaveLength(5);
    expect(STAGE16_LEVEL26_LISTEN_CHOOSE).toHaveLength(5);
    expect(STAGE16_LEVEL27_BUILD_WORDS).toHaveLength(5);
    expect(STAGE16_READING_PASSAGES).toHaveLength(2);
    expect(STAGE16_MASTERY_QUESTIONS).toHaveLength(10);
  });

  it('enforces sequential unlocking and backward-compatible migration', () => {
    const emptyS15 = defaultStage15Progress();
    const s16 = migrateStage16Progress(undefined);
    expect(isStage16LevelUnlocked(1, s16, emptyS15, false)).toBe(false);

    const doneS15: Stage15Progress = {
      ...emptyS15,
      completedLevels: Array.from({ length: 26 }, (_, i) => i + 1) as Stage15Progress['completedLevels'],
      masteryCompleted: true,
    };

    expect(isStage16LevelUnlocked(1, s16, doneS15, false)).toBe(true);
    expect(isStage16LevelUnlocked(2, s16, doneS15, false)).toBe(false);

    const lvl1Done = {
      ...defaultStage16Progress(),
      completedLevels: [1] as Stage16RoadmapLevelNumber[],
    };
    expect(isStage16LevelCompleted(1, lvl1Done)).toBe(true);
    expect(isStage16LevelUnlocked(2, lvl1Done, doneS15, false)).toBe(true);
    expect(isStage16Completed(lvl1Done)).toBe(false);
  });
});
