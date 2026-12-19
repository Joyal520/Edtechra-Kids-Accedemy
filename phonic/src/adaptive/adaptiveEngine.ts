import type { UnitProgressRecord } from '../store/AppContext';

export type MasteryLevel = 'novice' | 'developing' | 'proficient' | 'mastered';
export type DifficultyTier = 'supported' | 'standard' | 'challenge';

export interface PhonemeMasteryRecord {
  grapheme: string;
  attempts: number;
  correct: number;
  streak: number;
  avgResponseMs: number;
  lastSeenAt: string;
  confusions: Record<string, number>;
  masteryLevel: MasteryLevel;
}

export interface AdaptiveDirective {
  difficulty: DifficultyTier;
  showVisualCue: boolean;
  slowAudio: boolean;
  guardrailTracing: boolean;
  distractorCount: number;
  buddyHint: string;
}

export interface AdaptiveRecommendation {
  kind: 'review-weak' | 'continue-unit' | 'stage-assessment' | 'challenge-boss';
  title: string;
  description: string;
  targetUnit?: number;
  targetStage?: number;
  focusItems: string[];
}

export function classifyMastery(attempts: number, correct: number, streak: number): MasteryLevel {
  if (attempts === 0) return 'novice';
  const acc = correct / attempts;
  if (attempts >= 3 && acc >= 0.9 && streak >= 2) return 'mastered';
  if (attempts >= 2 && acc >= 0.75) return 'proficient';
  if (acc >= 0.5) return 'developing';
  return 'novice';
}

export function recordItemPerformance(
  records: Record<string, PhonemeMasteryRecord>,
  rawGrapheme: string,
  isCorrect: boolean,
  responseMs: number,
  confusedWith?: string,
  nowIso = new Date().toISOString()
): Record<string, PhonemeMasteryRecord> {
  const grapheme = rawGrapheme.trim().toLowerCase();
  if (!grapheme) return records;

  const prev = records[grapheme] ?? {
    grapheme,
    attempts: 0,
    correct: 0,
    streak: 0,
    avgResponseMs: 0,
    lastSeenAt: nowIso,
    confusions: {},
    masteryLevel: 'novice' as MasteryLevel,
  };

  const attempts = prev.attempts + 1;
  const correct = prev.correct + (isCorrect ? 1 : 0);
  const streak = isCorrect ? prev.streak + 1 : 0;
  const clampedMs = Math.max(300, Math.min(30000, Math.round(responseMs || 2500)));
  const avgResponseMs =
    prev.attempts === 0 ? clampedMs : Math.round(prev.avgResponseMs * 0.65 + clampedMs * 0.35);

  const confusions = { ...prev.confusions };
  if (!isCorrect && confusedWith) {
    const cKey = confusedWith.trim().toLowerCase();
    if (cKey && cKey !== grapheme) {
      confusions[cKey] = (confusions[cKey] ?? 0) + 1;
    }
  }

  return {
    ...records,
    [grapheme]: {
      grapheme,
      attempts,
      correct,
      streak,
      avgResponseMs,
      lastSeenAt: nowIso,
      confusions,
      masteryLevel: classifyMastery(attempts, correct, streak),
    },
  };
}

export function computeAdaptiveDirective(
  unitAccuracyHistory: number | undefined,
  consecutiveMisses: number,
  currentStreak: number
): AdaptiveDirective {
  if (consecutiveMisses >= 2 || (unitAccuracyHistory !== undefined && unitAccuracyHistory > 0 && unitAccuracyHistory < 60)) {
    return {
      difficulty: 'supported',
      showVisualCue: true,
      slowAudio: true,
      guardrailTracing: true,
      distractorCount: 2,
      buddyHint: "Let's slow down together! Listen carefully and look at the picture clue.",
    };
  }

  if (currentStreak >= 4 || (unitAccuracyHistory !== undefined && unitAccuracyHistory >= 90)) {
    return {
      difficulty: 'challenge',
      showVisualCue: false,
      slowAudio: false,
      guardrailTracing: false,
      distractorCount: 4,
      buddyHint: 'Super streak! Try this faster challenge with extra choices!',
    };
  }

  return {
    difficulty: 'standard',
    showVisualCue: true,
    slowAudio: false,
    guardrailTracing: true,
    distractorCount: 3,
    buddyHint: 'Listen to the sound carefully and pick your answer!',
  };
}

