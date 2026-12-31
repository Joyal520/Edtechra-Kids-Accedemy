export type Level2CoreActivityId =
  | 'listen-learn'
  | 'listen-find'
  | 'word-picture-match'
  | 'memory-match'
  | 'missing-letter';

export type Level2ActivityId =
  | Level2CoreActivityId
  | 'group-review'
  // Legacy IDs preserved for backwards compatibility with older saved progress
  | 'explore-discover'
  | 'listen-identify'
  | 'match-words-pictures'
  | 'match-words-meanings'
  | 'find-difference'
  | 'complete-sentence'
  | 'listen-think-answer'
  | 'vocabulary-challenge';

export interface Level2ActivityMeta {
  id: Level2ActivityId;
  order: number;
  title: string;
  shortLabel: string;
  color: string;
  description: string;
}

export const LEVEL2_CORE_ACTIVITIES: Level2ActivityMeta[] = [
  { id: 'listen-learn', order: 1, title: 'Listen and Learn', shortLabel: 'Listen', color: '#FFD978', description: 'See the picture & listen carefully' },
  { id: 'listen-find', order: 2, title: 'Listen and Find', shortLabel: 'Find', color: '#B9DDF0', description: 'Pick the right picture from 4 options' },
  { id: 'word-picture-match', order: 3, title: 'Word & Picture Match', shortLabel: 'Match', color: '#B9DED1', description: 'Match 5 words to their pictures' },
  { id: 'memory-match', order: 4, title: 'Memory Card Match', shortLabel: 'Memory', color: '#D9CBEF', description: 'Match 4 picture & word pairs' },
  { id: 'missing-letter', order: 5, title: 'Missing Letter Challenge', shortLabel: 'Spell', color: '#F28B55', description: 'Complete the missing letter' },
];

export const LEVEL2_ACTIVITIES: Level2ActivityMeta[] = [
  ...LEVEL2_CORE_ACTIVITIES,
  { id: 'group-review', order: 6, title: 'Cumulative Revision', shortLabel: 'Review', color: '#76BDB5', description: 'Revise words from earlier groups' },
];

export type L2WordStatus =
  | 'new'
  | 'introduced'
  | 'recognised'
  | 'matched'
  | 'remembered'
  | 'spelling_completed'
  | 'needs_revision'
  | 'mastered';

export interface NotebookEntry {
  itemId: string;
  unitId: string;
  introducedAt: string;
  correctCount: number;
  incorrectCount: number;
  retries: number;
  mastered: boolean;
  status: L2WordStatus;
  completedActivities: Level2CoreActivityId[];
  lastPracticedAt: string;
  timeSpentSeconds: number;
}

export interface Level2GroupProgress {
  completedActivities: Level2CoreActivityId[];
  memoryRotation: number;
  correctCount: number;
  totalQuestions: number;
  scorePct: number;
  stars: number;
  completed: boolean;
}

export interface Level2UnitProgress {
  unitId: string;
  introducedItemIds: string[];
  masteredItemIds: string[];
  completedActivityIds: Level2ActivityId[];
  currentSessionIndex: number;
  correctAnswers: number;
  incorrectAttempts: number;
  starsEarned: number;
  bestChallengeScore: number;
  timeSpentSeconds: number;
  groupProgress: Record<number, Level2GroupProgress>;
  completedReviews: number[];
  completed: boolean;
  updatedAt: string;
}

export interface Level2Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface Level2ProgressState {
  version: 2;
  units: Record<string, Level2UnitProgress>;
  notebook: Record<string, NotebookEntry>;
}

const STORAGE_KEY = 'edtechra_vocab_level2_v1';

function emptyUnit(unitId: string): Level2UnitProgress {
  return {
    unitId,
    introducedItemIds: [],
    masteredItemIds: [],
    completedActivityIds: [],
    currentSessionIndex: 0,
    correctAnswers: 0,
    incorrectAttempts: 0,
    starsEarned: 0,
    bestChallengeScore: 0,
    timeSpentSeconds: 0,
    groupProgress: {},
    completedReviews: [],
    completed: false,
    updatedAt: new Date().toISOString(),
  };
}

function emptyGroup(): Level2GroupProgress {
  return {
    completedActivities: [],
    memoryRotation: 0,
    correctCount: 0,
    totalQuestions: 0,
    scorePct: 0,
    stars: 0,
    completed: false,
  };
}

export function calculateL2Stars(pct: number): 1 | 2 | 3 {
  if (pct >= 90) return 3;
  if (pct >= 70) return 2;
  return 1;
}

