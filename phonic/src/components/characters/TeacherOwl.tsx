import React from 'react';

interface TeacherOwlProps {
  mood?: 'happy' | 'pointing' | 'cheering';
  size?: number;
  className?: string;
}

export const TeacherOwl: React.FC<TeacherOwlProps> = ({
  mood = 'pointing',
  size = 86,
  className = '',
}) => {
  const isCheering = mood === 'cheering';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none animate-owl-float ${className}`}
      aria-label="EdTechra Teacher Owl"
    >
      <defs>
        <radialGradient id="owlBodyGrad" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#1D7AFC" />
          <stop offset="100%" stopColor="#0B4DB8" />
        </radialGradient>
        <radialGradient id="owlBellyGrad" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#BAE6FD" />
        </radialGradient>
        <linearGradient id="capGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Soft Shadow */}
      <ellipse cx="66" cy="128" rx="32" ry="6" fill="#1E3A8A" opacity="0.16" />

      {/* Orange Feet */}
      <path
        d="M50 116L45 125M50 116L50 126M50 116L55 125"
        stroke="#F97316"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M82 116L77 125M82 116L82 126M82 116L87 125"
        stroke="#F97316"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Left Wing */}
      <path
        d={
          isCheering
            ? 'M29 74C12 62 12 45 23 41C31 38 38 54 37 69Z'
            : 'M30 75C17 82 17 101 27 104C34 106 38 92 38 78Z'
        }
        fill="#1D4ED8"
        stroke="#0F2D6B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Right Wing + Teacher Pointer */}
      <path
        d={
          isCheering
            ? 'M103 74C120 62 120 45 109 41C101 38 94 54 95 69Z'
            : 'M101 74C115 66 121 53 114 47C107 42 98 56 96 70Z'
        }
        fill="#1D4ED8"
        stroke="#0F2D6B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Wooden Pointer Stick */}
      <line
        x1="111"
        y1="56"
        x2="132"
        y2="24"
        stroke="#B45309"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="133" cy="23" r="2.8" fill="#FBBF24" />

      {/* Ear Tufts */}
      <path
        d="M36 42L29 25L48 34Z"
        fill="#1D7AFC"
        stroke="#0F2D6B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M96 42L103 25L84 34Z"
        fill="#1D7AFC"
        stroke="#0F2D6B"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Rounded Owl Body */}
      <ellipse
        cx="66"
        cy="78"
        rx="36"
        ry="40"
        fill="url(#owlBodyGrad)"
        stroke="#0F2D6B"
        strokeWidth="2.8"
      />

      {/* Belly Patch */}
      <ellipse cx="66" cy="91" rx="23" ry="22" fill="url(#owlBellyGrad)" />
      <path
        d="M54 86Q58 91 62 86M70 86Q74 91 78 86M60 97Q66 102 72 97"
        stroke="#38BDF8"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Graduation Cap */}
      <g transform="translate(36, 8)">
        <path d="M12 22H48V29C48 33 40 36 30 36C20 36 12 33 12 29V22Z" fill="url(#capGrad)" />
        <polygon
          points="30,6 58,17 30,27 2,17"
          fill="url(#capGrad)"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <line x1="50" y1="20" x2="53" y2="33" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="53" cy="34" r="2.5" fill="#F59E0B" />
      </g>

      {/* Large Expressive Eyes */}
      <circle cx="51" cy="61" r="14.5" fill="#FFFFFF" stroke="#0F2D6B" strokeWidth="2.5" />
      <circle cx="81" cy="61" r="14.5" fill="#FFFFFF" stroke="#0F2D6B" strokeWidth="2.5" />

      <g className="animate-owl-blink">
        <circle cx="52" cy="61" r="8.5" fill="#F59E0B" />
        <circle cx="80" cy="61" r="8.5" fill="#F59E0B" />
        <circle cx="52" cy="61" r="5" fill="#0F172A" />
        <circle cx="80" cy="61" r="5" fill="#0F172A" />
        <circle cx="54.5" cy="58.5" r="2.4" fill="#FFFFFF" />
        <circle cx="82.5" cy="58.5" r="2.4" fill="#FFFFFF" />
      </g>

      {/* Rosy Cheeks */}
      <ellipse cx="37" cy="73" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.85" />
      <ellipse cx="95" cy="73" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.85" />

      {/* Small Orange Beak */}
      <path
        d="M60 66H72L66 76Z"
        fill="#FB923C"
        stroke="#C2410C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
};
