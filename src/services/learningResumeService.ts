import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

export interface LearningResumeState {
  /** Route inside the React app, e.g. '/english/alphabets', '/english/phonics', '/mathematics' */
  route: string;
  /** Human-readable section title shown on the homepage Start Learning CTA */
  sectionLabel: string;
  /** Optional specific lesson/activity label, e.g. 'Match Big and Small', 'Unit 2' */
  activityLabel?: string;
  /** Optional module-specific identifier (lessonId, storyId, unitId, etc.) */
  itemId?: string;
  /** ISO timestamp of last visit */
  updatedAt: string;
}

const STORAGE_PREFIX = 'edtechra_learning_resume_v1';

function storageKey(scope: string): string {
  return `${STORAGE_PREFIX}:${scope || 'guest'}`;
}

export function getResumeScope(
  firebaseUid?: string | null,
  activeStudentId?: string | null
): string {
  if (activeStudentId) return `student:${activeStudentId}`;
  if (firebaseUid) return `user:${firebaseUid}`;
  return 'guest';
}

export function saveLocalResumeState(
  state: Omit<LearningResumeState, 'updatedAt'>,
  scope = 'guest'
): LearningResumeState {
  const fullState: LearningResumeState = {
    ...state,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(storageKey(scope), JSON.stringify(fullState));
    // Also mirror latest to guest fallback only when guest
    if (scope === 'guest') {
      localStorage.setItem(STORAGE_PREFIX, JSON.stringify(fullState));
    }
  } catch {
    // Ignore quota or private-mode errors
  }
  return fullState;
}

export function loadLocalResumeState(scope = 'guest'): LearningResumeState | null {
  try {
    const raw =
      localStorage.getItem(storageKey(scope)) ??
      (scope === 'guest' ? localStorage.getItem(STORAGE_PREFIX) : null);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LearningResumeState>;
    if (!parsed || typeof parsed.route !== 'string' || typeof parsed.sectionLabel !== 'string') {
      return null;
    }
    return {
      route: parsed.route,
      sectionLabel: parsed.sectionLabel,
      activityLabel: parsed.activityLabel,
      itemId: parsed.itemId,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export async function syncResumeStateToCloud(
  state: LearningResumeState,
  firebaseUid?: string | null,
  activeStudentId?: string | null
): Promise<void> {
  if (!db || !firebaseUid) return;
  const docId = activeStudentId ? `${firebaseUid}_${activeStudentId}` : firebaseUid;
  try {
    await setDoc(doc(db, 'learningResume', docId), state, { merge: true });
  } catch {
    // Gracefully fall back to localStorage when Firestore rules do not permit writes
  }
}

export async function fetchResumeStateFromCloud(
  firebaseUid?: string | null,
  activeStudentId?: string | null
): Promise<LearningResumeState | null> {
  if (!db || !firebaseUid) return null;
  const docId = activeStudentId ? `${firebaseUid}_${activeStudentId}` : firebaseUid;
  try {
    const snap = await getDoc(doc(db, 'learningResume', docId));
    if (!snap.exists()) return null;
    const data = snap.data() as Partial<LearningResumeState>;
    if (!data || typeof data.route !== 'string' || typeof data.sectionLabel !== 'string') {
      return null;
    }
    return {
      route: data.route,
      sectionLabel: data.sectionLabel,
      activityLabel: data.activityLabel,
      itemId: data.itemId,
      updatedAt: data.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function describeRouteForResume(route: string): Omit<LearningResumeState, 'updatedAt'> | null {
  switch (route) {
    case '/english/alphabets':
      return { route, sectionLabel: 'Alphabet Adventure' };
    case '/english/phonics':
      return { route, sectionLabel: 'Phonics Adventure' };
    case '/english/phonics/songs':
      return { route, sectionLabel: 'Phonics Songs' };
    case '/english/phonics/reading':
      return { route, sectionLabel: 'Phonics Reading' };
    case '/english/phonics/games':
      return { route, sectionLabel: 'Phonics Games' };
    case '/english/phonics/rewards':
      return { route, sectionLabel: 'Phonics Rewards' };
    case '/english/phonics/journey':
      return { route, sectionLabel: 'Phonics Journey' };
    case '/english/vocabulary':
      return { route, sectionLabel: 'Vocabulary World' };
    case '/english/grammar':
      return { route, sectionLabel: 'Grammar Explorer' };
    case '/english/stories':
      return { route, sectionLabel: 'Storybook Reading' };
    case '/mathematics':
      return { route, sectionLabel: 'Little Garden Maths' };
    case '/english':
      return { route, sectionLabel: 'English World' };
    default:
      return null;
  }
}
