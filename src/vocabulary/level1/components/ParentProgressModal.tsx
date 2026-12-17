import { X, RotateCcw } from 'lucide-react';
import { LEVEL1_UNITS } from '../../../data/level1Vocabulary';
import {
  LEVEL1_ACTIVITIES,
  loadLevel1Progress,
  resetAllLevel1Progress,
} from '../progressStore';
import { useState } from 'react';

interface ParentProgressModalProps {
  open: boolean;
  onClose: () => void;
}

export function ParentProgressModal({ open, onClose }: ParentProgressModalProps) {
  const [, setTick] = useState(0);
  if (!open) return null;

  const state = loadLevel1Progress();
  const unitEntries = LEVEL1_UNITS.map((u) => ({
    unit: u,
    prog: state.units[u.id],
  }));

  const totals = unitEntries.reduce(
    (acc, { prog }) => {
      if (!prog) return acc;
      acc.learned += prog.learnedItemIds.length;
      acc.correct += prog.correctAnswers;
      acc.incorrect += prog.incorrectAttempts;
      acc.retries += prog.retries;
      acc.seconds += prog.timeSpentSeconds;
      if (prog.completed) acc.completedUnits += 1;
      return acc;
    },
    { learned: 0, correct: 0, incorrect: 0, retries: 0, seconds: 0, completedUnits: 0 }
  );

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return mins > 0 ? `${mins}m ${rem}s` : `${rem}s`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2F2F]/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="storybook-shadow max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border-2 border-[#EADBC8] bg-[#FFF9EF] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">
              Parent & Teacher Progress Report
            </h2>
            <p className="mt-1 text-sm font-medium text-[#6E5D57]">
              Level 1 – My First Word World (Ages 5–6)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFF4DB] text-[#3B2F2F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Summary Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-2xl border border-[#EADBC8] bg-white p-3 text-center">
            <div className="font-display text-2xl font-bold text-[#3B2F2F]">
              {totals.completedUnits}/{LEVEL1_UNITS.length}
            </div>
            <div className="text-xs font-bold text-[#6E5D57]">Units Done</div>
          </div>
          <div className="rounded-2xl border border-[#EADBC8] bg-white p-3 text-center">
            <div className="font-display text-2xl font-bold text-[#4F988F]">
              {totals.learned}
            </div>
            <div className="text-xs font-bold text-[#6E5D57]">Words Learned</div>
          </div>
          <div className="rounded-2xl border border-[#EADBC8] bg-white p-3 text-center">
            <div className="font-display text-2xl font-bold text-[#4A8254]">
              {totals.correct}
            </div>
            <div className="text-xs font-bold text-[#6E5D57]">Correct</div>
          </div>
          <div className="rounded-2xl border border-[#EADBC8] bg-white p-3 text-center">
            <div className="font-display text-2xl font-bold text-[#E98779]">
              {totals.incorrect}
            </div>
            <div className="text-xs font-bold text-[#6E5D57]">Retries ({totals.retries})</div>
          </div>
          <div className="rounded-2xl border border-[#EADBC8] bg-white p-3 text-center col-span-2 sm:col-span-1">
            <div className="font-display text-2xl font-bold text-[#3B2F2F]">
              {formatTime(totals.seconds)}
            </div>
            <div className="text-xs font-bold text-[#6E5D57]">Time Spent</div>
          </div>
        </div>

        {/* Per-Unit Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#EADBC8] bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#EADBC8] bg-[#FFF4DB] text-xs font-extrabold text-[#6E5D57] uppercase">
                <th className="px-4 py-3">Unit</th>
                <th className="px-4 py-3">Words</th>
                <th className="px-4 py-3">Activities</th>
                <th className="px-4 py-3">Accuracy</th>
                <th className="px-4 py-3">Time</th>
              </tr>
            </thead>
            <tbody>
              {unitEntries.map(({ unit, prog }) => {
                const attempts = (prog?.correctAnswers ?? 0) + (prog?.incorrectAttempts ?? 0);
                const acc =
                  attempts > 0
                    ? `${Math.round(((prog?.correctAnswers ?? 0) / attempts) * 100)}%`
                    : '—';
                return (
                  <tr key={unit.id} className="border-b border-[#EADBC8]/60 last:border-0">
                    <td className="px-4 py-2.5 font-bold text-[#3B2F2F]">{unit.title}</td>
                    <td className="px-4 py-2.5 text-[#6E5D57]">
                      {prog?.learnedItemIds.length ?? 0} / {unit.items.length}
                    </td>
                    <td className="px-4 py-2.5 text-[#6E5D57]">
                      {prog?.completedActivityIds.length ?? 0} / {LEVEL1_ACTIVITIES.length}
                    </td>
                    <td className="px-4 py-2.5 text-[#6E5D57]">{acc}</td>
                    <td className="px-4 py-2.5 text-[#6E5D57]">
                      {formatTime(prog?.timeSpentSeconds ?? 0)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              resetAllLevel1Progress();
              setTick((t) => t + 1);
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E98779] bg-[#FDF1EF] px-4 py-2 text-xs font-extrabold text-[#B34335]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Local Progress</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full bg-[#F28B55] px-6 py-2.5 font-display text-sm font-semibold text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
