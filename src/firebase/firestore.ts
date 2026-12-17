import { doc, getDoc } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './config';
import { DEFAULT_HOME_CONTENT } from '../data/fallbackHomeContent';
import type { HomeContentData } from '../types/homepage';

export type HomeContentSource = 'firestore' | 'fallback';

export interface HomeContentResult {
  data: HomeContentData;
  source: HomeContentSource;
}

const HOME_CONTENT_COLLECTION = 'home_content';
const HOME_CONTENT_DOC_ID = 'main';
const FIRESTORE_TIMEOUT_MS = 3500;

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error('Firestore request timed out'));
    }, timeoutMs);

    promise
      .then((value) => {
        window.clearTimeout(timer);
        resolve(value);
      })
      .catch((err) => {
        window.clearTimeout(timer);
        reject(err);
      });
  });
}

/**
 * Fetches published homepage content from Cloud Firestore (`home_content/main`).
 * Falls back gracefully to local storybook defaults if Firestore is unavailable,
 * unseeded, or still being provisioned.
 */
export async function fetchHomeContent(): Promise<HomeContentResult> {
  if (!isFirebaseConfigured || !db) {
    return { data: DEFAULT_HOME_CONTENT, source: 'fallback' };
  }

  try {
    const docRef = doc(db, HOME_CONTENT_COLLECTION, HOME_CONTENT_DOC_ID);
    const snapshot = await withTimeout(getDoc(docRef), FIRESTORE_TIMEOUT_MS);

    if (!snapshot.exists()) {
      return { data: DEFAULT_HOME_CONTENT, source: 'fallback' };
    }

    const remote = snapshot.data() as Partial<HomeContentData>;
    if (remote.published === false) {
      return { data: DEFAULT_HOME_CONTENT, source: 'fallback' };
    }

    const merged: HomeContentData = {
      ...DEFAULT_HOME_CONTENT,
      ...remote,
      hero: {
        ...DEFAULT_HOME_CONTENT.hero,
        ...(remote.hero ?? {}),
      },
      banner: {
        ...DEFAULT_HOME_CONTENT.banner,
        ...(remote.banner ?? {}),
      },
      visibility: {
        ...DEFAULT_HOME_CONTENT.visibility,
        ...(remote.visibility ?? {}),
      },
      categories:
        Array.isArray(remote.categories) && remote.categories.length > 0
          ? remote.categories
              .filter((c) => c.visible !== false)
              .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          : DEFAULT_HOME_CONTENT.categories,
    };

    return { data: merged, source: 'firestore' };
  } catch (error) {
    console.info(
      '[EdTechra] Using local fallback homepage content (Firestore unavailable or not yet enabled):',
      error instanceof Error ? error.message : error
    );
    return { data: DEFAULT_HOME_CONTENT, source: 'fallback' };
  }
}
