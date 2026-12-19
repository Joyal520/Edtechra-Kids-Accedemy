import React, { useEffect, useState } from 'react';
import { audioEngine } from '../../audio/audioEngine';

export interface LevelCompletionCelebrationProps {
  open: boolean;
  stage?: number;
  level?: number | string;
  xpEarned?: number;
  starsEarned?: number;
  message?: string;
  onConfirm: () => void;
}

interface ConfettiPiece {
  id: number;
  left: string;
  top: string;
  color: string;
  drift: string;
  rot: string;
  delay: string;
  dur: string;
  shape: 'ribbon' | 'rect' | 'dot';
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  { id: 1, left: '12%', top: '14%', color: '#EC4899', drift: '-22px', rot: '220deg', delay: '0.22s', dur: '1.45s', shape: 'ribbon' },
  { id: 2, left: '22%', top: '8%', color: '#22C55E', drift: '-14px', rot: '180deg', delay: '0.28s', dur: '1.55s', shape: 'rect' },
  { id: 3, left: '34%', top: '6%', color: '#38BDF8', drift: '-8px', rot: '260deg', delay: '0.20s', dur: '1.4s', shape: 'dot' },
  { id: 4, left: '66%', top: '7%', color: '#FACC15', drift: '10px', rot: '210deg', delay: '0.24s', dur: '1.5s', shape: 'rect' },
  { id: 5, left: '78%', top: '10%', color: '#A855F7', drift: '18px', rot: '280deg', delay: '0.30s', dur: '1.6s', shape: 'ribbon' },
  { id: 6, left: '88%', top: '16%', color: '#FACC15', drift: '26px', rot: '190deg', delay: '0.26s', dur: '1.5s', shape: 'ribbon' },
  { id: 7, left: '8%', top: '34%', color: '#38BDF8', drift: '-18px', rot: '160deg', delay: '0.35s', dur: '1.4s', shape: 'rect' },
  { id: 8, left: '91%', top: '36%', color: '#EC4899', drift: '20px', rot: '240deg', delay: '0.32s', dur: '1.45s', shape: 'rect' },
  { id: 9, left: '18%', top: '44%', color: '#FACC15', drift: '-12px', rot: '200deg', delay: '0.38s', dur: '1.35s', shape: 'dot' },
  { id: 10, left: '82%', top: '42%', color: '#22C55E', drift: '14px', rot: '230deg', delay: '0.36s', dur: '1.4s', shape: 'dot' },
  { id: 11, left: '28%', top: '26%', color: '#A855F7', drift: '-10px', rot: '170deg', delay: '0.40s', dur: '1.35s', shape: 'rect' },
  { id: 12, left: '72%', top: '28%', color: '#38BDF8', drift: '12px', rot: '250deg', delay: '0.34s', dur: '1.4s', shape: 'rect' },
];

export const ConfettiAnimation: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-6 sm:-inset-10 overflow-visible z-20"
    >
      {CONFETTI_PIECES.map((p) => (
        <span
          key={p.id}
          className="absolute animate-cel-confetti"
          style={
            {
              left: p.left,
              top: p.top,
              '--drift': p.drift,
              '--rot': p.rot,
              '--delay': p.delay,
              '--dur': p.dur,
            } as React.CSSProperties
          }
        >
          {p.shape === 'ribbon' ? (
            <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
              <path
                d="M1 7C5 1 9 1 11 5C13 9 17 8 19 2"
                stroke={p.color}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          ) : p.shape === 'dot' ? (
            <span
              className="block w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: p.color }}
            />
          ) : (
            <span
              className="block w-3 h-2 rounded-[2px]"
              style={{ backgroundColor: p.color }}
            />
          )}
        </span>
      ))}
    </div>
  );
};

