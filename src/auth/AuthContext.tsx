import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../firebase/config';
import {
  fetchUserProfile,
  signOutCurrentUser,
  updateStudentProfileFields,
  updateUserProfileFields,
} from '../firebase/authService';
import { DEFAULT_AVATAR_URL } from '../data/avatarCatalog';
import type { StudentDocument, UserDocument } from '../types/auth';

const LOCAL_PROFILE_KEY = 'edtechra_user_profile_v1';

interface LocalProfileState {
  displayName: string;
  avatar: string;
}

function loadLocalProfile(): LocalProfileState {
  try {
    const raw = localStorage.getItem(LOCAL_PROFILE_KEY);
    if (!raw) return { displayName: '', avatar: DEFAULT_AVATAR_URL };
    const parsed = JSON.parse(raw) as Partial<LocalProfileState>;
    return {
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : '',
      avatar: typeof parsed.avatar === 'string' && parsed.avatar ? parsed.avatar : DEFAULT_AVATAR_URL,
    };
  } catch {
    return { displayName: '', avatar: DEFAULT_AVATAR_URL };
  }
}

function persistLocalProfile(next: LocalProfileState) {
  try {
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserDocument | null;
  activeStudent: StudentDocument | null;
  loading: boolean;
  displayName: string;
  displayAvatar: string;
  setActiveStudent: (student: StudentDocument | null) => void;
  refreshProfile: () => Promise<void>;
  saveMyProfile: (updates: { displayName: string; avatar: string }) => Promise<{ syncedToCloud: boolean }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserDocument | null>(null);
  const [activeStudent, setActiveStudent] = useState<StudentDocument | null>(null);
  const [localProfile, setLocalProfile] = useState<LocalProfileState>(() => loadLocalProfile());
  const [loading, setLoading] = useState(true);

  const loadProfile = async (user: User | null) => {
    if (!user) {
      setProfile(null);
      setActiveStudent(null);
      setLoading(false);
      return;
    }
    try {
      const doc = await fetchUserProfile(user.uid);
      setProfile(doc);
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      loadProfile(user);
    });
    return () => unsub();
  }, []);

  const refreshProfile = async () => {
    await loadProfile(firebaseUser);
  };

  const saveMyProfile = async (updates: { displayName: string; avatar: string }) => {
    const cleanName = updates.displayName.trim();
    const cleanAvatar = updates.avatar;

    // Always persist locally for immediate UI sync & guest mode
    const nextLocal = { displayName: cleanName, avatar: cleanAvatar };
    setLocalProfile(nextLocal);
    persistLocalProfile(nextLocal);

    let syncedToCloud = false;

    if (activeStudent) {
      setActiveStudent({
        ...activeStudent,
        fullName: cleanName || activeStudent.fullName,
        preferredName: cleanName || activeStudent.preferredName,
        avatar: cleanAvatar || DEFAULT_AVATAR_URL,
      });
      if (firebaseUser) {
        await updateStudentProfileFields(activeStudent.id, {
          fullName: cleanName || activeStudent.fullName,
          preferredName: cleanName,
          avatar: cleanAvatar,
        });
        syncedToCloud = true;
      }
      return { syncedToCloud };
    }

    if (firebaseUser && profile) {
      setProfile({
        ...profile,
        fullName: cleanName || profile.fullName,
        avatar: cleanAvatar,
      });
      await updateUserProfileFields(firebaseUser.uid, {
        fullName: cleanName || profile.fullName,
        avatar: cleanAvatar,
      });
      syncedToCloud = true;
    }

    return { syncedToCloud };
  };

  const logout = async () => {
    setActiveStudent(null);
    setProfile(null);
    await signOutCurrentUser();
  };

  const displayName = activeStudent
    ? activeStudent.preferredName || activeStudent.fullName
    : profile?.fullName || localProfile.displayName || 'Young Explorer';

  const displayAvatar = activeStudent
    ? activeStudent.avatar || DEFAULT_AVATAR_URL
    : profile?.avatar || localProfile.avatar || DEFAULT_AVATAR_URL;

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        activeStudent,
        loading,
        displayName,
        displayAvatar,
        setActiveStudent,
        refreshProfile,
        saveMyProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
