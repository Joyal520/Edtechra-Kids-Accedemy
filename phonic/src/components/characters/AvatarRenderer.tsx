import React from 'react';

export type AvatarBaseId = 'owl' | 'fox' | 'rabbit' | 'bear' | 'cat' | 'penguin';
export type AvatarHatId = 'none' | 'cap' | 'crown' | 'wizard' | 'bow';
export type AvatarGlassesId = 'none' | 'round' | 'star' | 'cool';

export interface AvatarConfig {
  base: AvatarBaseId;
  bgColor: string;
  hat: AvatarHatId;
  glasses: AvatarGlassesId;
  accessory: 'none' | 'scarf' | 'medal' | 'book';
}

export const AVATAR_BASES: { id: AvatarBaseId; label: string; primary: string; secondary: string }[] = [
  { id: 'owl', label: 'Owl', primary: '#38BDF8', secondary: '#FEF3C7' },
  { id: 'fox', label: 'Fox', primary: '#FB923C', secondary: '#FFF7ED' },
  { id: 'rabbit', label: 'Rabbit', primary: '#F9A8D4', secondary: '#FFF1F2' },
  { id: 'bear', label: 'Bear', primary: '#D97706', secondary: '#FDE68A' },
  { id: 'cat', label: 'Cat', primary: '#A78BFA', secondary: '#F3E8FF' },
  { id: 'penguin', label: 'Penguin', primary: '#334155', secondary: '#F8FAFC' },
];

export const AVATAR_BG_COLORS = [
  '#BAE6FD',
  '#FECDD3',
  '#FDE68A',
  '#A7F3D0',
  '#DDD6FE',
  '#FED7AA',
];

interface AvatarRendererProps {
  config: AvatarConfig;
  size?: number;
  className?: string;
}

