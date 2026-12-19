import { useState } from 'react';
import { BookMarked, ImageOff, Volume2, X } from 'lucide-react';
import { LEVEL2_UNITS } from '../../../data/level2Vocabulary';
import { audioManager } from '../../level1/audioManager';
import { loadLevel2Progress } from '../progressStore';

interface Level2NotebookModalProps {
  open: boolean;
  onClose: () => void;
}

type FilterMode = 'all' | 'recent' | 'mastered' | 'practice';

export function Level2NotebookModal({ open, onClose }: Level2NotebookModalProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  if (!open) return null;

  const state = loadLevel2Progress();
  const unitMap = new Map(LEVEL2_UNITS.map((u) => [u.id, u]));

  const entries = Object.values(state.notebook)
    .map((entry) => {
      const unit = unitMap.get(entry.unitId);
      const item = unit?.items.find((i) => i.id === entry.itemId);
      return item && unit ? { entry, item, unit } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => b.entry.introducedAt.localeCompare(a.entry.introducedAt));

  const filtered = entries.filter(({ entry }) => {
    if (filter === 'mastered') return entry.mastered;
    if (filter === 'practice') return entry.incorrectCount > 0 && !entry.mastered;
    if (filter === 'recent') return true;
    return true;
  });

  const shown = filter === 'recent' ? filtered.slice(0, 12) : filtered;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2F2F]/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="storybook-shadow max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border-2 border-[#EADBC8] bg-[#FFF9EF] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF4DB] border-2 border-[#FFD978]">
              <BookMarked className="h-6 w-6 text-[#F28B55]" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">
                My Vocabulary Notebook
              </h2>
              <p className="text-sm font-medium text-[#6E5D57]">
                {entries.length} words saved from Level 2
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close notebook"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFF4DB] text-[#3B2F2F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="mt-5 flex flex-wrap gap-2">
          {(
            [
              ['all', 'All Words'],
              ['recent', 'Recently Learned'],
              ['mastered', 'Mastered'],
              ['practice', 'Needs Practice'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-extrabold transition-all ${
                filter === key
                  ? 'bg-[#F28B55] text-white'
                  : 'border border-[#EADBC8] bg-white text-[#6E5D57] hover:border-[#FFD978]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <div className="mt-8 rounded-2xl border-2 border-dashed border-[#EADBC8] bg-white/70 p-8 text-center text-sm font-semibold text-[#6E5D57]">
            No words in this list yet. Explore a Level 2 unit to add words to your notebook!
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {shown.map(({ entry, item, unit }) => (
              <div
                key={`${unit.id}:${item.id}`}
                className="flex gap-4 rounded-2xl border-2 border-[#EADBC8] bg-white p-4"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#FFF9EF] p-2">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="h-full w-full object-contain" />
                  ) : (
                    <ImageOff className="h-6 w-6 text-[#8B776D]/50" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#3B2F2F]">{item.name}</h3>
                    <button
                      type="button"
                      onClick={() =>
                        item.audio
                          ? audioManager.playWord(item.audio, item.name)
                          : audioManager.playClue(item.name)
                      }
                      aria-label={`Hear ${item.name}`}
                      className="cursor-pointer text-[#F28B55]"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs font-semibold text-[#6E5D57]">{item.meaning}</p>
                  <p className="mt-1 text-xs italic text-[#4F988F]">“{item.example}”</p>
                  <span
                    className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                      entry.mastered
                        ? 'bg-[#EEF8F4] text-[#4A8254]'
                        : 'bg-[#FFF4DB] text-[#6E5D57]'
                    }`}
                  >
                    {entry.mastered ? 'Mastered' : unit.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
