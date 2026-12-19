import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
} from 'firebase/firestore';
import { db } from './config';
import type { StudentProgressRecord } from '../types/auth';

export async function recordStudentProgress(
  input: Omit<StudentProgressRecord, 'id' | 'completedAt'>
): Promise<void> {
  if (!db) return;
  await addDoc(collection(db, 'studentProgress'), {
    ...input,
    completedAt: serverTimestamp(),
  });
}

export async function listStudentProgress(studentId: string): Promise<StudentProgressRecord[]> {
  if (!db) return [];
  const q = query(
    collection(db, 'studentProgress'),
    where('studentId', '==', studentId),
    orderBy('completedAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<StudentProgressRecord, 'id'>),
  }));
}
