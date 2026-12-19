import React from 'react';

/**
 * Exact 3-line primary handwriting guide rendered as crisp SVG in the 0..100 coordinate space:
 * - Y = 20%: Solid blue top line (upper boundary for tall letters)
 * - Y = 50%: Dashed red middle line (x-height reference for lowercase letters)
 * - Y = 80%: Solid blue baseline (where letters sit)
 */
export const HandwritingGuideSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
  >
    {/* LINE 1 – TOP LINE: Solid horizontal blue line (Y = 20%) */}
    <line
      x1="0"
      y1="20"
      x2="100"
      y2="20"
      stroke="#2563EB"
      strokeOpacity="0.65"
      strokeWidth="0.65"
    />

    {/* LINE 2 – MIDDLE LINE: Horizontal red dashed line (Y = 50%) */}
    <line
      x1="0"
      y1="50"
      x2="100"
      y2="50"
      stroke="#EF4444"
      strokeOpacity="0.78"
      strokeWidth="0.65"
      strokeDasharray="2.8 2.2"
    />

    {/* LINE 3 – BASELINE: Solid horizontal blue line (Y = 80%) */}
    <line
      x1="0"
      y1="80"
      x2="100"
      y2="80"
      stroke="#2563EB"
      strokeOpacity="0.88"
      strokeWidth="0.85"
    />
  </svg>
);
