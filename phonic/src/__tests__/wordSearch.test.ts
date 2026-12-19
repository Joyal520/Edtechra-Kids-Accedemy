import { describe, expect, it } from 'vitest';
import {
  WORD_SEARCH_LEVELS,
  generateWordSearchPuzzle,
} from '../components/wordSearch/wordSearchConfig';

describe('Stage 9 Level 6 – Phonics Word Search', () => {
  it('defines 5 progressive levels with valid audio URLs', () => {
    expect(WORD_SEARCH_LEVELS).toHaveLength(5);
    expect(WORD_SEARCH_LEVELS.map((l) => l.gridSize)).toEqual([6, 8, 10, 12, 14]);
    for (const lvl of WORD_SEARCH_LEVELS) {
      expect(lvl.words.length).toBeGreaterThanOrEqual(5);
      for (const w of lvl.words) {
        expect(w.audioUrl).toMatch(/\.mp3$/);
      }
    }
  });

  it('generates valid puzzles with horizontal L->R and vertical T->B placements only', () => {
    for (const lvl of WORD_SEARCH_LEVELS) {
      const puzzle = generateWordSearchPuzzle(lvl);
      expect(puzzle.grid).toHaveLength(lvl.gridSize);
      expect(puzzle.grid.every((row) => row.length === lvl.gridSize)).toBe(true);

      for (const entry of lvl.words) {
        const placement = puzzle.placements[entry.word];
        expect(placement).toBeDefined();
        expect(['H', 'V']).toContain(placement.direction);
        expect(placement.cells).toHaveLength(entry.word.length);

        const spelled = placement.cells.map(({ r, c }) => puzzle.grid[r][c]).join('');
        expect(spelled).toBe(entry.word);

        // Verify strictly forward H or V
        for (let i = 1; i < placement.cells.length; i++) {
          const prev = placement.cells[i - 1];
          const curr = placement.cells[i];
          if (placement.direction === 'H') {
            expect(curr.r).toBe(prev.r);
            expect(curr.c).toBe(prev.c + 1);
          } else {
            expect(curr.r).toBe(prev.r + 1);
            expect(curr.c).toBe(prev.c);
          }
        }
      }
    }
  });
});
