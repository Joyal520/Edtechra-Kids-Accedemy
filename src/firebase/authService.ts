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
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { auth, db } from './config';
import { DEFAULT_AVATAR_URL } from '../data/avatarCatalog';
import { classifyAgeGroup, type StudentDocument, type UserDocument } from '../types/auth';

export interface ParentSignupInput {
  fullName: string;
  email: string;
  password: string;
  country: string;
  phoneNumber?: string;
}

export interface ParentGoogleSignupInput {
  childName: string;
  childAge: number;
}

export interface StudentGoogleSignupInput {
  studentName: string;
  studentAge: number;
}

export function formatAuthError(err: unknown): string {
  const code = (err as { code?: string } | null)?.code || '';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return 'Google sign-in was cancelled. Your details are still here — tap Continue with Google whenever you are ready.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Your browser blocked the Google sign-in popup. Please allow popups for this site and try again.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Network connection error. Please check your internet and try again.';
  }
  if (code === 'permission-denied') {
    return 'Could not save your profile right now. Please try signing in again.';
  }
  return err instanceof Error ? err.message : 'Authentication failed. Please try again.';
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
    const userDoc: UserDocument = {
      uid: user.uid,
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
    return userDoc;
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

    const userDoc: UserDocument = {
      uid: user.uid,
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
      fullName: input.fullName.trim(),
      email: input.email.trim().toLowerCase(),
      applicationStatus: 'pending_approval',
      createdAt: serverTimestamp(),
    });

    await batch.commit();
    await sendEmailVerification(user).catch(() => {});
    return userDoc;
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
  const userDoc: UserDocument = {
    uid: user.uid,
    fullName: displayName,
    email: (user.email || '').toLowerCase(),
    role: 'teacher',
    accountStatus: 'pending_approval',
    country: input.country.trim() || 'Unspecified',
    onboardingCompleted: true,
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
    fullName: displayName,
    email: (user.email || '').toLowerCase(),
    applicationStatus: 'pending_approval',
    createdAt: serverTimestamp(),
  });

  await batch.commit();
  return userDoc;
}

