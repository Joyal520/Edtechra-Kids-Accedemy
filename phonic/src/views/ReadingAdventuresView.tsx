import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Check, Sparkles } from 'lucide-react';
import { useApp } from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import {
  READING_LEVELS,
  READING_MATERIALS,
  type ReadingLevelId,
  type ReadingMaterial,
} from '../components/reading/readingAdventuresData';
import { ReadingPassagePlayer } from '../components/reading/ReadingPassagePlayer';

interface ReadingAdventuresViewProps {
  onNavigate: (route: AppRoute) => void;
}

export const ReadingAdventuresView: React.FC<ReadingAdventuresViewProps> = ({ onNavigate }) => {
  const { activeProfile, recordReadingAdventureComplete } = useApp();
  const progress = activeProfile?.readingAdventuresProgress;
  const completedIds = progress?.completedIds ?? [];

  const [activeLevel, setActiveLevel] = useState<ReadingLevelId>(1);
  const [selectedMaterial, setSelectedMaterial] = useState<ReadingMaterial | null>(null);

  const levelMeta = READING_LEVELS.find((l) => l.id === activeLevel)!;
  const levelItems = useMemo(
    () => READING_MATERIALS.filter((m) => m.level === activeLevel),
    [activeLevel]
  );

  if (selectedMaterial) {
    return (
      <ReadingPassagePlayer
        material={selectedMaterial}
        completed={completedIds.includes(selectedMaterial.id)}
        onComplete={(id, score) => recordReadingAdventureComplete(id, score)}
        onBackToLibrary={() => setSelectedMaterial(null)}
      />
    );
  }

  const totalCompleted = READING_MATERIALS.filter((m) => completedIds.includes(m.id)).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </button>
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal-700">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Reading Adventures Library</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#172554]">
              Storybook Reading Programme
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-4 py-2 rounded-full bg-teal-100 text-teal-900 font-display text-sm font-extrabold">
            {totalCompleted} / {READING_MATERIALS.length} Stories Read
          </span>
        </div>
      </div>

      {/* 5 Level Selector Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {READING_LEVELS.map((lvl) => {
          const items = READING_MATERIALS.filter((m) => m.level === lvl.id);
          const done = items.filter((m) => completedIds.includes(m.id)).length;
          const isCurrent = activeLevel === lvl.id;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setActiveLevel(lvl.id)}
              className={`rounded-2xl p-3.5 border-2 text-left transition ${
                isCurrent
                  ? 'border-teal-500 bg-teal-50 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-teal-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xl" aria-hidden="true">
                  {lvl.emoji}
                </span>
                <span className="text-[11px] font-extrabold text-slate-500">
                  {done}/{items.length}
                </span>
              </div>
              <div className="font-display text-sm font-extrabold text-[#172554]">
                Level {lvl.id}
              </div>
              <div className="text-[11px] font-bold text-slate-600 truncate">{lvl.title}</div>
            </button>
          );
        })}
      </div>

      {/* Active Level Banner */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${levelMeta.badgeClass}`}
          >
            <span>{levelMeta.emoji}</span>
            <span>
              Level {levelMeta.id} · {levelMeta.title}
            </span>
          </span>
          <div className="font-display text-lg font-extrabold text-[#172554]">
            {levelMeta.subtitle}
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            {levelMeta.phonicsCoverage}
          </p>
        </div>
      </div>

      {/* 5 Short Passages + 1 Big Story */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {levelItems.map((item) => {
          const isDone = completedIds.includes(item.id);
          const bestScore = progress?.quizScores?.[item.id];
          const isStory = item.kind === 'story';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedMaterial(item)}
              className={`group rounded-3xl bg-gradient-to-br ${item.accentGradient} border-2 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                isStory
                  ? 'sm:col-span-2 lg:col-span-3 border-amber-300'
                  : isDone
                    ? 'border-emerald-300'
                    : 'border-white'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-2xl bg-white/90 border border-white flex items-center justify-center text-3xl shadow-sm shrink-0"
                    aria-hidden="true"
                  >
                    {item.emoji}
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 text-[#172554] text-[11px] font-extrabold uppercase">
                      {isStory && <Sparkles className="w-3 h-3 text-amber-500" />}
                      <span>
                        {isStory ? 'Big Story · 10 Lines' : 'Short Passage · 5 Lines'}
                      </span>
                    </span>
                    <h3 className="font-display text-xl font-extrabold text-[#172554] mt-1">
                      {item.title}
                    </h3>
                    <div className="text-xs font-bold text-slate-600">
                      {item.theme} · {item.questions.length} Questions
                    </div>
                  </div>
                </div>

                {isDone && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-xs font-extrabold shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>{bestScore !== undefined ? `${bestScore}%` : 'Read'}</span>
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
