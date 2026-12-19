import { describe, expect, it } from 'vitest';
import {
  PhonemeMasteryRecord,
  computeAdaptiveDirective,
  getDetectedConfusions,
  getRecommendedNextAction,
  getSpacedRepetitionQueue,
  recordItemPerformance,
} from '../adaptive/adaptiveEngine';

describe('Adaptive Learning & Mastery Engine', () => {
  it('tracks phoneme mastery levels, response time smoothing, and confusion pairs', () => {
    let records: Record<string, PhonemeMasteryRecord> = {};
    records = recordItemPerformance(records, 'b', false, 4000, 'd', '2026-11-20T10:00:00Z');
    expect(records['b'].masteryLevel).toBe('novice');
    expect(records['b'].confusions['d']).toBe(1);

    records = recordItemPerformance(records, 'b', true, 1800, undefined, '2026-11-26T10:00:00Z');
    records = recordItemPerformance(records, 'b', true, 1400, undefined, '2026-11-26T10:01:00Z');
    records = recordItemPerformance(records, 'b', true, 1200, undefined, '2026-11-26T10:02:00Z');
    expect(records['b'].attempts).toBe(4);
    expect(records['b'].correct).toBe(3);
    expect(records['b'].streak).toBe(3);
    expect(records['b'].avgResponseMs).toBeLessThan(4000);

    const confusions = getDetectedConfusions(records);
    expect(confusions[0]).toEqual({ target: 'b', confusedWith: 'd', count: 1 });
  });

  it('activates supported scaffolding on consecutive misses and challenge tier on streak', () => {
    const supported = computeAdaptiveDirective(80, 2, 0);
    expect(supported.difficulty).toBe('supported');
    expect(supported.slowAudio).toBe(true);
    expect(supported.guardrailTracing).toBe(true);

    const challenge = computeAdaptiveDirective(92, 0, 5);
    expect(challenge.difficulty).toBe('challenge');
    expect(challenge.guardrailTracing).toBe(false);
    expect(challenge.distractorCount).toBe(4);
  });

  it('orders spaced-repetition queue by weakness and recommends weak sound review', () => {
    let records: Record<string, PhonemeMasteryRecord> = {};
    records = recordItemPerformance(records, 's', true, 1000);
    records = recordItemPerformance(records, 's', true, 1000);
    records = recordItemPerformance(records, 's', true, 1000);
    records = recordItemPerformance(records, 'th', false, 5000, 'f');
    records = recordItemPerformance(records, 'sh', false, 4500, 's');

    const queue = getSpacedRepetitionQueue(records);
    expect(queue[0].grapheme).not.toBe('s');

    const rec = getRecommendedNextAction({
      currentUnit: 5,
      phonemeMastery: records,
      unitProgress: {},
    });
    expect(rec.kind).toBe('review-weak');
    expect(rec.focusItems).toContain('th');
  });
});
