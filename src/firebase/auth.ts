import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { auth } from './config';

/**
 * Subscribe to Firebase Authentication state changes.
 * Prepared for future phases (student/parent sign-in) without activating
 * registration flows in Phase 1.
 */
export function subscribeToAuthState(
  callback: (user: User | null) => void
): () => void {
  if (!auth) {
    callback(null);
    return () => {};
  }

  return onAuthStateChanged(auth, callback);
}

export function getCurrentUser(): User | null {
  return auth?.currentUser ?? null;
}

export async function signOutUser(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}
