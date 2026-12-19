import {
  createUserWithEmailAndPassword,
  deleteUser,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { auth, db } from './config';
import type { UserDocument } from '../types/auth';

export interface ParentSignupInput {
  fullName: string;
  email: string;
  password: string;
  country: string;
  phoneNumber?: string;
}

export interface TeacherSignupInput {
  fullName: string;
  email: string;
  password: string;
  country: string;
  phoneNumber?: string;
  institution?: string;
  experience?: string;
  subjects: string[];
  ageGroups: string[];
  intendedUsage: string;
}

function requireFirebase() {
  if (!auth || !db) {
    throw new Error('Firebase is not configured. Check your environment variables.');
  }
  return { auth, db };
}

export async function fetchUserProfile(uid: string): Promise<UserDocument | null> {
  if (!db) return null;
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) return null;
  return { uid, ...(snap.data() as Omit<UserDocument, 'uid'>) };
}

export async function registerParent(input: ParentSignupInput): Promise<UserDocument> {
  const { auth: fbAuth, db: fbDb } = requireFirebase();
  const cred = await createUserWithEmailAndPassword(fbAuth, input.email.trim(), input.password);
  const user = cred.user;

  try {
    await updateProfile(user, { displayName: input.fullName.trim() });
    const userDoc: Omit<UserDocument, 'uid'> = {
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      role: 'parent',
      accountStatus: 'active',
      country: input.country.trim(),
      ...(input.phoneNumber?.trim() ? { phoneNumber: input.phoneNumber.trim() } : {}),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(fbDb, 'users', user.uid), userDoc);
    await sendEmailVerification(user).catch(() => {});
    return { uid: user.uid, ...userDoc };
  } catch (err) {
    // Cleanup auth account so failed Firestore write never leaves orphan state
    await deleteUser(user).catch(() => {});
    throw err;
  }
}

export async function registerTeacher(input: TeacherSignupInput): Promise<UserDocument> {
  const { auth: fbAuth, db: fbDb } = requireFirebase();
  const cred = await createUserWithEmailAndPassword(fbAuth, input.email.trim(), input.password);
  const user = cred.user;

  try {
    await updateProfile(user, { displayName: input.fullName.trim() });
    const batch = writeBatch(fbDb);

    const userDoc: Omit<UserDocument, 'uid'> = {
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      role: 'teacher',
      accountStatus: 'pending_approval',
      country: input.country.trim(),
      ...(input.phoneNumber?.trim() ? { phoneNumber: input.phoneNumber.trim() } : {}),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    batch.set(doc(fbDb, 'users', user.uid), userDoc);
    batch.set(doc(fbDb, 'teachers', user.uid), {
      userId: user.uid,
      institution: input.institution?.trim() || '',
      experience: input.experience?.trim() || '',
      subjects: input.subjects,
      ageGroups: input.ageGroups,
      intendedUsage: input.intendedUsage,
      approvalStatus: 'pending_approval',
      createdAt: serverTimestamp(),
    });
    batch.set(doc(fbDb, 'teacherApplications', user.uid), {
      userId: user.uid,
      applicationStatus: 'pending_approval',
      submittedAt: serverTimestamp(),
    });

    await batch.commit();
    await sendEmailVerification(user).catch(() => {});
    return { uid: user.uid, ...userDoc };
  } catch (err) {
    await deleteUser(user).catch(() => {});
    throw err;
  }
}

export async function loginWithEmail(email: string, password: string): Promise<UserDocument | null> {
  const { auth: fbAuth } = requireFirebase();
  const cred = await signInWithEmailAndPassword(fbAuth, email.trim(), password);
  return fetchUserProfile(cred.user.uid);
}

export async function registerTeacherWithGoogle(
  input: Omit<TeacherSignupInput, 'email' | 'password'>
): Promise<UserDocument> {
  const { auth: fbAuth, db: fbDb } = requireFirebase();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(fbAuth, provider);
  const user = cred.user;

  const existing = await fetchUserProfile(user.uid);
  if (existing) return existing;

  const displayName = input.fullName.trim() || user.displayName || 'EdTechra Teacher';
  await updateProfile(user, { displayName }).catch(() => {});

  const batch = writeBatch(fbDb);
  const userDoc: Omit<UserDocument, 'uid'> = {
    fullName: displayName,
    email: (user.email || '').toLowerCase(),
    role: 'teacher',
    accountStatus: 'pending_approval',
    country: input.country.trim() || 'Unspecified',
    ...(input.phoneNumber?.trim() ? { phoneNumber: input.phoneNumber.trim() } : {}),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  batch.set(doc(fbDb, 'users', user.uid), userDoc);
  batch.set(doc(fbDb, 'teachers', user.uid), {
    userId: user.uid,
    institution: input.institution?.trim() || '',
    experience: input.experience?.trim() || '',
    subjects: input.subjects,
    ageGroups: input.ageGroups,
    intendedUsage: input.intendedUsage,
    approvalStatus: 'pending_approval',
    createdAt: serverTimestamp(),
  });
  batch.set(doc(fbDb, 'teacherApplications', user.uid), {
    userId: user.uid,
    applicationStatus: 'pending_approval',
    submittedAt: serverTimestamp(),
  });

  await batch.commit();
  return { uid: user.uid, ...userDoc };
}

export async function loginWithGoogle(roleForNewUser: 'parent' | 'teacher' = 'parent'): Promise<UserDocument> {
  const { auth: fbAuth, db: fbDb } = requireFirebase();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(fbAuth, provider);
  const user = cred.user;

  const existing = await fetchUserProfile(user.uid);
  if (existing) return existing;

  const userDoc: Omit<UserDocument, 'uid'> = {
    fullName: user.displayName || 'EdTechra Member',
    email: (user.email || '').toLowerCase(),
    role: roleForNewUser,
    accountStatus: roleForNewUser === 'teacher' ? 'pending_approval' : 'active',
    country: 'Unspecified',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(fbDb, 'users', user.uid), userDoc);
  return { uid: user.uid, ...userDoc };
}

export async function sendResetPassword(email: string): Promise<void> {
  const { auth: fbAuth } = requireFirebase();
  await sendPasswordResetEmail(fbAuth, email.trim());
}

export async function resendVerificationEmail(user: User): Promise<void> {
  await sendEmailVerification(user);
}

export async function signOutCurrentUser(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}
