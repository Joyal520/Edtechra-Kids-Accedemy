import React from 'react';
import { Volume2 } from 'lucide-react';

interface SurfaceCardProps {
  children: React.ReactNode;
  className?: string;
}

export const LessonCard: React.FC<SurfaceCardProps> = ({ children, className = '' }) => (
  <div className={`rounded-2xl border border-[#E2DDD5] bg-white p-5 shadow-xs ${className}`}>
    {children}
  </div>
);

export const ActivityCard: React.FC<SurfaceCardProps> = ({ children, className = '' }) => (
  <div className={`rounded-2xl border border-[#E2DDD5] bg-white p-5 sm:p-6 shadow-xs ${className}`}>
    {children}
  </div>
);

interface SoundCardProps {
  grapheme: string;
  active?: boolean;
  onClick?: () => void;
  showButton?: boolean;
  size?: 'md' | 'lg';
}

/**
 * Modeled on The Phonics App's crisp orthography-first layout:
 * single-story print letter directly above a circular dot (1 phoneme letter) or bar (digraph/trigraph).
 */
export const SoundCard: React.FC<SoundCardProps> = ({
  grapheme,
  active = false,
  onClick,
  showButton = true,
  size = 'lg',
}) => {
  const isMulti = grapheme.replace(/[^a-zA-Z]/g, '').length > 1;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn-calm flex flex-col items-center justify-center rounded-2xl border px-4 py-3 transition ${
        active
          ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
          : 'border-[#E2DDD5] bg-white text-[#14213D] hover:border-[#0F766E]/60'
      }`}
      aria-label={`Sound ${grapheme}`}
    >
      <span
        className={`font-phonics font-bold leading-none ${
          size === 'lg' ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'
        }`}
      >
        {grapheme}
      </span>
      {showButton && (
        <span
          aria-hidden="true"
          className={`mt-2.5 transition-colors ${
            isMulti ? 'h-2 w-10 rounded-full' : 'h-3.5 w-3.5 rounded-full'
          } ${active ? 'bg-[#0F766E]' : 'bg-[#14213D]'}`}
        />
      )}
    </button>
  );
};

interface WordCardProps {
  word: string;
  onSpeak?: () => void;
  selected?: boolean;
  subtitle?: string;
}

export const WordCard: React.FC<WordCardProps> = ({
  word,
  onSpeak,
  selected = false,
  subtitle,
}) => (
  <button
    type="button"
    onClick={onSpeak}
    className={`btn-calm flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${
      selected
        ? 'border-[#0F766E] bg-[#F0FDFA] text-[#14213D]'
        : 'border-[#E2DDD5] bg-white text-[#14213D] hover:border-[#0F766E]/60'
    }`}
  >
    <div>
      <div className="font-phonics text-xl font-bold leading-snug">{word}</div>
      {subtitle && <div className="text-xs font-medium text-[#475569]">{subtitle}</div>}
    </div>
    <Volume2 className="h-4 w-4 shrink-0 text-[#0F766E]" />
  </button>
);
