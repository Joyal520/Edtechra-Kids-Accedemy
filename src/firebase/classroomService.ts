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
import type { ClassroomDocument, ClassroomEnrollmentDocument } from '../types/auth';

function generateInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

export async function createClassroom(
  teacherId: string,
  input: { classroomName: string; ageGroup: string; description?: string }
): Promise<ClassroomDocument> {
  if (!db) throw new Error('Firestore is not configured.');
  const payload = {
    teacherId,
    classroomName: input.classroomName.trim(),
    ageGroup: input.ageGroup,
    description: input.description?.trim() || '',
    invitationCode: generateInviteCode(),
    status: 'active' as const,
    createdAt: serverTimestamp(),
  };
  const ref = await addDoc(collection(db, 'classrooms'), payload);
  return { id: ref.id, ...payload };
}

export async function listTeacherClassrooms(teacherId: string): Promise<ClassroomDocument[]> {
  if (!db) return [];
  const q = query(
    collection(db, 'classrooms'),
    where('teacherId', '==', teacherId),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<ClassroomDocument, 'id'>),
  }));
}

export async function archiveClassroom(classroomId: string): Promise<void> {
  if (!db) throw new Error('Firestore is not configured.');
  await updateDoc(doc(db, 'classrooms', classroomId), { status: 'archived' });
}

export async function requestClassroomEnrollment(input: {
  classroomId: string;
  studentId: string;
  studentName?: string;
  classroomName?: string;
  parentApproved: boolean;
}): Promise<ClassroomEnrollmentDocument> {
  if (!db) throw new Error('Firestore is not configured.');
  const payload = {
    classroomId: input.classroomId,
    studentId: input.studentId,
    studentName: input.studentName || '',
    classroomName: input.classroomName || '',
    parentApprovalStatus: input.parentApproved ? ('approved' as const) : ('pending' as const),
    enrollmentStatus: input.parentApproved ? ('active' as const) : ('pending' as const),
    joinedAt: serverTimestamp(),
  };
  const ref = await addDoc(collection(db, 'classroomEnrollments'), payload);
  return { id: ref.id, ...payload };
}

export async function listStudentEnrollments(studentId: string): Promise<ClassroomEnrollmentDocument[]> {
  if (!db) return [];
  const q = query(
    collection(db, 'classroomEnrollments'),
    where('studentId', '==', studentId)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<ClassroomEnrollmentDocument, 'id'>),
  }));
}

export async function listClassroomEnrollments(classroomId: string): Promise<ClassroomEnrollmentDocument[]> {
  if (!db) return [];
  const q = query(
    collection(db, 'classroomEnrollments'),
    where('classroomId', '==', classroomId)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<ClassroomEnrollmentDocument, 'id'>),
  }));
}

export async function updateEnrollmentApproval(
  enrollmentId: string,
  decision: 'approved' | 'rejected'
): Promise<void> {
  if (!db) throw new Error('Firestore is not configured.');
  await updateDoc(doc(db, 'classroomEnrollments', enrollmentId), {
    parentApprovalStatus: decision,
    enrollmentStatus: decision === 'approved' ? 'active' : 'removed',
  });
}
