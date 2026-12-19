export type Level2ActivityId =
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

export const LEVEL2_ACTIVITIES: Level2ActivityMeta[] = [
  { id: 'explore-discover', order: 1, title: 'Explore and Discover', shortLabel: 'Explore', color: '#FFD978', description: 'Learn words, meanings & examples' },
  { id: 'listen-identify', order: 2, title: 'Listen and Identify', shortLabel: 'Identify', color: '#B9DDF0', description: 'Listen to clues & pick the picture' },
  { id: 'match-words-pictures', order: 3, title: 'Match Words & Pictures', shortLabel: 'Words', color: '#B9DED1', description: 'Drag each word to its image' },
  { id: 'match-words-meanings', order: 4, title: 'Match Words & Meanings', shortLabel: 'Meanings', color: '#D9CBEF', description: 'Choose the right meaning' },
  { id: 'find-difference', order: 5, title: 'Find the Difference', shortLabel: 'Odd One', color: '#F28B55', description: 'Spot which item does not belong' },
  { id: 'complete-sentence', order: 6, title: 'Complete the Sentence', shortLabel: 'Sentence', color: '#76BDB5', description: 'Fill in the missing word' },
  { id: 'listen-think-answer', order: 7, title: 'Listen, Think & Answer', shortLabel: 'Think', color: '#E98779', description: 'Read or hear a situation & solve it' },
  { id: 'vocabulary-challenge', order: 8, title: 'Vocabulary Challenge', shortLabel: 'Challenge', color: '#A9C9A5', description: '10-question mixed quiz' },
];

export interface NotebookEntry {
  itemId: string;
  unitId: string;
  introducedAt: string;
  correctCount: number;
  incorrectCount: number;
  mastered: boolean;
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
  version: 1;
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
    completed: false,
    updatedAt: new Date().toISOString(),
  };
}

export function loadLevel2Progress(): Level2ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 1, units: {}, notebook: {} };
    const parsed = JSON.parse(raw) as Level2ProgressState;
    return {
      version: 1,
      units: parsed.units ?? {},
      notebook: parsed.notebook ?? {},
    };
  } catch {
    return { version: 1, units: {}, notebook: {} };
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

export function markLevel2ItemsIntroduced(unitId: string, itemIds: string[]) {
  const state = loadLevel2Progress();
  const unit = state.units[unitId] ?? emptyUnit(unitId);
  unit.introducedItemIds = [...new Set([...unit.introducedItemIds, ...itemIds])];
  const now = new Date().toISOString();
  for (const id of itemIds) {
    const key = `${unitId}:${id}`;
    if (!state.notebook[key]) {
      state.notebook[key] = {
        itemId: id,
        unitId,
        introducedAt: now,
        correctCount: 0,
        incorrectCount: 0,
        mastered: false,
      };
    }
  }
  unit.updatedAt = now;
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function recordLevel2Attempt(unitId: string, itemId: string, isCorrect: boolean) {
  const state = loadLevel2Progress();
  const unit = state.units[unitId] ?? emptyUnit(unitId);
  const now = new Date().toISOString();
  const key = `${unitId}:${itemId}`;
  const entry = state.notebook[key] ?? {
    itemId,
    unitId,
    introducedAt: now,
    correctCount: 0,
    incorrectCount: 0,
    mastered: false,
  };

  if (isCorrect) {
    unit.correctAnswers += 1;
    entry.correctCount += 1;
    if (entry.correctCount >= 2 && entry.correctCount >= entry.incorrectCount) {
      entry.mastered = true;
      if (!unit.masteredItemIds.includes(itemId)) {
        unit.masteredItemIds.push(itemId);
      }
    }
  } else {
    unit.incorrectAttempts += 1;
    entry.incorrectCount += 1;
    if (entry.incorrectCount > entry.correctCount) {
      entry.mastered = false;
      unit.masteredItemIds = unit.masteredItemIds.filter((x) => x !== itemId);
    }
  }

  state.notebook[key] = entry;
  unit.updatedAt = now;
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function markLevel2ActivityCompleted(
  unitId: string,
  activityId: Level2ActivityId,
  challengeScorePct?: number
) {
  const state = loadLevel2Progress();
  const unit = state.units[unitId] ?? emptyUnit(unitId);
  if (!unit.completedActivityIds.includes(activityId)) {
    unit.completedActivityIds.push(activityId);
  }
  if (typeof challengeScorePct === 'number') {
    unit.bestChallengeScore = Math.max(unit.bestChallengeScore, challengeScorePct);
    const stars = challengeScorePct >= 90 ? 3 : challengeScorePct >= 70 ? 2 : 1;
    unit.starsEarned = Math.max(unit.starsEarned, stars);
  } else if (unit.starsEarned < 1) {
    unit.starsEarned = 1;
  }
  unit.completed = unit.completedActivityIds.length >= LEVEL2_ACTIVITIES.length;
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function setLevel2SessionIndex(unitId: string, sessionIndex: number) {
  const state = loadLevel2Progress();
  const unit = state.units[unitId] ?? emptyUnit(unitId);
  unit.currentSessionIndex = Math.max(0, sessionIndex);
  unit.updatedAt = new Date().toISOString();
  state.units[unitId] = unit;
  saveLevel2Progress(state);
}

export function addLevel2TimeSpent(unitId: string, seconds: number) {
  if (seconds <= 0) return;
  const state = loadLevel2Progress();
  const unit = state.units[unitId] ?? emptyUnit(unitId);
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
      title: 'Meaning Maker',
      description: 'Master 10 vocabulary words',
      unlocked: totalMastered >= 10,
    },
    {
      id: 'star-collector',
      title: 'Star Collector',
      description: 'Earn 5 learning stars',
      unlocked: totalStars >= 5,
    },
    {
      id: 'unit-champion',
      title: 'Unit Champion',
      description: 'Complete an entire 8-activity unit',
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
