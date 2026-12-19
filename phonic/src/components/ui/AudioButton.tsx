import React from 'react';
import { RotateCcw, Turtle, Volume2 } from 'lucide-react';

interface AudioButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'phoneme' | 'letter-name' | 'word' | 'repeat' | 'slow';
  active?: boolean;
  className?: string;
  ariaLabel?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  label,
  onClick,
  variant = 'phoneme',
  active = false,
  className = '',
  ariaLabel,
}) => {
  const icon =
    variant === 'repeat' ? (
      <RotateCcw className="h-4 w-4 shrink-0" />
    ) : variant === 'slow' ? (
      <Turtle className="h-4 w-4 shrink-0" />
    ) : (
      <Volume2 className="h-4 w-4 shrink-0" />
    );

  const variantStyle =
    variant === 'phoneme' || variant === 'word'
      ? active
        ? 'border-[#0F766E] bg-[#0F766E] text-white animate-sound-wave'
        : 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] hover:bg-[#CCFBF1]/60'
      : variant === 'letter-name'
        ? active
          ? 'border-[#2B5B84] bg-[#2B5B84] text-white'
          : 'border-[#CBD5E1] bg-white text-[#2B5B84] hover:border-[#2B5B84]'
        : variant === 'slow'
          ? active
            ? 'border-[#B45309] bg-[#FFFBEB] text-[#B45309]'
            : 'border-[#E2DDD5] bg-white text-[#475569] hover:border-[#CBD5E1]'
          : 'border-[#E2DDD5] bg-white text-[#475569] hover:border-[#CBD5E1] hover:text-[#14213D]';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? label}
      aria-pressed={variant === 'slow' ? active : undefined}
      className={`btn-calm inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${variantStyle} ${className}`}
    >
      {icon}
      <span>{label}</span>
      {active && variant !== 'slow' && (
        <span className="ml-0.5 inline-flex items-end gap-0.5 h-3" aria-hidden="true">
          <span className="w-0.5 h-2 rounded-full bg-current animate-wave-bar" />
          <span
            className="w-0.5 h-3 rounded-full bg-current animate-wave-bar"
            style={{ animationDelay: '0.15s' }}
          />
          <span
            className="w-0.5 h-1.5 rounded-full bg-current animate-wave-bar"
            style={{ animationDelay: '0.3s' }}
          />
        </span>
      )}
    </button>
  );
};
