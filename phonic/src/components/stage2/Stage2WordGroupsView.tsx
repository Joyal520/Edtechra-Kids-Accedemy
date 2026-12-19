import React from 'react';
import { ArrowRight, BookOpen, Check, Eye, Headphones, Image, Keyboard, Lock, Play, Type } from 'lucide-react';
import {
  isStage2WordGroupUnlocked,
  isStage2WordLearningUnlocked,
  type Stage2AlphabetProgress,
  type Stage2PracticeActivityId,
  type Stage2WordGroupId,
} from '../../store/AppContext';
import { STAGE2_WORD_GROUPS } from './stage2WordGroups';

interface Stage2WordGroupsViewProps {
  progress?: Stage2AlphabetProgress;
  unlockAll?: boolean;
  onSelectGroupLesson: (groupId: Stage2WordGroupId) => void;
  onSelectGroupActivity: (groupId: Stage2WordGroupId, activityId: Stage2PracticeActivityId) => void;
  onGoToLetters: () => void;
}

const CORE_PRACTICE_ITEMS: {
  id: Stage2PracticeActivityId;
  label: string;
  countLabel: string;
  totalItems: number;
  icon: React.ReactNode;
}[] = [
  { id: 'listenAndTap', label: '1. Listen and Tap', countLabel: '5 Qs', totalItems: 5, icon: <Headphones className="w-4 h-4" /> },
  { id: 'missingLetter', label: '2. Missing Letter', countLabel: '5 Qs', totalItems: 5, icon: <Type className="w-4 h-4" /> },
  { id: 'listenAndSpell', label: '3. Listen and Spell', countLabel: '5 Qs', totalItems: 5, icon: <Keyboard className="w-4 h-4" /> },
];

const GROUP1_EXTRA_ITEMS: {
  id: Stage2PracticeActivityId;
  label: string;
  countLabel: string;
  totalItems: number;
  icon: React.ReactNode;
}[] = [
  { id: 'lookListenLearn', label: '4. Look, Listen & Learn', countLabel: '10 Pics', totalItems: 10, icon: <Eye className="w-4 h-4" /> },
  { id: 'pictureRecognition', label: '5. Picture Recognition', countLabel: '10 Qs', totalItems: 10, icon: <Image className="w-4 h-4" /> },
];

