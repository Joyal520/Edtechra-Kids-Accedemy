import type { TracePoint } from './letterTracingData';

export const GUIDE_TOP_Y = 20;
export const GUIDE_MID_Y = 50;
export const GUIDE_BASE_Y = 80;
export const GUIDE_DESCENDER_Y = 94;

const SHORT_LOWERCASE = new Set([
  'a', 'c', 'e', 'm', 'n', 'o', 'r', 's', 'u', 'v', 'w', 'x', 'z',
]);
const TALL_LOWERCASE = new Set(['b', 'd', 'f', 'h', 'k', 'l', 't']);
const DESCENDER_LOWERCASE = new Set(['g', 'j', 'p', 'q', 'y']);

function mapRange(val: number, inMin: number, inMax: number, outMin: number, outMax: number): number {
  if (Math.abs(inMax - inMin) < 0.001) return outMin;
  return outMin + ((val - inMin) / (inMax - inMin)) * (outMax - outMin);
}

/**
 * Aligns normalized 0..100 letter strokes to the exact 20% / 50% / 80% 3-line handwriting guide:
 * - Uppercase (A-Z) & tall lowercase (b, d, f, h, k, l, t): [20..80]
 * - Short lowercase (a, c, e, m, n, o, r, s, u, v, w, x, z): [50..80]
 * - Descending lowercase (g, j, p, q, y): main body [50..80], descender [80..94]
 */
export function alignStrokesToThreeLineGuide(
  glyph: string,
  strokes: TracePoint[][]
): TracePoint[][] {
  if (!strokes.length) return strokes;

  const allYs = strokes.flat().map((p) => p.y);
  if (!allYs.length) return strokes;

  const minY = Math.min(...allYs);
  const maxY = Math.max(...allYs);

  // Lowercase i: stem maps [38..82] -> [50..80], dot sits above middle line at ~38
  if (glyph === 'i') {
    const stemYs = strokes[0]?.map((p) => p.y) ?? [38, 82];
    const stemMin = Math.min(...stemYs);
    const stemMax = Math.max(...stemYs);
    return strokes.map((stroke, sIdx) =>
      stroke.map((pt) => ({
        x: pt.x,
        y: sIdx === 0 ? mapRange(pt.y, stemMin, stemMax, GUIDE_MID_Y, GUIDE_BASE_Y) : pt.y + 14,
      }))
    );
  }

  // Lowercase j: dot above middle line (~38), hook starts at 50 and descends to 94
  if (glyph === 'j') {
    const hookYs = strokes[0]?.map((p) => p.y) ?? [36, 88];
    const hookMin = Math.min(...hookYs);
    const hookMax = Math.max(...hookYs);
    return strokes.map((stroke, sIdx) =>
      stroke.map((pt) => ({
        x: pt.x,
        y:
          sIdx === 0
            ? mapRange(pt.y, hookMin, hookMax, GUIDE_MID_Y, GUIDE_DESCENDER_Y)
            : pt.y + 16,
      }))
    );
  }

  // Short lowercase: main body sits precisely between middle dashed line (50) and baseline (80)
  if (SHORT_LOWERCASE.has(glyph)) {
    return strokes.map((stroke) =>
      stroke.map((pt) => ({
        x: pt.x,
        y: mapRange(pt.y, minY, maxY, GUIDE_MID_Y, GUIDE_BASE_Y),
      }))
    );
  }

  // Descenders (g, p, q, y): main body [50..80], descender extends below baseline to 94
  if (DESCENDER_LOWERCASE.has(glyph)) {
    const bodyBottom = glyph === 'p' ? 68 : glyph === 'g' ? 66 : glyph === 'q' ? 72 : 64;
    return strokes.map((stroke) =>
      stroke.map((pt) => ({
        x: pt.x,
        y:
          pt.y <= bodyBottom
            ? mapRange(pt.y, minY, bodyBottom, GUIDE_MID_Y, GUIDE_BASE_Y)
            : mapRange(pt.y, bodyBottom, maxY, GUIDE_BASE_Y, GUIDE_DESCENDER_Y),
      }))
    );
  }

  // Tall lowercase ascenders (b, d, f, h, k, l, t): ascenders reach top line (20), sit on baseline (80)
  if (TALL_LOWERCASE.has(glyph)) {
    const kArmYs = glyph === 'k' ? strokes.slice(1).flat().map((p) => p.y) : [];
    const kArmMin = kArmYs.length ? Math.min(...kArmYs) : GUIDE_MID_Y;
    const kArmMax = kArmYs.length ? Math.max(...kArmYs) : GUIDE_BASE_Y;

    return strokes.map((stroke, sIdx) =>
      stroke.map((pt) => {
        // Keep both diagonal arms of k together inside middle dashed line (50) -> baseline (80)
        if (glyph === 'k' && sIdx > 0) {
          return {
            x: pt.x,
            y: mapRange(pt.y, kArmMin, kArmMax, GUIDE_MID_Y, GUIDE_BASE_Y),
          };
        }
        // Keep bowls of b, h aligned to middle dashed line (50) -> baseline (80)
        if ((glyph === 'b' || glyph === 'h') && sIdx > 0) {
          const bowlMin = Math.min(...stroke.map((p) => p.y));
          const bowlMax = Math.max(...stroke.map((p) => p.y));
          return {
            x: pt.x,
            y: mapRange(pt.y, bowlMin, bowlMax, GUIDE_MID_Y, GUIDE_BASE_Y),
          };
        }
        // Keep bowl of d aligned to middle dashed line (50) -> baseline (80)
        if (glyph === 'd' && sIdx === 0) {
          const bowlMin = Math.min(...stroke.map((p) => p.y));
          const bowlMax = Math.max(...stroke.map((p) => p.y));
          return {
            x: pt.x,
            y: mapRange(pt.y, bowlMin, bowlMax, GUIDE_MID_Y, GUIDE_BASE_Y),
          };
        }
        return {
          x: pt.x,
          y: mapRange(pt.y, minY, maxY, GUIDE_TOP_Y, GUIDE_BASE_Y),
        };
      })
    );
  }

  // Uppercase letters (A-Z) and digraphs: span top line (20) to baseline (80)
  return strokes.map((stroke) =>
    stroke.map((pt) => ({
      x: pt.x,
      y: mapRange(pt.y, minY, maxY, GUIDE_TOP_Y, GUIDE_BASE_Y),
    }))
  );
}

/**
 * Fallback canvas 3-line guide drawer for non-SVG contexts.
 */
export function drawHandwritingGuidelines(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  const topY = Math.round(height * 0.2) + 0.5;
  const midY = Math.round(height * 0.5) + 0.5;
  const baseY = Math.round(height * 0.8) + 0.5;

  ctx.save();

  ctx.strokeStyle = 'rgba(37, 99, 235, 0.65)';
  ctx.lineWidth = 2;
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(0, topY);
  ctx.lineTo(width, topY);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(239, 68, 68, 0.78)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 6]);
  ctx.beginPath();
  ctx.moveTo(0, midY);
  ctx.lineTo(width, midY);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(37, 99, 235, 0.88)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(0, baseY);
  ctx.lineTo(width, baseY);
  ctx.stroke();

  ctx.restore();
}
