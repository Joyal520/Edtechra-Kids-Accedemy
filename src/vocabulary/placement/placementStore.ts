/**
 * Placement Assessment storage — kept strictly separate from Level 1 & Level 2
 * learning progress (`edtechra_vocab_level1_v1`, `edtechra_vocab_level2_v1`).
 */

export type PlacementQuestionType = 'listen' | 'word' | 'spelling';

export type PlacementResultTier = 'level1' | 'level2' | 'strong_level2';

export interface PlacementAnswerRecord {
  questionId: string;
  vocabItemId: string;
  unitId: string;
  level: 1 | 2;
  questionType: PlacementQuestionType;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
}

export interface PlacementTypeBreakdown {
  listen: { correct: number; total: number };
  word: { correct: number; total: number };
  spelling: { correct: number; total: number };
}

export interface PlacementAttemptRecord {
  attemptId: string;
  studentId: string;
  assessmentDate: string; // ISO string
  levelAssessed: 1 | 'both';
  level1Score: number;
  level1Total: number;
  level2Score: number | null;
  level2Total: number | null;
  totalScore: number;
  maxScore: number;
  correctCount: number;
  incorrectCount: number;
  byQuestionType: PlacementTypeBreakdown;
  recommendedLevel: 1 | 2;
  resultTier: PlacementResultTier;
  completionStatus: 'completed';
  answers: PlacementAnswerRecord[];
  questionIdsSignature: string;
}

interface PlacementStudentStore {
  introDismissed: boolean;
  attempts: PlacementAttemptRecord[];
  excludedAssets: Array<{ itemId: string; unitId: string; level: 1 | 2; reason: string; at: string }>;
}

const STORAGE_PREFIX = 'edtechra_vocab_placement_v1_';

function storageKey(studentId: string): string {
  return `${STORAGE_PREFIX}${studentId || 'guest'}`;
}

function emptyStore(): PlacementStudentStore {
  return {
    introDismissed: false,
    attempts: [],
    excludedAssets: [],
  };
}

export function loadPlacementStore(studentId: string): PlacementStudentStore {
  try {
    const raw = localStorage.getItem(storageKey(studentId));
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as Partial<PlacementStudentStore>;
    return {
      introDismissed: Boolean(parsed.introDismissed),
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      excludedAssets: Array.isArray(parsed.excludedAssets) ? parsed.excludedAssets : [],
    };
  } catch {
    return emptyStore();
  }
}

function savePlacementStore(studentId: string, store: PlacementStudentStore): void {
  try {
    localStorage.setItem(storageKey(studentId), JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

export function markPlacementIntroDismissed(studentId: string): void {
  const store = loadPlacementStore(studentId);
  store.introDismissed = true;
  savePlacementStore(studentId, store);
}

export function getLatestPlacementAttempt(studentId: string): PlacementAttemptRecord | null {
  const store = loadPlacementStore(studentId);
  if (store.attempts.length === 0) return null;
  return store.attempts[store.attempts.length - 1];
}

export function shouldShowPlacementIntroModal(studentId: string): boolean {
  const store = loadPlacementStore(studentId);
  return !store.introDismissed && store.attempts.length === 0;
}

export function savePlacementAttempt(
  studentId: string,
  attempt: PlacementAttemptRecord
): PlacementAttemptRecord {
  const store = loadPlacementStore(studentId);
  store.introDismissed = true;
  store.attempts = [...store.attempts, attempt];
  savePlacementStore(studentId, store);
  return attempt;
}

export function logExcludedPlacementAsset(
  studentId: string,
  itemId: string,
  unitId: string,
  level: 1 | 2,
  reason: string
): void {
  const store = loadPlacementStore(studentId);
  const exists = store.excludedAssets.some(
    (e) => e.itemId === itemId && e.unitId === unitId && e.level === level && e.reason === reason
  );
  if (!exists) {
    store.excludedAssets.push({
      itemId,
      unitId,
      level,
      reason,
      at: new Date().toISOString(),
    });
    savePlacementStore(studentId, store);
  }
}

export function getPreviousAttemptSignature(studentId: string): string | null {
  const latest = getLatestPlacementAttempt(studentId);
  return latest?.questionIdsSignature ?? null;
}

export function createAttemptId(): string {
  return `plc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