export const Stage2WordGroupsView: React.FC<Stage2WordGroupsViewProps> = ({
  progress,
  unlockAll = false,
  onSelectGroupLesson,
  onSelectGroupActivity,
  onGoToLetters,
}) => {
  const sectionUnlocked = isStage2WordLearningUnlocked(progress, unlockAll);
  const completedGroups = progress?.wordLearning?.completedGroups ?? [];
  const groupsProgress = progress?.wordLearning?.groups ?? {};

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-extrabold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Stage 2 · Word Learning &amp; Practice</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            WORD LEARNING
          </h2>
          <p className="text-sm font-medium text-slate-500">
            Learn each group’s words, then complete its 3 practice activities right below.
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-slate-50 border border-slate-200/80 text-sm font-extrabold text-slate-700 tabular-nums">
          {completedGroups.length} / {STAGE2_WORD_GROUPS.length} Groups Completed
        </div>
      </div>

      {/* Locked Gate Notice when Single Letters are not yet finished */}
      {!sectionUnlocked && (
        <div className="rounded-3xl bg-amber-50/80 border border-amber-200 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900">
                Complete Single-Letter Lessons First
              </h3>
              <p className="text-sm text-slate-600">
                Finish C → K → E → H → R → M → D to unlock Word Learning Group 1.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onGoToLetters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-extrabold text-sm transition"
          >
            <span>Go to Single Letters</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 4 Progressive Group Cards with their 3 Practice Activities listed directly inside */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {STAGE2_WORD_GROUPS.map((group) => {
          const unlocked = isStage2WordGroupUnlocked(group.id, progress, unlockAll);
          const groupProg = groupsProgress[group.id];
          const doneCount = groupProg?.completedEntryIds?.length ?? 0;
          const totalWords = group.words.length;
          const lessonDone = Boolean(groupProg?.lessonCompleted) || doneCount >= totalWords;
          const practiceItems =
            group.id === 1
              ? [...CORE_PRACTICE_ITEMS, ...GROUP1_EXTRA_ITEMS]
              : CORE_PRACTICE_ITEMS;
          const practice = groupProg?.practice ?? {};
          const practiceDoneCount = practiceItems.filter(
            (item) => Boolean(practice[item.id]?.completed)
          ).length;
          const practiceScore = practiceItems.reduce(
            (sum, item) => sum + (practice[item.id]?.score ?? 0),
            0
          );
          const maxGroupScore = group.id === 1 ? 600 : 300;
          const isCompleted = Boolean(groupProg?.completed) || completedGroups.includes(group.id);
          const pct = Math.min(
            100,
            Math.round(
              ((doneCount + practiceDoneCount * 3) / (totalWords + practiceItems.length * 3)) * 100
            )
          );

          return (
            <div
              key={group.id}
              className={`rounded-3xl border-2 p-5 sm:p-6 transition flex flex-col justify-between gap-4 ${
                isCompleted
                  ? 'bg-emerald-50/40 border-emerald-300 shadow-sm'
                  : unlocked
                    ? 'bg-white border-slate-200 shadow-sm'
                    : 'bg-slate-50 border-slate-200/80 opacity-65'
              }`}
            >
              {/* Group Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    GROUP {group.id}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-500">
                    {totalWords} Words · {practiceItems.length} Practice Activities
                  </div>
                </div>

                {isCompleted ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-extrabold shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Completed</span>
                  </span>
                ) : unlocked ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-extrabold shrink-0">
                    <span>{doneCount > 0 || practiceDoneCount > 0 ? 'In Progress' : 'Unlocked'}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-200 text-slate-600 text-xs font-extrabold shrink-0">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Locked</span>
                  </span>
                )}
              </div>

              {/* Overall Group Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-extrabold text-slate-600 tabular-nums">
                  <span>
                    {doneCount}/{totalWords} Words · {practiceDoneCount}/{practiceItems.length} Activities
                    {practiceScore > 0 ? ` · ${practiceScore}/${maxGroupScore} pts` : ''}
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-200/80 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isCompleted ? 'bg-emerald-500' : 'bg-sky-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              {/* Step 1: Word Learning Lesson */}
              <button
                type="button"
                disabled={!unlocked}
                onClick={() => unlocked && onSelectGroupLesson(group.id)}
                className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 text-left transition ${
                  !unlocked
                    ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                    : lessonDone
                      ? 'border-emerald-200 bg-emerald-50/70 hover:border-emerald-400 text-emerald-900'
                      : 'border-sky-200 bg-sky-50/70 hover:border-sky-400 text-sky-900'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span className="font-extrabold text-sm truncate">
                    Word Learning ({doneCount}/{totalWords} words)
                  </span>
                </div>
                {lessonDone ? (
                  <Check className="w-4 h-4 text-emerald-600 stroke-[3] shrink-0" />
                ) : unlocked ? (
                  <Play className="w-4 h-4 fill-current shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 shrink-0" />
                )}
              </button>

              {/* Step 2: Practice Activities Belonging to This Group */}
              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-1">
                  Group {group.id} Practice Activities
                </div>
                <div className="space-y-1.5">
                  {practiceItems.map((item, idx) => {
                    const actProg = practice[item.id];
                    const actDone = Boolean(actProg?.completed);
                    const prevActDone =
                      idx === 0
                        ? lessonDone
                        : Boolean(practice[practiceItems[idx - 1].id]?.completed);
                    const actUnlocked = unlocked && (unlockAll || prevActDone || actDone);

                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={!actUnlocked}
                        onClick={() => actUnlocked && onSelectGroupActivity(group.id, item.id)}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border text-left transition ${
                          actDone
                            ? 'border-emerald-200 bg-white hover:border-emerald-400 text-slate-800'
                            : actUnlocked
                              ? 'border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/40 text-slate-800'
                              : 'border-slate-200/70 bg-slate-100/80 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className={actDone ? 'text-emerald-600' : actUnlocked ? 'text-sky-600' : 'text-slate-400'}>
                            {item.icon}
                          </span>
                          <span className="font-bold text-xs sm:text-sm truncate">
                            {item.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {actDone ? (
                            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700 tabular-nums">
                              <span>{actProg?.correctCount ?? item.totalItems}/{item.totalItems}</span>
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            </span>
                          ) : actUnlocked ? (
                            <span className="text-xs font-extrabold text-sky-600">{item.countLabel} →</span>
                          ) : (
                            <Lock className="w-3.5 h-3.5 text-slate-400" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
