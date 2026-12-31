export type UserRole = 'parent' | 'teacher' | 'student' | 'admin';

export type AccountStatus = 'active' | 'pending_approval' | 'suspended';

export type AgeGroupLevel = 'level-1' | 'level-2' | 'level-3';

export interface AgeGroupMeta {
  id: AgeGroupLevel;
  label: string;
  title: string;
  range: string;
}

export const AGE_GROUPS: Record<AgeGroupLevel, AgeGroupMeta> = {
  'level-1': {
    id: 'level-1',
    label: 'Level 1',
    title: 'Little Explorers',
    range: '5–6',
  },
  'level-2': {
    id: 'level-2',
    label: 'Level 2',
    title: 'Young Explorers',
    range: '7–8',
  },
  'level-3': {
    id: 'level-3',
    label: 'Level 3',
    title: 'Smart Explorers',
    range: '9–10',
  },
};

export function classifyAgeGroup(age: number): AgeGroupLevel {
  if (age <= 6) return 'level-1';
  if (age <= 8) return 'level-2';
  return 'level-3';
}

export interface UserDocument {
  uid: string;
  fullName: string;
  email: string;
  role: UserRole;
  accountStatus: AccountStatus;
  country: string;
  phoneNumber?: string;
  avatar?: string;
  childName?: string;
  childAge?: number;
  studentAge?: number;
  onboardingCompleted?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudentDocument {
  id: string;
  parentIds: string[];
  fullName: string;
  preferredName?: string;
  age: number;
  ageGroup: AgeGroupLevel;
  avatar: string;
  preferredLanguage?: string;
  loginIdentifier: string;
  pinHash?: string;
  status: 'active' | 'inactive';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TeacherDocument {
  userId: string;
  institution?: string;
  experience?: string;
  subjects: string[];
  ageGroups: string[];
  intendedUsage: string;
  approvalStatus: 'pending_approval' | 'approved' | 'rejected' | 'suspended';
  createdAt?: unknown;
}

export interface ClassroomDocument {
  id: string;
  teacherId: string;
  classroomName: string;
  ageGroup: string;
  description?: string;
  invitationCode: string;
  status: 'active' | 'archived';
  createdAt?: unknown;
}

export interface ClassroomEnrollmentDocument {
  id: string;
  classroomId: string;
  studentId: string;
  studentName?: string;
  classroomName?: string;
  parentApprovalStatus: 'pending' | 'approved' | 'rejected';
  enrollmentStatus: 'active' | 'pending' | 'removed';
  joinedAt?: unknown;
}

export interface StudentProgressRecord {
  id: string;
  studentId: string;
  category: string;
  activityId: string;
  score: number;
  completionStatus: 'completed' | 'in_progress';
  completedAt?: unknown;
}