export const AvatarRenderer: React.FC<AvatarRendererProps> = ({ config, size = 64, className = '' }) => {
  const baseInfo = AVATAR_BASES.find((b) => b.id === config.base) ?? AVATAR_BASES[0];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`rounded-full shrink-0 select-none ${className}`}
      aria-label={`${baseInfo.label} avatar`}
    >
      <circle cx="50" cy="50" r="49" fill={config.bgColor || '#BAE6FD'} stroke="#FFFFFF" strokeWidth="3" />

      {/* Ears based on animal */}
      {config.base === 'rabbit' && (
        <>
          <ellipse cx="35" cy="24" rx="7" ry="18" fill={baseInfo.primary} stroke="#1E293B" strokeWidth="2.2" />
          <ellipse cx="65" cy="24" rx="7" ry="18" fill={baseInfo.primary} stroke="#1E293B" strokeWidth="2.2" />
          <ellipse cx="35" cy="25" rx="3.5" ry="12" fill={baseInfo.secondary} />
          <ellipse cx="65" cy="25" rx="3.5" ry="12" fill={baseInfo.secondary} />
        </>
      )}
      {(config.base === 'fox' || config.base === 'cat' || config.base === 'owl') && (
        <>
          <path d="M24 38L27 16L43 29Z" fill={baseInfo.primary} stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M76 38L73 16L57 29Z" fill={baseInfo.primary} stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
        </>
      )}
      {config.base === 'bear' && (
        <>
          <circle cx="28" cy="30" r="10" fill={baseInfo.primary} stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="72" cy="30" r="10" fill={baseInfo.primary} stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="28" cy="30" r="5" fill={baseInfo.secondary} />
          <circle cx="72" cy="30" r="5" fill={baseInfo.secondary} />
        </>
      )}

      {/* Head */}
      <circle cx="50" cy="54" r="28" fill={baseInfo.primary} stroke="#1E293B" strokeWidth="2.5" />

      {/* Face patch */}
      {config.base === 'penguin' ? (
        <path d="M30 56C30 40 41 37 50 45C59 37 70 40 70 56C70 72 62 79 50 79C38 79 30 72 30 56Z" fill="#FFFFFF" />
      ) : config.base === 'owl' ? (
        <>
          <circle cx="40" cy="50" r="10" fill="#FFFFFF" />
          <circle cx="60" cy="50" r="10" fill="#FFFFFF" />
        </>
      ) : (
        <ellipse cx="50" cy="64" rx="16" ry="12" fill={baseInfo.secondary} />
      )}

      {/* Eyes */}
      <circle cx="40" cy="50" r="4.2" fill="#0F172A" />
      <circle cx="60" cy="50" r="4.2" fill="#0F172A" />
      <circle cx="41.4" cy="48.5" r="1.5" fill="#FFFFFF" />
      <circle cx="61.4" cy="48.5" r="1.5" fill="#FFFFFF" />

      {/* Cheeks */}
      <ellipse cx="31" cy="59" rx="4.2" ry="2.5" fill="#FB7185" opacity="0.55" />
      <ellipse cx="69" cy="59" rx="4.2" ry="2.5" fill="#FB7185" opacity="0.55" />

      {/* Nose / Beak */}
      {config.base === 'owl' || config.base === 'penguin' ? (
        <path d="M45 55H55L50 63Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.5" strokeLinejoin="round" />
      ) : (
        <>
          <ellipse cx="50" cy="58" rx="4.5" ry="3.2" fill="#1E293B" />
          <path d="M43 65Q50 71 57 65" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Glasses */}
      {config.glasses === 'round' && (
        <g stroke="#0F172A" strokeWidth="2.4" fill="none">
          <circle cx="40" cy="50" r="8" fill="#FFFFFF" fillOpacity="0.2" />
          <circle cx="60" cy="50" r="8" fill="#FFFFFF" fillOpacity="0.2" />
          <line x1="48" y1="50" x2="52" y2="50" />
        </g>
      )}
      {config.glasses === 'cool' && (
        <g>
          <rect x="30" y="44" width="17" height="11" rx="4" fill="#0F172A" />
          <rect x="53" y="44" width="17" height="11" rx="4" fill="#0F172A" />
          <line x1="47" y1="49" x2="53" y2="49" stroke="#0F172A" strokeWidth="2.5" />
        </g>
      )}
      {config.glasses === 'star' && (
        <g stroke="#EC4899" strokeWidth="2.3" fill="#FDF2F8" fillOpacity="0.25">
          <rect x="31" y="43" width="16" height="13" rx="6" />
          <rect x="53" y="43" width="16" height="13" rx="6" />
          <line x1="47" y1="49" x2="53" y2="49" />
        </g>
      )}

      {/* Hats */}
      {config.hat === 'crown' && (
        <path
          d="M34 30L37 15L45 23L50 12L55 23L63 15L66 30Z"
          fill="#FBBF24"
          stroke="#B45309"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {config.hat === 'cap' && (
        <g>
          <path d="M27 33C29 19 67 19 71 33Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <path d="M25 33H78C76 37 64 36 25 33Z" fill="#DC2626" />
        </g>
      )}
      {config.hat === 'wizard' && (
        <g>
          <path d="M31 32L50 6L69 32Z" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="50" cy="32" rx="26" ry="5" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2" />
          <circle cx="50" cy="20" r="3" fill="#FDE047" />
        </g>
      )}
      {config.hat === 'bow' && (
        <g transform="translate(56, 20)">
          <path d="M0 8L-9 2V14L0 8ZM0 8L9 2V14L0 8Z" fill="#F43F5E" stroke="#9F1239" strokeWidth="1.5" />
          <circle cx="0" cy="8" r="3.2" fill="#FB7185" />
        </g>
      )}

      {/* Accessories */}
      {config.accessory === 'scarf' && (
        <path d="M28 76Q50 86 72 76L70 86Q50 93 30 86Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
      )}
      {config.accessory === 'medal' && (
        <g>
          <circle cx="50" cy="85" r="7" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
          <text x="50" y="88.5" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#92400E">1</text>
        </g>
      )}
      {config.accessory === 'book' && (
        <g transform="translate(65, 72)">
          <rect x="0" y="0" width="18" height="14" rx="3" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.5" />
          <line x1="9" y1="1" x2="9" y2="13" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
};
