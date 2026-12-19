import { describe, expect, it } from 'vitest';
import {
  WORD_CONNECT_AUDIO,
  WORD_CONNECT_LEVELS,
} from '../components/wordConnect/wordConnectConfig';
import { defaultStage8Progress } from '../store/AppContext';

describe('Phonics Word Connector (Standalone Game)', () => {
  it('defines 5 levels with 5 words each (25 total), wheel letters, and non-full clues', () => {
    expect(WORD_CONNECT_LEVELS).toHaveLength(5);
    const allWords = WORD_CONNECT_LEVELS.flatMap((l) => l.words);
    expect(allWords).toHaveLength(25);
    expect(allWords).toEqual([
      'PIN', 'SAT', 'TAP', 'SIT', 'PAN',
      'CAT', 'HEN', 'DOG', 'SUN', 'BED',
      'FISH', 'LAMP', 'HAND', 'FROG', 'FLAG',
      'SHIP', 'CHAT', 'RAIN', 'BOAT', 'COIN',
      'CAKE', 'BIKE', 'HOME', 'CUBE', 'TAPE',
    ]);

    for (const lvl of WORD_CONNECT_LEVELS) {
      expect(lvl.words).toHaveLength(5);
      const letterSet = new Set(lvl.letters);
      for (const word of lvl.words) {
        for (const ch of word) {
          expect(letterSet.has(ch)).toBe(true);
        }
        const clueIdxs = lvl.clues[word];
        expect(clueIdxs).toBeDefined();
        expect(clueIdxs.length).toBeGreaterThanOrEqual(1);
        expect(clueIdxs.length).toBeLessThan(word.length);
        expect(WORD_CONNECT_AUDIO[word]).toBeTruthy();
      }
    }
  });

  it('tracks Word Connector completion state in Stage 8 progress', () => {
    const s8 = defaultStage8Progress();
    expect(s8.wordConnect?.completedLevels ?? []).toEqual([]);

    s8.wordConnect = {
      completedLevels: [1, 2, 3, 4, 5],
      foundWordsByLevel: {
        1: WORD_CONNECT_LEVELS[0].words,
        2: WORD_CONNECT_LEVELS[1].words,
        3: WORD_CONNECT_LEVELS[2].words,
        4: WORD_CONNECT_LEVELS[3].words,
        5: WORD_CONNECT_LEVELS[4].words,
      },
      starsByLevel: { 1: 3, 2: 3, 3: 3, 4: 3, 5: 3 },
      totalScore: 250,
    };
    expect(s8.wordConnect.completedLevels).toHaveLength(5);
    expect(s8.wordConnect.totalScore).toBe(250);
  });
});