export const CelebrationBackground: React.FC = () => (
  <svg
    viewBox="0 0 440 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto drop-shadow-[0_24px_48px_rgba(15,23,42,0.35)]"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="celBgGrad" cx="50%" cy="46%" r="60%">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="55%" stopColor="#E0F2FE" />
        <stop offset="100%" stopColor="#BAE6FD" />
      </radialGradient>
      <linearGradient id="celRayGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
      <filter id="celOuterGlow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#FFFFFF" floodOpacity="0.85" />
      </filter>
    </defs>

    {/* Cloud-domed rounded celebration panel */}
    <path
      d="M52 92
         C26 92 14 114 14 140
         L14 276
         C14 304 36 324 64 324
         L376 324
         C404 324 426 304 426 276
         L426 140
         C426 114 414 92 388 92
         C374 62 342 46 308 54
         C286 24 254 14 220 14
         C186 14 154 24 132 54
         C98 46 66 62 52 92 Z"
      fill="url(#celBgGrad)"
      stroke="#FFFFFF"
      strokeWidth="6"
      filter="url(#celOuterGlow)"
    />

    {/* Radiating Sunbeams clipped inside */}
    <g opacity="0.55">
      <polygon points="220,160 120,30 165,24" fill="url(#celRayGrad)" />
      <polygon points="220,160 200,18 240,18" fill="url(#celRayGrad)" />
      <polygon points="220,160 275,24 320,30" fill="url(#celRayGrad)" />
      <polygon points="220,160 350,55 390,90" fill="url(#celRayGrad)" />
      <polygon points="220,160 50,90 90,55" fill="url(#celRayGrad)" />
      <polygon points="220,160 80,315 140,315" fill="url(#celRayGrad)" />
      <polygon points="220,160 300,315 360,315" fill="url(#celRayGrad)" />
    </g>

    {/* Decorative Corner Leaves (Bottom Left) */}
    <g transform="translate(18, 232)">
      <path d="M12 88 C2 58 14 30 36 22 C36 52 28 74 12 88 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
      <path d="M28 88 C32 60 54 42 74 44 C64 68 48 82 28 88 Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="2" />
      <path d="M4 88 C-2 70 6 50 22 46 C22 66 16 78 4 88 Z" fill="#16A34A" />
    </g>

    {/* Decorative Corner Leaves (Bottom Right) */}
    <g transform="translate(340, 232)">
      <path d="M68 88 C78 58 66 30 44 22 C44 52 52 74 68 88 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
      <path d="M52 88 C48 60 26 42 6 44 C16 68 32 82 52 88 Z" fill="#4ADE80" stroke="#16A34A" strokeWidth="2" />
      <path d="M76 88 C82 70 74 50 58 46 C58 66 64 78 76 88 Z" fill="#16A34A" />
    </g>

    {/* Subtle Golden Sparkles */}
    <path d="M98 148 L102 156 L110 160 L102 164 L98 172 L94 164 L86 160 L94 156 Z" fill="#FACC15" />
    <path d="M342 146 L346 154 L354 158 L346 162 L342 170 L338 162 L330 158 L338 154 Z" fill="#FACC15" />
  </svg>
);