export async function registerParentWithGoogle(
  input: ParentGoogleSignupInput
): Promise<{ userDoc: UserDocument; studentDoc?: StudentDocument; isExisting: boolean }> {
  const { auth: fbAuth, db: fbDb } = requireFirebase();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(fbAuth, provider);
  const user = cred.user;

  const existing = await fetchUserProfile(user.uid);
  if (existing) {
    return { userDoc: existing, isExisting: true };
  }

  const cleanChildName = input.childName.trim();
  const age = Math.min(14, Math.max(3, Math.round(Number(input.childAge))));
  const ageGroup = classifyAgeGroup(age);
  const parentName = user.displayName?.trim() || `${cleanChildName}'s Parent`;
  const studentId = `${user.uid}_child1`;
  const safeSlug = cleanChildName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 24) || 'learner';
  const loginIdentifier = `${safeSlug}_${user.uid.slice(0, 6)}`.slice(0, 80);

  const userDoc: UserDocument = {
    uid: user.uid,
    fullName: parentName,
    email: (user.email || '').toLowerCase(),
    role: 'parent',
    accountStatus: 'active',
    country: 'Unspecified',
    childName: cleanChildName,
    childAge: age,
    onboardingCompleted: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const studentDoc: StudentDocument = {
    id: studentId,
    parentIds: [user.uid],
    fullName: cleanChildName,
    preferredName: cleanChildName,
    age,
    ageGroup,
    avatar: DEFAULT_AVATAR_URL,
    loginIdentifier,
    status: 'active',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const batch = writeBatch(fbDb);
  batch.set(doc(fbDb, 'users', user.uid), userDoc);
  batch.set(doc(fbDb, 'students', studentId), studentDoc);
  await batch.commit();

  return { userDoc, studentDoc, isExisting: false };
}

export async function registerStudentWithGoogle(
  input: StudentGoogleSignupInput
): Promise<{ userDoc: UserDocument; studentDoc?: StudentDocument; isExisting: boolean }> {
  const { auth: fbAuth, db: fbDb } = requireFirebase();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(fbAuth, provider);
  const user = cred.user;

  const existing = await fetchUserProfile(user.uid);
  if (existing) {
    return { userDoc: existing, isExisting: true };
  }

  const cleanStudentName = input.studentName.trim();
  const age = Math.min(14, Math.max(3, Math.round(Number(input.studentAge))));
  const ageGroup = classifyAgeGroup(age);
  await updateProfile(user, { displayName: cleanStudentName }).catch(() => {});

  const studentId = `${user.uid}_self`;
  const safeSlug = cleanStudentName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 24) || 'student';
  const loginIdentifier = `${safeSlug}_${user.uid.slice(0, 6)}`.slice(0, 80);

  const userDoc: UserDocument = {
    uid: user.uid,
    fullName: cleanStudentName,
    email: (user.email || '').toLowerCase(),
    role: 'student',
    accountStatus: 'active',
    country: 'Unspecified',
    studentAge: age,
    onboardingCompleted: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const studentDoc: StudentDocument = {
    id: studentId,
    parentIds: [user.uid],
    fullName: cleanStudentName,
    preferredName: cleanStudentName,
    age,
    ageGroup,
    avatar: DEFAULT_AVATAR_URL,
    loginIdentifier,
    status: 'active',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const batch = writeBatch(fbDb);
  batch.set(doc(fbDb, 'users', user.uid), userDoc);
  batch.set(doc(fbDb, 'students', studentId), studentDoc);
  await batch.commit();

  return { userDoc, studentDoc, isExisting: false };
}

export async function loginWithGoogle(roleForNewUser: 'parent' | 'teacher' = 'parent'): Promise<UserDocument> {
  const { auth: fbAuth, db: fbDb } = requireFirebase();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(fbAuth, provider);
  const user = cred.user;

  const existing = await fetchUserProfile(user.uid);
  if (existing) return existing;

  const userDoc: UserDocument = {
    uid: user.uid,
    fullName: user.displayName || 'EdTechra Member',
    email: (user.email || '').toLowerCase(),
    role: roleForNewUser,
    accountStatus: roleForNewUser === 'teacher' ? 'pending_approval' : 'active',
    country: 'Unspecified',
    onboardingCompleted: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(fbDb, 'users', user.uid), userDoc);
  return userDoc;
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

export async function updateUserProfileFields(
  uid: string,
  updates: { fullName?: string; avatar?: string }
): Promise<void> {
  const { auth: fbAuth, db: fbDb } = requireFirebase();
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (typeof updates.fullName === 'string' && updates.fullName.trim()) {
    payload.fullName = updates.fullName.trim().slice(0, 120);
  }
  if (typeof updates.avatar === 'string') {
    payload.avatar = updates.avatar;
  }
  await updateDoc(doc(fbDb, 'users', uid), payload);
  if (fbAuth.currentUser && typeof updates.fullName === 'string' && updates.fullName.trim()) {
    await updateProfile(fbAuth.currentUser, { displayName: updates.fullName.trim() }).catch(() => {});
  }
}

export async function updateStudentProfileFields(
  studentId: string,
  updates: { fullName?: string; preferredName?: string; avatar?: string }
): Promise<void> {
  const { db: fbDb } = requireFirebase();
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  if (typeof updates.fullName === 'string' && updates.fullName.trim()) {
    payload.fullName = updates.fullName.trim().slice(0, 100);
  }
  if (typeof updates.preferredName === 'string') {
    payload.preferredName = updates.preferredName.trim().slice(0, 60);
  }
  if (typeof updates.avatar === 'string') {
    payload.avatar = updates.avatar;
  }
  await updateDoc(doc(fbDb, 'students', studentId), payload);
}

export async function createProfileForExistingUser(
  user: User,
  role: 'parent' | 'student' | 'teacher'
): Promise<UserDocument> {
  const { db: fbDb } = requireFirebase();
  const existing = await fetchUserProfile(user.uid);
  if (existing) return existing;

  const displayName = user.displayName?.trim() || (user.email?.split('@')[0] ?? 'EdTechra Member');
  const email = (user.email || '').toLowerCase();
  const userDoc: UserDocument = {
    uid: user.uid,
    fullName: displayName,
    email,
    role,
    accountStatus: role === 'teacher' ? 'pending_approval' : 'active',
    country: 'Unspecified',
    onboardingCompleted: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (role === 'teacher') {
    const batch = writeBatch(fbDb);
    batch.set(doc(fbDb, 'users', user.uid), userDoc);
    batch.set(doc(fbDb, 'teachers', user.uid), {
      userId: user.uid,
      institution: '',
      experience: '',
      subjects: ['English'],
      ageGroups: ['5–6'],
      intendedUsage: 'School Classroom',
      approvalStatus: 'pending_approval',
      createdAt: serverTimestamp(),
    });
    batch.set(doc(fbDb, 'teacherApplications', user.uid), {
      userId: user.uid,
      fullName: displayName,
      email,
      applicationStatus: 'pending_approval',
      createdAt: serverTimestamp(),
    });
    await batch.commit();
  } else {
    await setDoc(doc(fbDb, 'users', user.uid), userDoc);
  }

  return userDoc;
}
