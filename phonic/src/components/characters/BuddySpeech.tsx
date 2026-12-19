import React from 'react';
import { Volume2 } from 'lucide-react';
import { BuddyOwl, BuddyMood } from './BuddyOwl';
import { audioEngine } from '../../audio/audioEngine';

interface BuddySpeechProps {
  message: string;
  subtext?: string;
  mood?: BuddyMood;
  speechText?: string;
  tone?: 'info' | 'success' | 'encourage';
}

export const BuddySpeech: React.FC<BuddySpeechProps> = ({
  message,
  subtext,
  mood = 'happy',
  speechText,
  tone = 'info',
}) => {
  const accentBorder =
    tone === 'success'
      ? 'border-l-[#15803D] bg-[#F0FDF4]/60'
      : tone === 'encourage'
        ? 'border-l-[#B45309] bg-[#FFFBEB]/70'
        : 'border-l-[#0F766E] bg-white';

  return (
    <div
      className={`flex items-center gap-3.5 rounded-2xl border border-[#E2DDD5] border-l-4 p-3.5 sm:p-4 shadow-xs ${accentBorder}`}
    >
      <div className="shrink-0">
        <BuddyOwl mood={mood} size={50} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display text-sm sm:text-base font-semibold text-[#14213D] leading-snug">
          {message}
        </p>
        {subtext && <p className="mt-0.5 text-xs sm:text-sm text-[#475569]">{subtext}</p>}
      </div>
      <button
        type="button"
        onClick={() => audioEngine.speakInstruction(speechText ?? message)}
        className="shrink-0 flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBD5E1] bg-white text-[#0F766E] hover:bg-[#F0FDFA] transition"
        aria-label="Listen to Buddy"
        title="Listen to Buddy"
      >
        <Volume2 className="h-4 w-4" />
      </button>
    </div>
  );
};
