import React from 'react';

interface ConfettiBurstProps {
  active: boolean;
  className?: string;
}

const PARTICLES = [
  { x: -58, y: -48, color: '#22C55E', delay: '0ms', rot: '-25deg' },
  { x: -34, y: -68, color: '#2563EB', delay: '30ms', rot: '20deg' },
  { x: 0, y: -76, color: '#F59E0B', delay: '20ms', rot: '45deg' },
  { x: 36, y: -66, color: '#14B8A6', delay: '40ms', rot: '-35deg' },
  { x: 60, y: -44, color: '#EC4899', delay: '10ms', rot: '30deg' },
  { x: -48, y: -16, color: '#8B5CF6', delay: '50ms', rot: '15deg' },
  { x: 48, y: -14, color: '#F59E0B', delay: '35ms', rot: '-40deg' },
  { x: -18, y: -54, color: '#14B8A6', delay: '60ms', rot: '50deg' },
  { x: 20, y: -52, color: '#22C55E', delay: '45ms', rot: '-20deg' },
];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ active, className = '' }) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible z-20 ${className}`}
    >
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="absolute w-2.5 h-2.5 rounded-sm animate-confetti-pop"
          style={
            {
              backgroundColor: p.color,
              animationDelay: p.delay,
              '--cx': `${p.x}px`,
              '--cy': `${p.y}px`,
              '--crot': p.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