export function recordLevel2GroupQuestion(
  unitId: string,
  groupIndex: number,
  isCorrect: boolean
) {
  const state = loadLevel2Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  const rawGp = unit.groupProgress[groupIndex];
  const gp: Level2GroupProgress = {
    ...emptyGroup(),
    ...rawGp,
  };
  gp.totalQuestions += 1;
  if (isCorrect) gp.correctCount += 1;
  gp.scorePct = gp.totalQuestions > 0 ? Math.round((gp.correctCount / gp.totalQuestions) * 100) : 100;
  unit.groupProgress[groupIndex] = gp;
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

function normalizeUnit(unitId: string, raw?: Partial<Level2UnitProgress>): Level2UnitProgress {
  const base = emptyUnit(unitId);
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    introducedItemIds: Array.isArray(raw.introducedItemIds) ? raw.introducedItemIds : [],
    masteredItemIds: Array.isArray(raw.masteredItemIds) ? raw.masteredItemIds : [],
    completedActivityIds: Array.isArray(raw.completedActivityIds) ? raw.completedActivityIds : [],
    groupProgress: raw.groupProgress ?? {},
    completedReviews: Array.isArray(raw.completedReviews) ? raw.completedReviews : [],
  };
}

function normalizeNotebookEntry(key: string, raw?: Partial<NotebookEntry>): NotebookEntry {
  const [unitId = '', itemId = ''] = key.split(':');
  const now = new Date().toISOString();
  return {
    itemId: raw?.itemId ?? itemId,
    unitId: raw?.unitId ?? unitId,
    introducedAt: raw?.introducedAt ?? now,
    correctCount: raw?.correctCount ?? 0,
    incorrectCount: raw?.incorrectCount ?? 0,
    retries: raw?.retries ?? 0,
    mastered: Boolean(raw?.mastered),
    status: raw?.status ?? (raw?.mastered ? 'mastered' : 'introduced'),
    completedActivities: Array.isArray(raw?.completedActivities) ? raw.completedActivities : [],
    lastPracticedAt: raw?.lastPracticedAt ?? now,
    timeSpentSeconds: raw?.timeSpentSeconds ?? 0,
  };
}

export function loadLevel2Progress(): Level2ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 2, units: {}, notebook: {} };
    const parsed = JSON.parse(raw) as Partial<Level2ProgressState>;
    const units: Record<string, Level2UnitProgress> = {};
    if (parsed.units) {
      for (const [k, v] of Object.entries(parsed.units)) {
        units[k] = normalizeUnit(k, v);
      }
    }
    const notebook: Record<string, NotebookEntry> = {};
    if (parsed.notebook) {
      for (const [k, v] of Object.entries(parsed.notebook)) {
        notebook[k] = normalizeNotebookEntry(k, v);
      }
    }
    return { version: 2, units, notebook };
  } catch {
    return { version: 2, units: {}, notebook: {} };
  }
}

function saveLevel2Progress(state: Level2ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota issues
  }
}

export function getLevel2UnitProgress(unitId: string): Level2UnitProgress {
  return loadLevel2Progress().units[unitId] ?? emptyUnit(unitId);
}

/**
 * Strict sequential locking: Group G unlocks ONLY when Group G-1 has completed all 5 activities.
 */
export function isL2GroupUnlocked(unitId: string, groupIndex: number): boolean {
  if (groupIndex <= 0) return true;
  const u = getLevel2UnitProgress(unitId);
  return Boolean(u.groupProgress[groupIndex - 1]?.completed);
}

/**
 * Strict sequential locking: Activity index K inside a group unlocks ONLY when K-1 is completed.
 */
export function isL2ActivityUnlocked(
  unitId: string,
  groupIndex: number,
  activityId: Level2CoreActivityId
): boolean {
  if (!isL2GroupUnlocked(unitId, groupIndex)) return false;
  const idx = LEVEL2_CORE_ACTIVITIES.findIndex((a) => a.id === activityId);
  if (idx <= 0) return true;
  const prevId = LEVEL2_CORE_ACTIVITIES[idx - 1].id as Level2CoreActivityId;
  const gp = getLevel2UnitProgress(unitId).groupProgress[groupIndex];
  return Boolean(gp?.completedActivities.includes(prevId));
}

