import React from 'react';
import { GraduationCap, LogOut, Star } from 'lucide-react';
import { LessonCard, SecondaryButton } from '../components/ui';
import {
  AVATAR_BASES,
  AVATAR_BG_COLORS,
  AvatarConfig,
  AvatarRenderer,
} from '../components/characters/AvatarRenderer';
import { SHOP_ITEMS } from '../gamification/rewards';
import { useApp } from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';

interface ProfileViewProps {
  onNavigate: (r: AppRoute) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onNavigate }) => {
  const { activeProfile, updateAvatar, signOutProfile } = useApp();
  if (!activeProfile) return null;

  const totalStars = Object.values(activeProfile.unitProgress).reduce((s, u) => s + u.stars, 0);
  const masteredUnits = Object.values(activeProfile.unitProgress).filter((u) => u.mastered).length;
  const phonemeRecords = Object.values(activeProfile.phonemeMastery ?? {});
  const wordsMastered = activeProfile.wordsMastered ?? [];

  const updatePart = <K extends keyof AvatarConfig>(key: K, val: AvatarConfig[K]) => {
    updateAvatar({ ...activeProfile.avatar, [key]: val });
  };

  return (
    <div className="space-y-5">
      <LessonCard className="flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <AvatarRenderer config={activeProfile.avatar} size={84} />
          <div>
            <span className="rounded-lg border border-[#E2DDD5] bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-bold text-[#0F766E]">
              Ages {activeProfile.ageGroup}
            </span>
            <h1 className="mt-1.5 font-display text-2xl font-bold text-[#14213D]">
              {activeProfile.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#475569]">
              Unit {activeProfile.currentUnit} • {masteredUnits}/41 Units Mastered
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5">
          <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-4 py-2 text-center">
            <div className="font-display text-lg font-bold text-[#14213D] flex items-center gap-1 justify-center">
              <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" /> {totalStars}
            </div>
            <div className="text-[11px] font-semibold text-[#475569]">
              {totalStars === 1 ? 'Star' : 'Stars'}
            </div>
          </div>
          <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-4 py-2 text-center">
            <div className="font-display text-lg font-bold text-[#0F766E]">{activeProfile.xp}</div>
            <div className="text-[11px] font-semibold text-[#475569]">XP</div>
          </div>
          <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-4 py-2 text-center">
            <div className="font-display text-lg font-bold text-[#14213D]">
              {activeProfile.streakDays}d
            </div>
            <div className="text-[11px] font-semibold text-[#475569]">Streak</div>
          </div>
        </div>
      </LessonCard>

      <LessonCard className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[#14213D]">My Phonics Progress</h2>
          <span className="text-xs font-semibold text-[#0F766E]">
            {wordsMastered.length} Words • {phonemeRecords.length} Sounds Tracked
          </span>
        </div>

        {phonemeRecords.length === 0 ? (
          <p className="text-sm text-[#475569]">
            Complete lessons and practice activities to track your mastered sounds and words here.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {phonemeRecords.slice(0, 18).map((rec) => {
              const badgeColor =
                rec.masteryLevel === 'mastered'
                  ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                  : rec.masteryLevel === 'proficient'
                    ? 'border-[#CBD5E1] bg-[#FAF8F5] text-[#2B5B84]'
                    : 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]';
              return (
                <span
                  key={rec.grapheme}
                  className={`rounded-xl border px-3 py-1.5 font-phonics text-sm font-bold ${badgeColor}`}
                >
                  {rec.grapheme} • {Math.round((rec.correct / Math.max(1, rec.attempts)) * 100)}%
                </span>
              );
            })}
          </div>
        )}
      </LessonCard>

      <LessonCard className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-[#14213D]">Avatar Settings</h2>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'rewards' })}
            className="text-xs font-semibold text-[#0F766E] underline"
          >
            Unlock items in Avatar Extras →
          </button>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
            Companion
          </div>
          <div className="flex flex-wrap gap-2">
            {AVATAR_BASES.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => updatePart('base', b.id)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                  activeProfile.avatar.base === b.id
                    ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                    : 'border-[#CBD5E1] bg-white text-[#475569]'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
            Background
          </div>
          <div className="flex flex-wrap gap-2.5">
            {AVATAR_BG_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => updatePart('bgColor', c)}
                style={{ backgroundColor: c }}
                className={`h-8 w-8 rounded-full border-2 ${
                  activeProfile.avatar.bgColor === c ? 'border-[#0F766E] scale-110' : 'border-white'
                }`}
                aria-label={`Color ${c}`}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
            Owned Accessories
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                updateAvatar({ ...activeProfile.avatar, hat: 'none', glasses: 'none', accessory: 'none' })
              }
              className="rounded-xl border border-[#CBD5E1] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#475569]"
            >
              Clear Extras
            </button>
            {SHOP_ITEMS.filter((it) => activeProfile.ownedShopItems.includes(it.id)).map((it) => {
              const equipped = activeProfile.avatar[it.category] === it.value;
              return (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => updatePart(it.category, it.value as never)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    equipped
                      ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                      : 'border-[#CBD5E1] bg-white text-[#14213D]'
                  }`}
                >
                  {it.emoji} {it.name} {equipped ? '✓' : ''}
                </button>
              );
            })}
          </div>
        </div>
      </LessonCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <SecondaryButton size="lg" onClick={() => onNavigate({ name: 'parent' })}>
          <GraduationCap className="h-4 w-4 text-[#0F766E]" /> Parent / Teacher Dashboard
        </SecondaryButton>

        <SecondaryButton size="lg" onClick={signOutProfile}>
          <LogOut className="h-4 w-4" /> Switch Learner Profile
        </SecondaryButton>
      </div>
    </div>
  );
};
