import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_PROFESSOR_DATA, ProfileData } from '../data/professorData';

interface ProfileContextValue {
  profile: ProfileData;
  updateProfile: (partial: Partial<ProfileData>) => void;
  updateStatValue: (id: string, value: number, suffix?: string) => void;
  resetProfile: () => void;
  editorOpen: boolean;
  setEditorOpen: (open: boolean) => void;
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

const PROFILE_STORAGE_KEY = 'professor_portfolio_profile_v1';

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(() => {
    if (typeof window === 'undefined') return INITIAL_PROFESSOR_DATA;
    try {
      const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ProfileData>;
        return {
          ...INITIAL_PROFESSOR_DATA,
          ...parsed,
          stats: Array.isArray(parsed.stats) ? parsed.stats : INITIAL_PROFESSOR_DATA.stats,
        };
      }
    } catch {
      // Fall back to default placeholders
    }
    return INITIAL_PROFESSOR_DATA;
  });

  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const updateProfile = (partial: Partial<ProfileData>) => {
    setProfile((prev) => ({ ...prev, ...partial }));
  };

  const updateStatValue = (id: string, value: number, suffix?: string) => {
    setProfile((prev) => ({
      ...prev,
      stats: prev.stats.map((stat) =>
        stat.id === id
          ? {
              ...stat,
              value: Number.isFinite(value) && value >= 0 ? value : 0,
              suffix: suffix !== undefined ? suffix : stat.suffix,
            }
          : stat
      ),
    }));
  };

  const resetProfile = () => {
    setProfile(INITIAL_PROFESSOR_DATA);
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        updateProfile,
        updateStatValue,
        resetProfile,
        editorOpen,
        setEditorOpen,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
