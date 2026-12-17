export type ActivityId =
  | 'listen-learn'
  | 'listen-find'
  | 'listen-match'
  | 'listen-remember'
  | 'odd-one-out'
  | 'listen-choose'
  | 'missing-picture'
  | 'listen-pop';

export interface ActivityMeta {
  id: ActivityId;
  order: number;
  title: string;
  shortLabel: string;
  color: string;
}

export const LEVEL1_ACTIVITIES: ActivityMeta[] = [
  { id: 'listen-learn', order: 1, title: 'Listen and Learn', shortLabel: 'Learn', color: '#FFD978' },
  { id: 'listen-find', order: 2, title: 'Listen and Find', shortLabel: 'Find', color: '#B9DDF0' },
  { id: 'listen-match', order: 3, title: 'Listen and Match', shortLabel: 'Match', color: '#B9DED1' },
  { id: 'listen-remember', order: 4, title: 'Listen and Remember', shortLabel: 'Remember', color: '#D9CBEF' },
  { id: 'odd-one-out', order: 5, title: 'Find the Odd One', shortLabel: 'Odd One', color: '#F28B55' },
  { id: 'listen-choose', order: 6, title: 'Listen and Choose', shortLabel: 'Choose', color: '#76BDB5' },
  { id: 'missing-picture', order: 7, title: 'Missing Picture', shortLabel: 'Missing', color: '#E98779' },
  { id: 'listen-pop', order: 8, title: 'Listen and Pop', shortLabel: 'Pop', color: '#A9C9A5' },
];

export interface UnitProgress {
  unitId: string;
  learnedItemIds: string[];
  completedActivityIds: ActivityId[];
  currentSessionIndex: number;
  correctAnswers: number;
  incorrectAttempts: number;
  retries: number;
  timeSpentSeconds: number;
  itemStruggleCounts: Record<string, number>;
  completed: boolean;
  updatedAt: string;
}

export interface Level1ProgressState {
  version: 1;
  units: Record<string, UnitProgress>;
}

const STORAGE_KEY = 'edtechra_vocab_level1_v1';

function createEmptyUnitProgress(unitId: string): UnitProgress {
  return {
    unitId,
    learnedItemIds: [],
    completedActivityIds: [],
    currentSessionIndex: 0,
    correctAnswers: 0,
    incorrectAttempts: 0,
    retries: 0,
    timeSpentSeconds: 0,
    itemStruggleCounts: {},
    completed: false,
    updatedAt: new Date().toISOString(),
  };
}

export function loadLevel1Progress(): Level1ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 1, units: {} };
    const parsed = JSON.parse(raw) as Level1ProgressState;
    return parsed?.units ? parsed : { version: 1, units: {} };
  } catch {
    return { version: 1, units: {} };
  }
}

function saveLevel1Progress(state: Level1ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota issues
  }
}

export function getUnitProgress(unitId: string): UnitProgress {
  const state = loadLevel1Progress();
  return state.units[unitId] ?? createEmptyUnitProgress(unitId);
}

export function markItemsLearned(unitId: string, itemIds: string[]): UnitProgress {
  const state = loadLevel1Progress();
  const unit = state.units[unitId] ?? createEmptyUnitProgress(unitId);
  const set = new Set([...unit.learnedItemIds, ...itemIds]);
  unit.learnedItemIds = [...set];
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function recordAttempt(unitId: string, itemId: string, isCorrect: boolean, isRetry = false): UnitProgress {
  const state = loadLevel1Progress();
  const unit = state.units[unitId] ?? createEmptyUnitProgress(unitId);
  if (isCorrect) {
    unit.correctAnswers += 1;
    if ((unit.itemStruggleCounts[itemId] ?? 0) > 0) {
      unit.itemStruggleCounts[itemId] = Math.max(0, unit.itemStruggleCounts[itemId] - 1);
    }
  } else {
    unit.incorrectAttempts += 1;
    if (isRetry) unit.retries += 1;
    unit.itemStruggleCounts[itemId] = (unit.itemStruggleCounts[itemId] ?? 0) + 1;
  }
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function markActivityCompleted(unitId: string, activityId: ActivityId): UnitProgress {
  const state = loadLevel1Progress();
  const unit = state.units[unitId] ?? createEmptyUnitProgress(unitId);
  if (!unit.completedActivityIds.includes(activityId)) {
    unit.completedActivityIds.push(activityId);
  }
  unit.completed = unit.completedActivityIds.length >= LEVEL1_ACTIVITIES.length;
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function setUnitSessionIndex(unitId: string, sessionIndex: number): UnitProgress {
  const state = loadLevel1Progress();
  const unit = state.units[unitId] ?? createEmptyUnitProgress(unitId);
  unit.currentSessionIndex = Math.max(0, sessionIndex);
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function addTimeSpent(unitId: string, seconds: number) {
  if (seconds <= 0) return;
  const state = loadLevel1Progress();
  const unit = state.units[unitId] ?? createEmptyUnitProgress(unitId);
  unit.timeSpentSeconds += Math.round(seconds);
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
}

/**
 * Section 10: Adaptive Difficulty
 * Beginning (round 0-1): 2 choices
 * Developing (round 2-3): 3 choices
 * Confident (round 4): 4 choices
 * If the child repeatedly struggles with the target item, reduces choices to 2.
 */
export function getAdaptiveChoiceCount(unitId: string, targetItemId: string, roundIndex: number): number {
  const unit = getUnitProgress(unitId);
  const struggles = unit.itemStruggleCounts[targetItemId] ?? 0;
  if (struggles >= 2) return 2;
  if (roundIndex <= 1) return 2;
  if (roundIndex <= 3) return 3;
  return 4;
}

export function resetAllLevel1Progress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