export function markLevel2ItemsIntroduced(unitId: string, itemIds: string[]) {
  const state = loadLevel2Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  unit.introducedItemIds = [...new Set([...unit.introducedItemIds, ...itemIds])];
  const now = new Date().toISOString();
  for (const id of itemIds) {
    const key = `${unitId}:${id}`;
    const entry = state.notebook[key] ?? normalizeNotebookEntry(key);
    entry.lastPracticedAt = now;
    if (!entry.completedActivities.includes('listen-learn')) {
      entry.completedActivities = [...entry.completedActivities, 'listen-learn'];
    }
    if (entry.status === 'new') entry.status = 'introduced';
    state.notebook[key] = entry;
  }
  unit.updatedAt = now;
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function recordLevel2Attempt(
  unitId: string,
  itemId: string,
  isCorrect: boolean,
  activityStage?: Level2CoreActivityId,
  isRetry = false
) {
  const state = loadLevel2Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  const now = new Date().toISOString();
  const key = `${unitId}:${itemId}`;
  const entry = state.notebook[key] ?? normalizeNotebookEntry(key);
  entry.lastPracticedAt = now;

  if (isCorrect) {
    unit.correctAnswers += 1;
    entry.correctCount += 1;
    if (activityStage && !entry.completedActivities.includes(activityStage)) {
      entry.completedActivities = [...entry.completedActivities, activityStage];
    }
    // Derive progressive status
    if (entry.completedActivities.length >= 4 && entry.correctCount >= entry.incorrectCount) {
      entry.status = 'mastered';
      entry.mastered = true;
      if (!unit.masteredItemIds.includes(itemId)) unit.masteredItemIds.push(itemId);
    } else if (activityStage === 'missing-letter') {
      entry.status = 'spelling_completed';
    } else if (activityStage === 'memory-match') {
      entry.status = 'remembered';
    } else if (activityStage === 'word-picture-match') {
      entry.status = 'matched';
    } else if (activityStage === 'listen-find') {
      entry.status = 'recognised';
    }
  } else {
    unit.incorrectAttempts += 1;
    entry.incorrectCount += 1;
    if (isRetry) entry.retries += 1;
    if (entry.incorrectCount > entry.correctCount) {
      entry.status = 'needs_revision';
      entry.mastered = false;
      unit.masteredItemIds = unit.masteredItemIds.filter((x) => x !== itemId);
    }
  }

  state.notebook[key] = entry;
  unit.updatedAt = now;
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function markLevel2GroupActivityCompleted(
  unitId: string,
  groupIndex: number,
  activityId: Level2CoreActivityId,
  totalGroupsInUnit: number
) {
  const state = loadLevel2Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  const gp: Level2GroupProgress = {
    ...emptyGroup(),
    ...unit.groupProgress[groupIndex],
  };
  if (!gp.completedActivities.includes(activityId)) {
    gp.completedActivities = [...gp.completedActivities, activityId];
  }
  if (activityId === 'memory-match') {
    gp.memoryRotation = (gp.memoryRotation + 1) % 5;
  }
  if (gp.completedActivities.length >= LEVEL2_CORE_ACTIVITIES.length) {
    gp.completed = true;
    const pct = gp.totalQuestions > 0 ? Math.round((gp.correctCount / gp.totalQuestions) * 100) : 100;
    gp.scorePct = pct;
    gp.stars = calculateL2Stars(pct);
    unit.starsEarned = Object.values({ ...unit.groupProgress, [groupIndex]: gp }).reduce(
      (s, g) => s + (g.stars || 0),
      0
    );
    // Automatically advance currentSessionIndex to next group when unlocked
    if (groupIndex + 1 < totalGroupsInUnit && unit.currentSessionIndex <= groupIndex) {
      unit.currentSessionIndex = groupIndex + 1;
    }
  }
  unit.groupProgress[groupIndex] = gp;
  if (!unit.completedActivityIds.includes(activityId)) {
    unit.completedActivityIds.push(activityId);
  }
  const doneGroups = Object.values(unit.groupProgress).filter((g) => g.completed).length;
  unit.completed = doneGroups >= totalGroupsInUnit;
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function markLevel2ReviewCompleted(unitId: string, afterGroupIndex: number) {
  const state = loadLevel2Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  if (!unit.completedReviews.includes(afterGroupIndex)) {
    unit.completedReviews = [...unit.completedReviews, afterGroupIndex];
  }
  if (!unit.completedActivityIds.includes('group-review')) {
    unit.completedActivityIds.push('group-review');
  }
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function setLevel2SessionIndex(unitId: string, sessionIndex: number) {
  const state = loadLevel2Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  unit.currentSessionIndex = Math.max(0, sessionIndex);
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function addLevel2TimeSpent(unitId: string, seconds: number) {
  if (seconds <= 0) return;
  const state = loadLevel2Progress();
  const unit = normalizeUnit(unitId, state.units[unitId]);
  unit.timeSpentSeconds += Math.round(seconds);
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function getLevel2Achievements(): Level2Achievement[] {
  const state = loadLevel2Progress();
  const units = Object.values(state.units);
  const completedUnits = units.filter((u) => u.completed).length;
  const totalMastered = new Set(units.flatMap((u) => u.masteredItemIds)).size;
  const totalIntroduced = Object.keys(state.notebook).length;
  const totalStars = units.reduce((s, u) => s + u.starsEarned, 0);

  return [
    {
      id: 'first-explorer',
      title: 'Word Explorer',
      description: 'Introduce your first 5 words',
      unlocked: totalIntroduced >= 5,
    },
    {
      id: 'meaning-maker',
      title: 'Word Master',
      description: 'Master 10 vocabulary words',
      unlocked: totalMastered >= 10,
    },
    {
      id: 'star-collector',
      title: 'Star Collector',
      description: 'Earn 6 learning stars',
      unlocked: totalStars >= 6,
    },
    {
      id: 'unit-champion',
      title: 'Unit Champion',
      description: 'Complete all 6 groups in a unit',
      unlocked: completedUnits >= 1,
    },
  ];
}

export function resetAllLevel2Progress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
