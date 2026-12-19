import { describe, expect, it } from 'vitest';
import {
  ALL_UNITS,
  FINAL_ASSESSMENT,
  STAGES,
  STAGE_ASSESSMENTS,
  TRICKY_WORDS,
  getUnitByNumber,
} from '../curriculum';

describe('Complete EdTechra Phonics Curriculum 2.0', () => {
  it('contains all 6 stages and all 41 units in exact order', () => {
    expect(STAGES).toHaveLength(6);
    expect(ALL_UNITS).toHaveLength(41);
    expect(ALL_UNITS.map((u) => u.unitNumber)).toEqual(
      Array.from({ length: 41 }, (_, i) => i + 1)
    );
  });

  it('ensures every unit has core lesson content without empty fields', () => {
    for (const unit of ALL_UNITS) {
      expect(unit.title.length).toBeGreaterThan(0);
      expect(unit.meetCards.length).toBeGreaterThan(0);
      expect(unit.blendWords.length).toBeGreaterThan(0);
      expect(unit.sentences.length).toBeGreaterThan(0);
      expect(unit.story?.paragraphs.length).toBeGreaterThan(0);
    }
    expect(getUnitByNumber(2).meetCards.map((c) => c.grapheme)).toEqual(['s', 'a', 't', 'p']);
  });

  it('includes all 6 stage assessments, tricky words, and 5-section final assessment', () => {
    for (const id of [1, 2, 3, 4, 5, 6] as const) {
      expect(STAGE_ASSESSMENTS[id].wordReadingCheck.length).toBeGreaterThanOrEqual(5);
      expect(STAGE_ASSESSMENTS[id].sentenceReadingCheck.length).toBeGreaterThanOrEqual(3);
      expect(STAGE_ASSESSMENTS[id].skills.length).toBeGreaterThanOrEqual(3);
    }
    expect(Object.keys(TRICKY_WORDS)).toHaveLength(5);
    expect(FINAL_ASSESSMENT.soundSpellingCode).toHaveLength(20);
    expect(FINAL_ASSESSMENT.realWords).toHaveLength(15);
    expect(FINAL_ASSESSMENT.nonsenseWords).toHaveLength(9);
    expect(FINAL_ASSESSMENT.spellingDictation).toHaveLength(6);
    expect(FINAL_ASSESSMENT.fluencyPassage.questions).toHaveLength(3);
  });
});
