import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../firebase/config';
import { fetchUserProfile, signOutCurrentUser } from '../firebase/authService';
import type { StudentDocument, UserDocument } from '../types/auth';

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserDocument | null;
  activeStudent: StudentDocument | null;
  loading: boolean;
  setActiveStudent: (student: StudentDocument | null) => void;
  refreshProfile: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserDocument | null>(null);
  const [activeStudent, setActiveStudent] = useState<StudentDocument | null>(null);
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

  const logout = async () => {
    setActiveStudent(null);
    setProfile(null);
    await signOutCurrentUser();
  };

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        activeStudent,
        loading,
        setActiveStudent,
        refreshProfile,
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
