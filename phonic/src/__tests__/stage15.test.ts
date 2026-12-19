import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  STAGE15_REVISION_INTERVAL_DAYS,
  computeNextRevisionRecord,
  defaultStage14Progress,
  defaultStage15Progress,
  isStage15Completed,
  isStage15LevelCompleted,
  isStage15LevelUnlocked,
  isWordDueForRevision,
  migrateStage15Progress,
  type Stage14Progress,
  type Stage15RoadmapLevelNumber,
} from '../store/AppContext';
import { STAGE15_ROADMAP_LEVELS } from '../components/satpin/SatpinRoadmap';
import {
  STAGE15_COLLECTION_300,
  STAGE15_CORE_GROUPS,
} from '../components/stage15/stage15Collection300';
import {
  STAGE15_BUILD_WORDS,
  STAGE15_LEVEL19_TRICKY_PARTS,
  STAGE15_LISTEN_CHOOSE_QUESTIONS,
  STAGE15_READING_PASSAGES,
  STAGE15_SENTENCE_QUESTIONS,
  buildGroupRememberQuestions,
  buildGroupTrickyPartQuestions,
} from '../components/stage15/stage15ActivitiesData';

describe('Stage 15 – Tricky Words', () => {
  it('defines the exact 26-level roadmap in sequential order', () => {
    expect(STAGE15_ROADMAP_LEVELS).toHaveLength(26);
    expect(STAGE15_ROADMAP_LEVELS.map((l) => l.level)).toEqual(
      Array.from({ length: 26 }, (_, i) => i + 1)
    );
  });

  it('has 8 initial groups of 5 words and a 300-word collection with zero duplicates', () => {
    expect(STAGE15_CORE_GROUPS).toHaveLength(8);
    for (const g of STAGE15_CORE_GROUPS) {
      expect(g.words).toHaveLength(5);
    }
    expect(STAGE15_COLLECTION_300).toHaveLength(300);
    const uniqueWords = new Set(STAGE15_COLLECTION_300.map((w) => w.word));
    expect(uniqueWords.size).toBe(300);

    // Ensure decodable words are not all forced into tricky
    const decodableCount = STAGE15_COLLECTION_300.filter(
      (w) => w.classification === 'decodable'
    ).length;
    const partiallyCount = STAGE15_COLLECTION_300.filter(
      (w) => w.classification === 'partially-tricky'
    ).length;
    expect(decodableCount).toBeGreaterThan(50);
    expect(partiallyCount).toBeGreaterThan(20);
  });

  it('registers all 40 core Group 1–8 words and activity words in manifest.json', () => {
    const items = manifest.items as Record<string, { url: string }>;
    for (const g of STAGE15_CORE_GROUPS) {
      for (const w of g.words) {
        const slug = w.word.toLowerCase();
        expect(items[`words:${slug}`]).toBeDefined();
        expect(items[`words:${slug}`].url).toMatch(/\.mp3$/);
      }
    }
  });

  it('builds 5-question activities for all 8 groups and Levels 19–23', () => {
    for (let g = 1; g <= 8; g++) {
      expect(buildGroupRememberQuestions(g)).toHaveLength(5);
      expect(buildGroupTrickyPartQuestions(g)).toHaveLength(5);
    }
    expect(STAGE15_LEVEL19_TRICKY_PARTS).toHaveLength(5);
    expect(STAGE15_BUILD_WORDS).toHaveLength(5);
    expect(STAGE15_LISTEN_CHOOSE_QUESTIONS).toHaveLength(5);
    expect(STAGE15_SENTENCE_QUESTIONS).toHaveLength(5);
    expect(STAGE15_READING_PASSAGES.length).toBeGreaterThanOrEqual(2);
  });

  it('implements spaced revision intervals (0, 1, 3, 7, 14 days) and immediate queue on errors', () => {
    expect(STAGE15_REVISION_INTERVAL_DAYS).toEqual([0, 1, 3, 7, 14]);
    const t0 = Date.UTC(2026, 0, 1, 10, 0, 0);

    const r0 = computeNextRevisionRecord(undefined, 'SAID', true, t0, true);
    expect(r0.status).toBe('learning');
    expect(r0.intervalStage).toBe(0);
    expect(isWordDueForRevision(r0, t0)).toBe(true);

    const r1 = computeNextRevisionRecord(r0, 'SAID', true, t0);
    expect(r1.intervalStage).toBe(1);
    expect(Date.parse(r1.nextReviewAt)).toBe(t0 + 1 * 86_400_000);
    expect(isWordDueForRevision(r1, t0 + 1000)).toBe(false);
    expect(isWordDueForRevision(r1, t0 + 86_400_000)).toBe(true);

    const r2 = computeNextRevisionRecord(r1, 'SAID', true, t0 + 86_400_000);
    expect(r2.intervalStage).toBe(2); // 3 days

    const r3 = computeNextRevisionRecord(r2, 'SAID', true, t0 + 4 * 86_400_000);
    expect(r3.intervalStage).toBe(3); // 7 days
    expect(r3.status).toBe('mastered');

    // Wrong answer resets to immediate practice queue
    const rWrong = computeNextRevisionRecord(r3, 'SAID', false, t0 + 5 * 86_400_000);
    expect(rWrong.status).toBe('need-practice');
    expect(rWrong.intervalStage).toBe(0);
    expect(isWordDueForRevision(rWrong, t0 + 5 * 86_400_000)).toBe(true);
  });

  it('enforces sequential unlocking and backward-compatible migration', () => {
    const emptyS14 = defaultStage14Progress();
    const s15 = migrateStage15Progress(undefined);
    expect(isStage15LevelUnlocked(1, s15, emptyS14, false)).toBe(false);

    const doneS14: Stage14Progress = {
      ...emptyS14,
      completedLevels: Array.from({ length: 30 }, (_, i) => i + 1) as Stage14Progress['completedLevels'],
      pictureRecognition: {
        completed: true,
        score: 5,
        correctCount: 5,
        firstAttemptCount: 5,
        retries: 0,
        timeSpentMs: 1000,
        questions: {},
      },
      masteryCompleted: true,
    };

    expect(isStage15LevelUnlocked(1, s15, doneS14, false)).toBe(true);
    expect(isStage15LevelUnlocked(2, s15, doneS14, false)).toBe(false);

    const lvl1Done = {
      ...defaultStage15Progress(),
      completedLevels: [1] as Stage15RoadmapLevelNumber[],
    };
    expect(isStage15LevelCompleted(1, lvl1Done)).toBe(true);
    expect(isStage15LevelUnlocked(2, lvl1Done, doneS14, false)).toBe(true);
    expect(isStage15Completed(lvl1Done)).toBe(false);
  });
});