export const CelebrationStars: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <div className="flex items-end justify-center gap-1.5 sm:gap-2" aria-label={`${count} golden stars`}>
    {[
      { idx: 1, size: 42, tilt: '-rotate-12 translate-y-1.5', delay: '0.24s' },
      { idx: 2, size: 54, tilt: 'rotate-0 -translate-y-0.5', delay: '0.36s' },
      { idx: 3, size: 42, tilt: 'rotate-12 translate-y-1.5', delay: '0.48s' },
    ].map((star) => {
      const earned = star.idx <= count;
      return (
        <svg
          key={star.idx}
          width={star.size}
          height={star.size}
          viewBox="0 0 48 48"
          className={`animate-cel-star drop-shadow-[0_4px_10px_rgba(245,158,11,0.55)] ${star.tilt}`}
          style={{ '--star-delay': star.delay } as React.CSSProperties}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`starGrad-${star.idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={earned ? '#FEF08A' : '#E2E8F0'} />
              <stop offset="50%" stopColor={earned ? '#FACC15' : '#CBD5E1'} />
              <stop offset="100%" stopColor={earned ? '#F59E0B' : '#94A3B8'} />
            </linearGradient>
          </defs>
          <path
            d="M24 3.5L29.6 15.2L42.5 16.9L33.1 25.9L35.4 38.7L24 32.5L12.6 38.7L14.9 25.9L5.5 16.9L18.4 15.2L24 3.5Z"
            fill={`url(#starGrad-${star.idx})`}
            stroke={earned ? '#D97706' : '#94A3B8'}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    })}
  </div>
);

export const CelebrationOwl: React.FC = () => (
  <svg
    width="124"
    height="124"
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-24 h-24 sm:w-32 sm:h-32 animate-cel-owl drop-shadow-[0_8px_16px_rgba(14,165,233,0.28)]"
    aria-label="EdTechra Owl celebrating"
  >
    <defs>
      <radialGradient id="celOwlBody" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="55%" stopColor="#1D7AFC" />
        <stop offset="100%" stopColor="#0B4DB8" />
      </radialGradient>
      <radialGradient id="celOwlBelly" cx="50%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="100%" stopColor="#E0F2FE" />
      </radialGradient>
    </defs>

    {/* Left Wing Waving Up */}
    <path
      d="M32 76 C12 60 10 40 22 36 C32 33 40 52 38 70 Z"
      fill="#1D4ED8"
      stroke="#0F2D6B"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Right Wing Waving Up */}
    <path
      d="M108 76 C128 60 130 40 118 36 C108 33 100 52 102 70 Z"
      fill="#1D4ED8"
      stroke="#0F2D6B"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />

    {/* Ear Tufts */}
    <path d="M38 44 L31 27 L50 36 Z" fill="#1D7AFC" stroke="#0F2D6B" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M102 44 L109 27 L90 36 Z" fill="#1D7AFC" stroke="#0F2D6B" strokeWidth="2.5" strokeLinejoin="round" />

    {/* Rounded Body */}
    <ellipse cx="70" cy="82" rx="36" ry="38" fill="url(#celOwlBody)" stroke="#0F2D6B" strokeWidth="2.8" />

    {/* Belly */}
    <ellipse cx="70" cy="95" rx="22" ry="20" fill="url(#celOwlBelly)" />
    <path
      d="M58 91 Q62 96 66 91 M74 91 Q78 96 82 91 M64 101 Q70 106 76 101"
      stroke="#38BDF8"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />

    {/* Graduation Cap */}
    <g transform="translate(40, 8)">
      <path d="M12 22 H48 V29 C48 33 40 36 30 36 C20 36 12 33 12 29 V22 Z" fill="#1E293B" />
      <polygon
        points="30,6 58,17 30,27 2,17"
        fill="#334155"
        stroke="#0F172A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="12" y1="20" x2="9" y2="36" stroke="#FACC15" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="9" cy="37" r="2.8" fill="#F59E0B" />
    </g>

    {/* Eye Circles */}
    <circle cx="55" cy="65" r="14" fill="#FFFFFF" stroke="#0F2D6B" strokeWidth="2.4" />
    <circle cx="85" cy="65" r="14" fill="#FFFFFF" stroke="#0F2D6B" strokeWidth="2.4" />

    {/* Happy Curved Smiling Eyes */}
    <path d="M47 66 Q55 57 63 66" stroke="#0F172A" strokeWidth="3.6" strokeLinecap="round" fill="none" />
    <path d="M77 66 Q85 57 93 66" stroke="#0F172A" strokeWidth="3.6" strokeLinecap="round" fill="none" />

    {/* Rosy Cheeks */}
    <ellipse cx="41" cy="76" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.9" />
    <ellipse cx="99" cy="76" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.9" />

    {/* Happy Open Beak */}
    <path d="M64 71 H76 L70 83 Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" />
    <path d="M66 73 H74 L70 79 Z" fill="#DC2626" />
  </svg>
);

