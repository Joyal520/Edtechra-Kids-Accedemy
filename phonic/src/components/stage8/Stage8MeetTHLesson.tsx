import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Stage2WordLesson } from '../stage2/Stage2WordLesson';
import {
  STAGE8_TH_UNVOICED_WORDS,
  STAGE8_TH_VOICED_WORDS,
} from './stage8WordGroups';

interface Stage8MeetTHLessonProps {
  completedEntryIds: string[];
  onWordCompleted: (entryId: string, word: string, totalWordsInGroup: number) => void;
  onStartPractice: () => void;
  onBackToGroups: () => void;
}

/**
 * Level 7 – Meet TH:
 * Displays two clearly separated TH sound categories while using the same written grapheme TH:
 * 1. TH – Unvoiced (/θ/): THIN, THICK, BATH, MOTH, PATH, WITH
 * 2. TH – Voiced (/ð/): THIS, THAT, THEM, THEN
 */
export const Stage8MeetTHLesson: React.FC<Stage8MeetTHLessonProps> = ({
  completedEntryIds,
  onWordCompleted,
  onStartPractice,
  onBackToGroups,
}) => {
  const [category, setCategory] = useState<'unvoiced' | 'voiced'>('unvoiced');
  const totalThWords = STAGE8_TH_UNVOICED_WORDS.length + STAGE8_TH_VOICED_WORDS.length;

  return (
    <div className="space-y-4">
      <div className="max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-2 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={() => setCategory('unvoiced')}
          className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition border-2 ${
            category === 'unvoiced'
              ? 'bg-sky-600 text-white border-sky-700'
              : 'bg-sky-50 text-sky-800 border-sky-200'
          }`}
        >
          Category A: TH – Unvoiced /θ/ (6 words)
        </button>
        <button
          type="button"
          onClick={() => setCategory('voiced')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-extrabold transition border-2 ${
            category === 'voiced'
              ? 'bg-fuchsia-600 text-white border-fuchsia-700'
              : 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200'
          }`}
        >
          <span>Category B: TH – Voiced /ð/ (4 words)</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {category === 'unvoiced' ? (
        <Stage2WordLesson
          key="s8-th-unvoiced"
          groupId={3}
          customWords={STAGE8_TH_UNVOICED_WORDS}
          badgeLabel="Stage 8 · Level 7 of 21 · TH – Unvoiced (/θ/)"
          completeButtonLabel="Continue to Category B: TH – Voiced (/ð/)"
          backButtonLabel="Roadmap"
          summaryBackLabel="Roadmap"
          completedEntryIds={completedEntryIds}
          onWordCompleted={(entryId, word) => onWordCompleted(entryId, word, totalThWords)}
          onStartPractice={() => setCategory('voiced')}
          onBackToGroups={onBackToGroups}
        />
      ) : (
        <Stage2WordLesson
          key="s8-th-voiced"
          groupId={3}
          customWords={STAGE8_TH_VOICED_WORDS}
          badgeLabel="Stage 8 · Level 7 of 21 · TH – Voiced (/ð/)"
          completeButtonLabel="Next: Level 8 (TH Activities)"
          backButtonLabel="Roadmap"
          summaryBackLabel="Roadmap"
          completedEntryIds={completedEntryIds}
          onWordCompleted={(entryId, word) => onWordCompleted(entryId, word, totalThWords)}
          onStartPractice={onStartPractice}
          onBackToGroups={onBackToGroups}
        />
      )}
    </div>
  );
};
