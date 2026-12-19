import React, { useState } from 'react';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { PrimaryButton } from '../components/ui';
import { audioEngine } from '../audio/audioEngine';
import {
  AVATAR_BASES,
  AVATAR_BG_COLORS,
  AvatarConfig,
  AvatarRenderer,
} from '../components/characters/AvatarRenderer';
import { BuddyOwl } from '../components/characters/BuddyOwl';
import { AgeGroup, useApp } from '../store/AppContext';

interface OnboardingViewProps {
  onComplete: () => void;
  onExitToAcademy?: () => void;
}

export const OnboardingView: React.FC<OnboardingViewProps> = ({ onComplete, onExitToAcademy }) => {
  const { profiles, createProfile, selectProfile } = useApp();
  const [creating, setCreating] = useState(profiles.length === 0);
  const [name, setName] = useState('');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('5-7');
  const [avatar, setAvatar] = useState<AvatarConfig>({
    base: 'fox',
    bgColor: AVATAR_BG_COLORS[0],
    hat: 'none',
    glasses: 'none',
    accessory: 'none',
  });

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim() || 'Alex';
    createProfile(cleanName, ageGroup, avatar);
    audioEngine.speakInstruction(`Welcome to EdTechra Phonics, ${cleanName}.`);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center p-4 sm:p-6">
      {onExitToAcademy && (
        <div className="w-full max-w-4xl mb-4 flex justify-start">
          <button
            type="button"
            onClick={onExitToAcademy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA] transition"
          >
            <ArrowLeft className="h-4 w-4 text-[#0F766E]" />
            <span>Back to EdTechra Kids Academy</span>
          </button>
        </div>
      )}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        <div className="md:col-span-5 rounded-2xl border border-[#14213D] bg-[#14213D] p-6 text-white flex flex-col justify-between">
          <div className="space-y-3">
            <span className="inline-block rounded-lg bg-[#0F766E] px-3 py-1 text-xs font-semibold tracking-wide">
              EdTechra Phonics 2.0
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              Calm, structured reading mastery.
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Step-by-step synthetic phonics across 6 structured stages and 41 progressive units.
            </p>
          </div>

          <div className="mt-6 flex items-end justify-between border-t border-white/15 pt-4">
            <div className="text-xs text-slate-300 space-y-1 font-medium">
              <div>• Pure British phoneme audio</div>
              <div>• Guided letter tracing &amp; blending</div>
              <div>• Decodable stories &amp; checks</div>
            </div>
            <BuddyOwl mood="happy" size={76} />
          </div>
        </div>

        <div className="md:col-span-7 rounded-2xl border border-[#E2DDD5] bg-white p-6 shadow-xs">
          {profiles.length > 0 && !creating ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#14213D]">Select Learner</h2>
                  <p className="text-xs text-[#475569] mt-0.5">Choose a profile to continue reading.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCreating(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#14213D] hover:border-[#0F766E]"
                >
                  <UserPlus className="h-4 w-4 text-[#0F766E]" /> Add Learner
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profiles.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      selectProfile(p.id);
                      audioEngine.speakInstruction(`Welcome back, ${p.name}.`);
                      onComplete();
                    }}
                    className="btn-calm flex items-center gap-3 rounded-xl border border-[#CBD5E1] bg-[#FAF8F5] p-3.5 text-left hover:border-[#0F766E] hover:bg-[#F0FDFA]/50 transition"
                  >
                    <AvatarRenderer config={p.avatar} size={52} />
                    <div className="min-w-0 flex-1">
                      <div className="font-display text-base font-bold text-[#14213D] truncate">
                        {p.name}
                      </div>
                      <div className="text-xs font-medium text-[#475569]">
                        Unit {p.currentUnit} • {p.xp} XP
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <form onSubmit={handleStart} className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#14213D]">Create Learner Profile</h2>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Start Stage 1 or adjust progression anytime in Settings.
                  </p>
                </div>
                {profiles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCreating(false)}
                    className="text-xs font-semibold text-[#0F766E] underline"
                  >
                    Back
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Child&apos;s Name
                  </label>
                  <input
                    type="text"
                    maxLength={18}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex, Maya"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAF8F5] px-4 py-2.5 text-base font-semibold text-[#14213D] focus:border-[#0F766E] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                    Age Group
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['3-5', '5-7', '7-10'] as AgeGroup[]).map((ag) => (
                      <button
                        key={ag}
                        type="button"
                        onClick={() => setAgeGroup(ag)}
                        className={`min-h-[42px] rounded-xl border text-xs font-semibold transition ${
                          ageGroup === ag
                            ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                            : 'border-[#CBD5E1] bg-white text-[#475569]'
                        }`}
                      >
                        {ag} yrs
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-4">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <AvatarRenderer config={avatar} size={72} />
                  <div className="flex-1 space-y-2.5 w-full">
                    <div className="flex flex-wrap gap-1.5">
                      {AVATAR_BASES.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setAvatar((a) => ({ ...a, base: b.id }))}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                            avatar.base === b.id
                              ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                              : 'border-[#CBD5E1] bg-white text-[#475569]'
                          }`}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[#475569]">Background:</span>
                      {AVATAR_BG_COLORS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setAvatar((a) => ({ ...a, bgColor: c }))}
                          style={{ backgroundColor: c }}
                          className={`h-6 w-6 rounded-full border-2 ${
                            avatar.bgColor === c ? 'border-[#0F766E] scale-110' : 'border-white'
                          }`}
                          aria-label={`Select backdrop color ${c}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <PrimaryButton type="submit" size="lg" className="w-full">
                Begin Phonics Learning
              </PrimaryButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
