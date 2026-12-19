import { describe, expect, it } from 'vitest';
import { getTaughtGraphemesUpToUnit, getUnitByNumber } from '../curriculum';
import { buildUnitLessonPlan } from '../engines/LessonOrchestrator';

describe('Curriculum Decodability & Distractor Safety', () => {
  it('restricts Stage 2 Unit 2 (s a t p) taught graphemes strictly to s, a, t, p', () => {
    const taughtU2 = getTaughtGraphemesUpToUnit(2);
    expect(taughtU2).toEqual(['s', 'a', 't', 'p']);
    expect(taughtU2).not.toContain('z');
    expect(taughtU2).not.toContain('qu');
    expect(taughtU2).not.toContain('e');
  });

  it('prevents untaught graphemes from leaking into Unit 2 Missing-Slot and Sound Boxes decoys', () => {
    const unit2 = getUnitByNumber(2);
    const plan = buildUnitLessonPlan(unit2, null);
    const allowed = new Set(getTaughtGraphemesUpToUnit(2));

    expect(plan.writeBoxesConfig.allowedDecoys).toBeDefined();
    for (const decoy of plan.writeBoxesConfig.allowedDecoys!) {
      expect(allowed.has(decoy)).toBe(true);
    }

    if (plan.writeDragConfig?.missingSlots) {
      for (const slot of plan.writeDragConfig.missingSlots) {
        for (const choice of slot.choices) {
          expect(allowed.has(choice.toLowerCase())).toBe(true);
        }
      }
    }
  });

  it('includes floss double consonants ff, ll, ss once Unit 6 is reached', () => {
    const taughtU6 = getTaughtGraphemesUpToUnit(6);
    expect(taughtU6).toContain('ff');
    expect(taughtU6).toContain('ll');
    expect(taughtU6).toContain('ss');
  });
});
