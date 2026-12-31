export type ActivityId =
  | 'listen-learn'
  | 'listen-find'
  | 'listen-match'
  | 'flip-memory'
  | 'group-review'
  | 'unit-complete'
  // Legacy IDs kept for backwards compatibility with older saved progress
  | 'listen-remember'
  | 'odd-one-out'
  | 'listen-choose'
  | 'missing-picture'
  | 'listen-pop';

export type CoreStageId = 'listen-learn' | 'listen-find' | 'listen-match' | 'flip-memory';

export type StageMasteryStatus = 'pending' | 'mastered' | 'needs_review';

export interface WordMasteryRecord {
  listenFind: StageMasteryStatus;
  listenMatch: StageMasteryStatus;
  flipMemory: StageMasteryStatus;
}

export interface GroupProgressRecord {
  completedStages: CoreStageId[];
  introducedItemIds?: string[];
  learnStepIndex?: number;
  stars: number;
  completed: boolean;
}

export interface ActivityMeta {
  id: ActivityId;
  order: number;
  title: string;
  shortLabel: string;
  color: string;
}

export const CORE_GROUP_STAGES: ActivityMeta[] = [
  { id: 'listen-learn', order: 1, title: 'Listen and Learn', shortLabel: 'Learn', color: '#FFD978' },
  { id: 'listen-find', order: 2, title: 'Listen and Find', shortLabel: 'Find', color: '#B9DDF0' },
  { id: 'listen-match', order: 3, title: 'Listen and Match', shortLabel: 'Match', color: '#B9DED1' },
  { id: 'flip-memory', order: 4, title: 'Flip Card Memory', shortLabel: 'Memory', color: '#D9CBEF' },
];

export const LEVEL1_ACTIVITIES: ActivityMeta[] = [
  ...CORE_GROUP_STAGES,
  { id: 'group-review', order: 5, title: 'Group Review', shortLabel: 'Review', color: '#F28B55' },
  { id: 'unit-complete', order: 6, title: 'Unit Challenge', shortLabel: 'Finish', color: '#A9C9A5' },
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
  wordMastery: Record<string, WordMasteryRecord>;
  groupProgress: Record<number, GroupProgressRecord>;
  completedReviews: number[]; // group index after which cumulative review was completed
  completed: boolean;
  updatedAt: string;
}

export interface Level1ProgressState {
  version: 2;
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
    wordMastery: {},
    groupProgress: {},
    completedReviews: [],
    completed: false,
    updatedAt: new Date().toISOString(),
  };
}

function normalizeUnit(unitId: string, raw?: Partial<UnitProgress>): UnitProgress {
  const base = createEmptyUnitProgress(unitId);
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    learnedItemIds: Array.isArray(raw.learnedItemIds) ? raw.learnedItemIds : [],
    completedActivityIds: Array.isArray(raw.completedActivityIds) ? raw.completedActivityIds : [],
    itemStruggleCounts: raw.itemStruggleCounts ?? {},
    wordMastery: raw.wordMastery ?? {},
    groupProgress: raw.groupProgress ?? {},
    completedReviews: Array.isArray(raw.completedReviews) ? raw.completedReviews : [],
  };
}

function emptyWordMastery(): WordMasteryRecord {
  return { listenFind: 'pending', listenMatch: 'pending', flipMemory: 'pending' };
}

