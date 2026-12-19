import React from 'react';

interface ProgressBarProps {
  value: number; // 0..100
  label?: string;
  sublabel?: string;
  tone?: 'teal' | 'navy' | 'success';
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  label,
  sublabel,
  tone = 'teal',
  className = '',
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const fillClass =
    tone === 'success'
      ? 'bg-[#15803D]'
      : tone === 'navy'
        ? 'bg-[#2B5B84]'
        : 'bg-[#0F766E]';

  return (
    <div className={`space-y-1.5 ${className}`}>
      {(label || sublabel) && (
        <div className="flex items-center justify-between text-xs font-semibold text-[#475569]">
          <span>{label}</span>
          <span>{sublabel ?? `${clamped}%`}</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2.5 w-full overflow-hidden rounded-full bg-[#EFEAE2]"
      >
        <div
          className={`h-full rounded-full transition-all duration-300 ${fillClass}`}
          style={{ width: `${Math.max(clamped > 0 ? 4 : 0, clamped)}%` }}
        />
      </div>
    </div>
  );
};
