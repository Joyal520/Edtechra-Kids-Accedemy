import React from 'react';

export type BuddyMood = 'happy' | 'cheering' | 'thinking' | 'encouraging' | 'waving' | 'crowned';

interface BuddyOwlProps {
  mood?: BuddyMood;
  size?: number;
  className?: string;
}

export const BuddyOwl: React.FC<BuddyOwlProps> = ({ mood = 'happy', size = 84, className = '' }) => {
  const isCheering = mood === 'cheering' || mood === 'crowned';
  const isThinking = mood === 'thinking';
  const isEncouraging = mood === 'encouraging';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${mood === 'waving' ? 'animate-float-slow' : ''} ${className}`}
      aria-label="Buddy the Owl"
    >
      {/* Crown for Stage/Unit Champion */}
      {mood === 'crowned' && (
        <g transform="translate(36, 4)">
          <path
            d="M4 22L8 6L18 14L24 2L30 14L40 6L44 22H4Z"
            fill="#FBBF24"
            stroke="#D97706"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="14" r="2.5" fill="#F43F5E" />
        </g>
      )}

      {/* Soft Ground Shadow */}
      <ellipse cx="60" cy="110" rx="30" ry="6" fill="#CBD5E1" opacity="0.55" />

      {/* Left Wing */}
      <path
        d={
          isCheering
            ? 'M26 62C10 50 8 36 18 32C26 29 33 44 33 58Z'
            : mood === 'waving'
              ? 'M25 66C10 58 8 44 16 40C24 37 32 50 32 62Z'
              : 'M26 62C14 68 14 86 24 90C31 92 35 78 34 65Z'
        }
        fill="#1D8FE1"
        stroke="#0369A1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Right Wing */}
      <path
        d={
          isCheering
            ? 'M94 62C110 50 112 36 102 32C94 29 87 44 87 58Z'
            : 'M94 62C106 68 106 86 96 90C89 92 85 78 86 65Z'
        }
        fill="#1D8FE1"
        stroke="#0369A1"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Feet */}
      <path d="M44 101L39 109M44 101L44 110M44 101L49 109" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
      <path d="M76 101L71 109M76 101L76 110M76 101L81 109" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />

      {/* Owl Ear Tufts */}
      <path d="M31 28L25 14L42 22Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M89 28L95 14L78 22Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Body */}
      <ellipse cx="60" cy="64" rx="34" ry="38" fill="#38BDF8" stroke="#0369A1" strokeWidth="3" />

      {/* Warm Belly Patch */}
      <ellipse cx="60" cy="77" rx="22" ry="21" fill="#FEF3C7" />
      {/* Feather scallops on belly */}
      <path d="M48 72Q52 77 56 72M64 72Q68 77 72 72M54 83Q60 88 66 83" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Eye Circles (Owl Mask) */}
      <circle cx="46" cy="48" r="14" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
      <circle cx="74" cy="48" r="14" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />

      {/* Pupils */}
      {isCheering ? (
        <>
          <path d="M39 48Q46 41 53 48" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M67 48Q74 41 81 48" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx={isThinking ? 48 : 47} cy={isThinking ? 45 : 48} r="6.5" fill="#0F172A" />
          <circle cx={isThinking ? 76 : 73} cy={isThinking ? 45 : 48} r="6.5" fill="#0F172A" />
          <circle cx={isThinking ? 50 : 49} cy={isThinking ? 43 : 45.5} r="2.2" fill="#FFFFFF" />
          <circle cx={isThinking ? 78 : 75} cy={isThinking ? 43 : 45.5} r="2.2" fill="#FFFFFF" />
        </>
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="33" cy="59" rx="5" ry="3" fill="#FDA4AF" opacity="0.8" />
      <ellipse cx="87" cy="59" rx="5" ry="3" fill="#FDA4AF" opacity="0.8" />

      {/* Beak */}
      <path d="M54 53H66L60 63Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" />

      {/* Encouraging / Happy Smile */}
      {isEncouraging && (
        <path d="M55 66Q60 69 65 66" stroke="#0369A1" strokeWidth="2" strokeLinecap="round" fill="none" />
      )}

      {/* Sparkles when cheering */}
      {isCheering && (
        <>
          <path d="M14 20L16 25L21 27L16 29L14 34L12 29L7 27L12 25Z" fill="#FBBF24" />
          <path d="M104 18L106 23L111 25L106 27L104 32L102 27L97 25L102 23Z" fill="#F43F5E" />
        </>
      )}
    </svg>
  );
};
