import React from 'react';
import type { PhonicsSong } from './songsTypes';

interface SongIllustrationProps {
  kind: PhonicsSong['theme']['illustration'];
  size?: number;
  className?: string;
}

const ILLUSTRATION_MAP: Record<
  PhonicsSong['theme']['illustration'],
  { emoji: string; bg: string; noteColor: string }
> = {
  cat: { emoji: '🐱', bg: 'from-rose-100 to-amber-100', noteColor: 'text-rose-500' },
  hen: { emoji: '🐔', bg: 'from-amber-100 to-orange-100', noteColor: 'text-orange-500' },
  pig: { emoji: '🐷', bg: 'from-pink-100 to-rose-100', noteColor: 'text-pink-500' },
  dog: { emoji: '🐶', bg: 'from-sky-100 to-indigo-100', noteColor: 'text-sky-600' },
  mug: { emoji: '☕', bg: 'from-violet-100 to-purple-100', noteColor: 'text-violet-600' },
  banana: { emoji: '🍌', bg: 'from-yellow-100 to-lime-100', noteColor: 'text-amber-500' },
  bird: { emoji: '🐦', bg: 'from-emerald-100 to-teal-100', noteColor: 'text-teal-600' },
  spoon: { emoji: '🥄', bg: 'from-cyan-100 to-sky-100', noteColor: 'text-cyan-600' },
  cake: { emoji: '🎂', bg: 'from-fuchsia-100 to-pink-100', noteColor: 'text-fuchsia-600' },
  kite: { emoji: '🪁', bg: 'from-sky-100 to-cyan-100', noteColor: 'text-sky-500' },
  wings: { emoji: '🦋', bg: 'from-amber-100 to-yellow-100', noteColor: 'text-amber-500' },
  farm: { emoji: '🚜', bg: 'from-lime-100 to-emerald-100', noteColor: 'text-emerald-600' },
  ball: { emoji: '⚽', bg: 'from-indigo-100 to-blue-100', noteColor: 'text-indigo-600' },
  snack: { emoji: '🥨', bg: 'from-orange-100 to-amber-100', noteColor: 'text-orange-600' },
  cook: { emoji: '👩‍🍳', bg: 'from-teal-100 to-emerald-100', noteColor: 'text-teal-600' },
};

export const SongIllustration: React.FC<SongIllustrationProps> = ({
  kind,
  size = 64,
  className = '',
}) => {
  const meta = ILLUSTRATION_MAP[kind] ?? ILLUSTRATION_MAP.cat;

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 rounded-2xl bg-gradient-to-br ${meta.bg} border border-white/80 shadow-sm flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <span
        style={{ fontSize: Math.round(size * 0.52) }}
        className="leading-none drop-shadow-xs"
      >
        {meta.emoji}
      </span>
      <span
        className={`absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-xs font-black ${meta.noteColor}`}
      >
        ♪
      </span>
    </div>
  );
};
