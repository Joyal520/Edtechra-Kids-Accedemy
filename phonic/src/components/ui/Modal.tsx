import React from 'react';
import { Star, X } from 'lucide-react';
import { PrimaryButton, SecondaryButton } from './Button';

interface ModalProps {
  open: boolean;
  onClose?: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#14213D]/45 backdrop-blur-xs p-4"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#E2DDD5] bg-white p-6 shadow-xl animate-pop-in space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#14213D]">{title}</h2>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F3EFE9]"
              aria-label="Close dialog"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        {children}
      </div>
    </div>
  );
};

interface CompletionScreenProps {
  open: boolean;
  title: string;
  subtitle: string;
  accuracy: number;
  starsEarned: number;
  xpEarned: number;
  coinsEarned: number;
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  children?: React.ReactNode;
}

export const CompletionScreen: React.FC<CompletionScreenProps> = ({
  open,
  title,
  subtitle,
  accuracy,
  starsEarned,
  xpEarned,
  coinsEarned,
  primaryLabel,
  onPrimary,
  secondaryLabel,
  onSecondary,
  children,
}) => (
  <Modal open={open} title={title}>
    <div className="text-center space-y-4">
      <p className="text-sm font-medium text-[#475569]">
        Accuracy: <strong className="text-[#14213D]">{accuracy}%</strong> — {subtitle}
      </p>

      <div className="flex justify-center gap-2 py-1">
        {[1, 2, 3].map((s) => (
          <Star
            key={s}
            className={`h-9 w-9 ${
              s <= starsEarned ? 'fill-[#D97706] text-[#D97706]' : 'text-[#E2DDD5]'
            }`}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] py-2.5 text-sm font-bold text-[#0F766E]">
          +{xpEarned} XP
        </div>
        <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] py-2.5 text-sm font-bold text-[#2B5B84]">
          +{coinsEarned} Coins
        </div>
      </div>

      {children}

      <div className="space-y-2 pt-2">
        <PrimaryButton size="lg" className="w-full" onClick={onPrimary}>
          {primaryLabel}
        </PrimaryButton>
        {secondaryLabel && onSecondary && (
          <SecondaryButton size="md" className="w-full" onClick={onSecondary}>
            {secondaryLabel}
          </SecondaryButton>
        )}
      </div>
    </div>
  </Modal>
);
