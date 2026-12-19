import React from 'react';
import { Info, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';

interface InstructionPanelProps {
  title?: string;
  instruction: string;
  speechText?: string;
  objective?: string;
  rightSlot?: React.ReactNode;
}

export const InstructionPanel: React.FC<InstructionPanelProps> = ({
  title,
  instruction,
  speechText,
  objective,
  rightSlot,
}) => (
  <div className="rounded-2xl border border-[#E2DDD5] border-l-4 border-l-[#0F766E] bg-white px-4 py-3.5 shadow-xs flex flex-wrap items-center justify-between gap-3">
    <div className="min-w-0 flex-1">
      {objective && (
        <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
          Goal: {objective}
        </div>
      )}
      {title && <div className="font-display text-sm font-bold text-[#14213D]">{title}</div>}
      <p className="text-sm sm:text-base font-medium text-[#14213D] leading-snug">{instruction}</p>
    </div>
    <div className="flex items-center gap-2 shrink-0">
      {rightSlot}
      <button
        type="button"
        onClick={() => audioEngine.speakInstruction(speechText ?? instruction)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBD5E1] bg-[#FAF8F5] text-[#0F766E] hover:bg-[#F0FDFA]"
        aria-label="Hear instruction"
        title="Hear instruction"
      >
        <Volume2 className="h-4 w-4" />
      </button>
    </div>
  </div>
);

interface FeedbackPanelProps {
  tone: 'success' | 'retry' | 'info';
  message: string;
  hint?: string;
}

export const FeedbackPanel: React.FC<FeedbackPanelProps> = ({ tone, message, hint }) => {
  if (tone === 'success') {
    return null;
  }

  const styles =
    tone === 'retry'
      ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]'
      : 'border-[#E2DDD5] bg-[#F3EFE9] text-[#14213D]';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold animate-pop-in ${styles}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <div>{message}</div>
        {hint && <div className="mt-0.5 text-xs font-medium opacity-90">{hint}</div>}
      </div>
    </div>
  );
};
