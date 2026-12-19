import React from 'react';
import { Check, Lock } from 'lucide-react';

export interface Level2LetterNavItem {
  id: string;
  upper: string;
  lower: string;
  done: boolean;
  unlocked: boolean;
  current: boolean;
  onSelect: () => void;
}

interface Level2LetterNavProps {
  items: Level2LetterNavItem[];
  currentIndex: number;
  interactive?: boolean;
}

export const Level2LetterNav: React.FC<Level2LetterNavProps> = ({
  items,
  currentIndex,
  interactive = false,
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap px-1">
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
        {items.map((item) => {
          const canClick = interactive && item.unlocked;
          return (
            <button
              key={item.id}
              type="button"
              disabled={!canClick}
              onClick={() => canClick && item.onSelect()}
              aria-label={`Letter ${item.upper} ${item.lower}${!item.unlocked ? ' (locked)' : ''}`}
              className={`h-9 sm:h-10 px-3 sm:px-4 rounded-full font-display text-xs sm:text-sm font-extrabold transition-all duration-200 inline-flex items-center gap-1.5 ${
                item.current
                  ? 'bg-gradient-to-b from-[#38BDF8] to-[#1D4ED8] text-white shadow-[0_0_18px_rgba(37,99,235,0.45)] ring-2 ring-white/80 -translate-y-0.5 scale-105'
                  : item.done
                    ? 'bg-white/90 text-emerald-700 border border-emerald-200 shadow-xs'
                    : item.unlocked
                      ? 'bg-white/80 backdrop-blur-sm text-[#172554] border border-white/90 shadow-xs'
                      : 'bg-white/55 text-slate-400 border border-white/60 opacity-75'
              } ${canClick ? 'cursor-pointer hover:bg-white' : 'cursor-default'}`}
            >
            <span>
              {item.upper}
              {item.lower}
            </span>
            {item.done && !item.current ? (
              <Check className="w-3.5 h-3.5 stroke-[3] text-emerald-500" aria-hidden="true" />
            ) : !item.unlocked ? (
              <Lock className="w-3 h-3 text-slate-400" aria-hidden="true" />
            ) : null}
          </button>
          );
        })}
      </div>

      <span className="inline-flex items-center justify-center h-8 sm:h-9 px-3 rounded-full bg-white/80 backdrop-blur-sm border border-white/90 shadow-xs text-xs font-extrabold text-[#172554] tabular-nums">
        {currentIndex + 1}/{items.length}
      </span>
    </div>
  );
};
