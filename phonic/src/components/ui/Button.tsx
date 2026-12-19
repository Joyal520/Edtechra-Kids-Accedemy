import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: 'min-h-[38px] px-3.5 py-2 text-xs',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[50px] px-6 py-3 text-base',
};

export const PrimaryButton: React.FC<ButtonProps> = ({
  size = 'md',
  className = '',
  children,
  ...rest
}) => (
  <button
    type="button"
    {...rest}
    className={`btn-calm inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F766E] font-display font-semibold text-white shadow-sm hover:bg-[#115E59] disabled:cursor-not-allowed disabled:opacity-50 ${SIZE_MAP[size]} ${className}`}
  >
    {children}
  </button>
);

export const SecondaryButton: React.FC<ButtonProps> = ({
  size = 'md',
  className = '',
  children,
  ...rest
}) => (
  <button
    type="button"
    {...rest}
    className={`btn-calm inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white font-display font-semibold text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA] disabled:cursor-not-allowed disabled:opacity-50 ${SIZE_MAP[size]} ${className}`}
  >
    {children}
  </button>
);

export const GhostButton: React.FC<ButtonProps> = ({
  size = 'sm',
  className = '',
  children,
  ...rest
}) => (
  <button
    type="button"
    {...rest}
    className={`btn-calm inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-display font-semibold text-[#475569] hover:bg-[#F3EFE9] hover:text-[#14213D] disabled:cursor-not-allowed disabled:opacity-50 ${SIZE_MAP[size]} ${className}`}
  >
    {children}
  </button>
);