export function getSpacedRepetitionQueue(
  records: Record<string, PhonemeMasteryRecord>,
  nowMs = Date.now(),
  limit = 6
): PhonemeMasteryRecord[] {
  const list = Object.values(records);
  if (!list.length) return [];

  const scored = list.map((rec) => {
    const acc = rec.attempts > 0 ? rec.correct / rec.attempts : 0;
    const confusionCount = Object.values(rec.confusions).reduce((a, b) => a + b, 0);
    const daysSince = Math.max(
      0,
      (nowMs - new Date(rec.lastSeenAt).getTime()) / (1000 * 60 * 60 * 24)
    );
    const priority = (1 - acc) * 60 + Math.min(30, confusionCount * 8) + Math.min(25, daysSince * 4);
    return { rec, priority };
  });

  scored.sort((a, b) => b.priority - a.priority);
  return scored.slice(0, limit).map((s) => s.rec);
}

export function getDetectedConfusions(
  records: Record<string, PhonemeMasteryRecord>
): { target: string; confusedWith: string; count: number }[] {
  const out: { target: string; confusedWith: string; count: number }[] = [];
  for (const rec of Object.values(records)) {
    for (const [confusedWith, count] of Object.entries(rec.confusions)) {
      if (count > 0) out.push({ target: rec.grapheme, confusedWith, count });
    }
  }
  return out.sort((a, b) => b.count - a.count);
}

export function getRecommendedNextAction(params: {
  currentUnit: number;
  phonemeMastery: Record<string, PhonemeMasteryRecord>;
  unitProgress: Record<number, UnitProgressRecord>;
}): AdaptiveRecommendation {
  const weakItems = getSpacedRepetitionQueue(params.phonemeMastery).filter(
    (r) => r.masteryLevel === 'novice' || r.masteryLevel === 'developing'
  );
  if (weakItems.length >= 2) {
    return {
      kind: 'review-weak',
      title: `Boost Tricky Sounds (${weakItems.slice(0, 3).map((w) => w.grapheme).join(', ')})`,
      description: 'Buddy noticed a few sounds that need extra practice. Play a quick Adaptive Review round!',
      focusItems: weakItems.slice(0, 4).map((w) => w.grapheme),
    };
  }

  const lowAccUnit = Object.entries(params.unitProgress).find(
    ([, u]) => u.mastered && u.bestAccuracy < 75
  );
  if (lowAccUnit) {
    const unitNum = Number(lowAccUnit[0]);
    return {
      kind: 'review-weak',
      title: `Refresh Unit ${unitNum} for 3 Stars`,
      description: `Your best score on Unit ${unitNum} was ${lowAccUnit[1].bestAccuracy}%. Replay to level it up!`,
      targetUnit: unitNum,
      focusItems: [],
    };
  }

  const masteredCount = Object.values(params.unitProgress).filter((u) => u.mastered).length;
  if (masteredCount >= 5 && Object.keys(params.phonemeMastery).length >= 4) {
    return {
      kind: 'challenge-boss',
      title: 'Ready for a Phonics Boss Mix!',
      description: 'You are flying! Test your mastered sounds in a mixed challenge.',
      focusItems: Object.values(params.phonemeMastery)
        .slice(0, 4)
        .map((r) => r.grapheme),
    };
  }

  return {
    kind: 'continue-unit',
    title: `Continue Unit ${params.currentUnit}`,
    description: 'Keep moving along your Adventure Map to unlock new sounds and badges!',
    targetUnit: params.currentUnit,
    focusItems: [],
  };
}
