import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from './config';
import { classifyAgeGroup, type StudentDocument } from '../types/auth';

export interface CreateStudentInput {
  fullName: string;
  preferredName?: string;
  age: number;
  avatar: string;
  preferredLanguage?: string;
  pin?: string;
}

/**
 * Hashes a 4- or 6-digit student PIN with SHA-256 and a random salt so
 * plain-text PINs are NEVER stored in Firestore.
 * Note: For trusted brute-force lockout & cross-device custom token auth,
 * deploy a server-side Cloud Function when upgrading to Firebase Blaze.
 */
export async function hashStudentPin(pin: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${pin}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function generateStudentLoginId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'EK-';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export async function createStudentProfile(
  parentUid: string,
  input: CreateStudentInput
): Promise<StudentDocument> {
  if (!db) throw new Error('Firestore is not configured.');
  if (input.age < 5 || input.age > 10) {
    throw new Error('Student age must be between 5 and 10.');
  }

  const loginIdentifier = generateStudentLoginId();
  const ageGroup = classifyAgeGroup(input.age);
  const pinHash =
    input.pin && /^\d{4,6}$/.test(input.pin)
      ? await hashStudentPin(input.pin, loginIdentifier)
      : undefined;

  const payload = {
    parentIds: [parentUid],
    fullName: input.fullName.trim(),
    preferredName: input.preferredName?.trim() || input.fullName.trim().split(' ')[0],
    age: input.age,
    ageGroup,
    avatar: input.avatar,
    preferredLanguage: input.preferredLanguage || 'English (UK)',
    loginIdentifier,
    ...(pinHash ? { pinHash } : {}),
    status: 'active' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const ref = await addDoc(collection(db, 'students'), payload);
  return { id: ref.id, ...payload };
}

export async function listParentStudents(parentUid: string): Promise<StudentDocument[]> {
  if (!db) return [];
  const q = query(
    collection(db, 'students'),
    where('parentIds', 'array-contains', parentUid),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<StudentDocument, 'id'>),
  }));
}

export async function updateStudentProfile(
  studentId: string,
  patch: Partial<Pick<StudentDocument, 'fullName' | 'preferredName' | 'age' | 'avatar' | 'preferredLanguage' | 'status'>>
): Promise<void> {
  if (!db) throw new Error('Firestore is not configured.');
  const updates: Record<string, unknown> = {
    ...patch,
    updatedAt: serverTimestamp(),
  };
  if (typeof patch.age === 'number') {
    updates.ageGroup = classifyAgeGroup(patch.age);
  }
  await updateDoc(doc(db, 'students', studentId), updates);
}

export async function resetStudentPin(
  studentId: string,
  loginIdentifier: string,
  newPin: string
): Promise<void> {
  if (!db) throw new Error('Firestore is not configured.');
  if (!/^\d{4,6}$/.test(newPin)) {
    throw new Error('PIN must be 4 to 6 digits.');
  }
  const pinHash = await hashStudentPin(newPin, loginIdentifier);
  await updateDoc(doc(db, 'students', studentId), {
    pinHash,
    updatedAt: serverTimestamp(),
  });
}

export async function deactivateStudentProfile(studentId: string): Promise<void> {
  if (!db) throw new Error('Firestore is not configured.');
  await updateDoc(doc(db, 'students', studentId), {
    status: 'inactive',
    updatedAt: serverTimestamp(),
  });
}
