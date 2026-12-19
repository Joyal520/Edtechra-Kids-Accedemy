import { describe, expect, it } from 'vitest';
import { ALL_UNITS } from '../curriculum';
import { buildUnitLessonPlan } from '../engines/LessonOrchestrator';

describe('LessonOrchestrator across all 41 units', () => {
  it('generates valid activity configs for every single one of the 41 units', () => {
    for (const unit of ALL_UNITS) {
      const plan = buildUnitLessonPlan(unit, null);
      expect(plan.writeBoxesConfig.items.length).toBeGreaterThan(0);
      expect(plan.playGameConfig.items.length).toBeGreaterThan(0);
      expect(plan.challengeConfig.items.length).toBeGreaterThan(0);
      for (const q of plan.challengeConfig.items) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }
    }
  });
});