export const CelebrationRibbon: React.FC<{ message: string }> = ({ message }) => (
  <div className="relative w-full max-w-[360px] sm:max-w-[400px] animate-cel-ribbon">
    <svg viewBox="0 0 400 84" fill="none" className="w-full h-auto drop-shadow-[0_8px_16px_rgba(107,33,168,0.35)]" aria-hidden="true">
      <defs>
        <linearGradient id="celRibbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7E22CE" />
          <stop offset="30%" stopColor="#A855F7" />
          <stop offset="50%" stopColor="#9333EA" />
          <stop offset="70%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#7E22CE" />
        </linearGradient>
      </defs>
      {/* Left Ribbon Tail */}
      <path d="M10 26 L56 26 L56 72 L10 72 L24 49 Z" fill="#6B21A8" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Right Ribbon Tail */}
      <path d="M390 26 L344 26 L344 72 L390 72 L376 49 Z" fill="#6B21A8" stroke="#FFFFFF" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Main Curved Banner */}
      <path
        d="M36 18 Q200 4 364 18 L354 66 Q200 52 46 66 Z"
        fill="url(#celRibbonGrad)"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center pb-2 px-8">
      <span className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_4px_rgba(59,7,100,0.45)] text-center">
        {message}
      </span>
    </div>
  </div>
);

export const CelebrationCheckmark: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Continue"
    className="animate-cel-check group relative inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-b from-[#4ADE80] via-[#22C55E] to-[#16A34A] border-4 border-white shadow-[0_10px_24px_rgba(22,163,74,0.42)] hover:scale-108 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
  >
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path
        d="M9 18.5 L15.5 25 L27.5 11.5"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-cel-check-stroke"
      />
    </svg>
  </button>
);

export const LevelCompletionCelebration: React.FC<LevelCompletionCelebrationProps> = ({
  open,
  stage,
  level,
  xpEarned,
  starsEarned = 3,
  message = 'Level Completed!',
  onConfirm,
}) => {
  const [confettiActive, setConfettiActive] = useState(false);

  useEffect(() => {
    if (!open) {
      setConfettiActive(false);
      return;
    }

    setConfettiActive(true);
    audioEngine.playSfx('fanfare');

    const confettiTimer = window.setTimeout(() => {
      setConfettiActive(false);
    }, 2000);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault();
        onConfirm();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(confettiTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onConfirm]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={message}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-sm animate-cel-backdrop"
      onClick={onConfirm}
    >
      <div
        className="relative w-full max-w-[430px] animate-cel-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <ConfettiAnimation active={confettiActive} />

        {/* SVG Cloud-Dome Panel */}
        <CelebrationBackground />

        {/* Foreground Content Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-between pt-1 pb-5 sm:pb-6 px-4">
          {/* Stars + Owl */}
          <div className="flex flex-col items-center -mt-6 sm:-mt-8">
            <CelebrationStars count={starsEarned} />
            <div className="-mt-3 sm:-mt-4">
              <CelebrationOwl />
            </div>
          </div>

          {/* Purple Ribbon */}
          <div className="-mt-5 sm:-mt-6 w-full flex justify-center">
            <CelebrationRibbon message={message} />
          </div>

          {/* Optional Stage/Level/XP Pill + Green Checkmark Button */}
          <div className="flex flex-col items-center gap-1.5">
            {(stage !== undefined || xpEarned !== undefined) && (
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/85 border border-white text-[11px] sm:text-xs font-extrabold text-[#172554] shadow-xs">
                {stage !== undefined && (
                  <span>
                    Stage {stage}
                    {level !== undefined ? ` · Level ${level}` : ''}
                  </span>
                )}
                {xpEarned !== undefined && xpEarned > 0 && (
                  <span className="text-amber-600">+{xpEarned} XP</span>
                )}
              </div>
            )}
            <CelebrationCheckmark onClick={onConfirm} />
          </div>
        </div>
      </div>
    </div>
  );
};