export function loadLevel1Progress(): Level1ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 2, units: {} };
    const parsed = JSON.parse(raw) as Partial<Level1ProgressState>;
    const units: Record<string, UnitProgress> = {};
    if (parsed?.units) {
      for (const [k, v] of Object.entries(parsed.units)) {
        units[k] = normalizeUnit(k, v);
      }
    }
    return { version: 2, units };
  } catch {
    return { version: 2, units: {} };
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

export function getWordMastery(unitId: string, itemId: string): WordMasteryRecord {
  const u = getUnitProgress(unitId);
  return u.wordMastery[itemId] ?? emptyWordMastery();
}

export function isWordMastered(unitId: string, itemId: string): boolean {
  const m = getWordMastery(unitId, itemId);
  return m.listenFind === 'mastered' && m.listenMatch === 'mastered' && m.flipMemory === 'mastered';
}

export function getMasteredItemIds(unitId: string, itemIds: string[]): string[] {
  const u = getUnitProgress(unitId);
  return itemIds.filter((id) => {
    const m = u.wordMastery[id];
    return Boolean(m && m.listenFind === 'mastered' && m.listenMatch === 'mastered' && m.flipMemory === 'mastered');
  });
}

export function getWeakItemIds(unitId: string, candidateIds: string[]): string[] {
  const u = getUnitProgress(unitId);
  return candidateIds
    .filter((id) => {
      const m = u.wordMastery[id];
      const struggles = u.itemStruggleCounts[id] ?? 0;
      return (
        struggles > 0 ||
        m?.listenFind === 'needs_review' ||
        m?.listenMatch === 'needs_review' ||
        m?.flipMemory === 'needs_review'
      );
    })
    .sort((a, b) => (u.itemStruggleCounts[b] ?? 0) - (u.itemStruggleCounts[a] ?? 0));
}

export function isGroupLearnCompleted(unitId: string, groupIndex: number): boolean {
  const unit = getUnitProgress(unitId);
  const gp = unit.groupProgress[groupIndex];
  return Boolean(gp?.completedStages?.includes('listen-learn'));
}

export function isGroupStageUnlocked(
  unitId: string,
  groupIndex: number,
  stageId: CoreStageId
): boolean {
  if (stageId === 'listen-learn') return true;
  const unit = getUnitProgress(unitId);
  const done = unit.groupProgress[groupIndex]?.completedStages ?? [];
  if (!done.includes('listen-learn')) return false;
  const idx = CORE_GROUP_STAGES.findIndex((s) => s.id === stageId);
  if (idx <= 0) return true;
  const prevId = CORE_GROUP_STAGES[idx - 1].id as CoreStageId;
  return done.includes(prevId);
}

export function getNextStageForGroup(unitId: string, groupIndex: number): CoreStageId {
  const unit = getUnitProgress(unitId);
  const done = unit.groupProgress[groupIndex]?.completedStages ?? [];
  if (!done.includes('listen-learn')) return 'listen-learn';
  const next = CORE_GROUP_STAGES.find((s) => !done.includes(s.id as CoreStageId));
  return (next?.id as CoreStageId) ?? 'listen-learn';
}

export function recordGroupWordIntroduced(
  unitId: string,
  groupIndex: number,
  itemId: string,
  nextStepIndex: number
): UnitProgress {
  const state = loadLevel1Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  const gp = unit.groupProgress[groupIndex] ?? {
    completedStages: [],
    introducedItemIds: [],
    learnStepIndex: 0,
    stars: 0,
    completed: false,
  };
  const prevIntro = Array.isArray(gp.introducedItemIds) ? gp.introducedItemIds : [];
  gp.introducedItemIds = prevIntro.includes(itemId) ? prevIntro : [...prevIntro, itemId];
  gp.learnStepIndex = Math.max(gp.learnStepIndex ?? 0, nextStepIndex);
  unit.groupProgress[groupIndex] = gp;
  if (!unit.learnedItemIds.includes(itemId)) {
    unit.learnedItemIds = [...unit.learnedItemIds, itemId];
  }
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function markItemsLearned(unitId: string, itemIds: string[]): UnitProgress {
  const state = loadLevel1Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  unit.learnedItemIds = [...new Set([...unit.learnedItemIds, ...itemIds])];
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function recordWordStageResult(
  unitId: string,
  itemId: string,
  stage: 'listenFind' | 'listenMatch' | 'flipMemory',
  cleanOnFirstTry: boolean
): UnitProgress {
  const state = loadLevel1Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  const rec = unit.wordMastery[itemId] ?? emptyWordMastery();
  rec[stage] = cleanOnFirstTry ? 'mastered' : 'needs_review';
  unit.wordMastery[itemId] = rec;
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function recordAttempt(unitId: string, itemId: string, isCorrect: boolean, isRetry = false): UnitProgress {
  const state = loadLevel1Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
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

export function markGroupStageCompleted(
  unitId: string,
  groupIndex: number,
  stage: CoreStageId,
  itemIdsInGroup: string[]
): UnitProgress {
  const state = loadLevel1Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  const gp = unit.groupProgress[groupIndex] ?? { completedStages: [], stars: 0, completed: false };
  if (!gp.completedStages.includes(stage)) {
    gp.completedStages = [...gp.completedStages, stage];
  }
  if (stage === 'listen-learn') {
    gp.introducedItemIds = [...new Set([...(gp.introducedItemIds ?? []), ...itemIdsInGroup])];
    gp.learnStepIndex = 0;
  }
  if (gp.completedStages.length >= CORE_GROUP_STAGES.length) {
    gp.completed = true;
    // Aggregate performance across all 3 interactive stages per word (not all-or-nothing)
    let points = 0;
    const maxPoints = Math.max(1, itemIdsInGroup.length * 3);
    for (const id of itemIdsInGroup) {
      const m = unit.wordMastery[id];
      if (!m) continue;
      if (m.listenFind === 'mastered') points += 1;
      else if (m.listenFind === 'needs_review') points += 0.6;
      if (m.listenMatch === 'mastered') points += 1;
      else if (m.listenMatch === 'needs_review') points += 0.6;
      // Memory card discovery naturally involves flipping unknown cards, so completing a pair counts fairly
      if (m.flipMemory === 'mastered' || m.flipMemory === 'needs_review') points += 1;
    }
    const pct = Math.round((points / maxPoints) * 100);
    gp.stars = Math.max(gp.stars, pct >= 90 ? 3 : pct >= 70 ? 2 : 1);
  }
  unit.groupProgress[groupIndex] = gp;
  if (!unit.completedActivityIds.includes(stage)) {
    unit.completedActivityIds.push(stage);
  }
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function markReviewCompleted(unitId: string, afterGroupIndex: number): UnitProgress {
  const state = loadLevel1Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  if (!unit.completedReviews.includes(afterGroupIndex)) {
    unit.completedReviews = [...unit.completedReviews, afterGroupIndex];
  }
  if (!unit.completedActivityIds.includes('group-review')) {
    unit.completedActivityIds.push('group-review');
  }
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function markActivityCompleted(unitId: string, activityId: ActivityId): UnitProgress {
  const state = loadLevel1Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  if (!unit.completedActivityIds.includes(activityId)) {
    unit.completedActivityIds.push(activityId);
  }
  if (activityId === 'unit-complete') {
    unit.completed = true;
  }
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function setUnitSessionIndex(unitId: string, sessionIndex: number): UnitProgress {
  const state = loadLevel1Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  unit.currentSessionIndex = Math.max(0, sessionIndex);
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
  return unit;
}

export function addTimeSpent(unitId: string, seconds: number) {
  if (seconds <= 0) return;
  const state = loadLevel1Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  unit.timeSpentSeconds += Math.round(seconds);
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel1Progress(state);
}

/**
 * Adaptive choice count helper (always returns 3 for our 3-column desktop grid).
 */
export function getAdaptiveChoiceCount(_unitId: string, _targetItemId: string, _roundIndex: number): number {
  return 3;
}

export function resetAllLevel1Progress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
