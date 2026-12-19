import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lock, Play, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { audioEngine, updateTraceSoundFromPointer } from '../../audio/audioEngine';
import { LetterIntroductionPage } from '../tracing/LetterIntroductionPage';
import { HandwritingGuideSvg } from '../tracing/HandwritingGuideSvg';
import { alignStrokesToThreeLineGuide } from '../tracing/handwritingGuides';
import {
  canAdvanceFromTracingLetter,
  canSelectTracingCase,
} from '../tracing/tracingProgression';
import {
  getLetterTracingSpec,
  type LetterCaseFormSpec,
  type TracePoint,
} from '../tracing/letterTracingData';
import type { AlphabetLetterConfig } from './stage2Config';

export interface SynchronisedTracingCanvasProps {
  config: AlphabetLetterConfig;
  alreadyCompleted?: boolean;
  /** Persist individual case progress when resuming mid-letter */
  initialUpperCompleted?: boolean;
  initialLowerCompleted?: boolean;
  /** Automatically call onComplete when both forms finish (default true) */
  autoCompleteOnFinish?: boolean;
  /** Optional single-form override (e.g. for SATPIN individual form or custom grapheme) */
  singleForm?: {
    glyph: string;
    strokes: TracePoint[][];
    audio: string;
    formationCue?: string;
  };
  /** Optional label for the continue button (defaults to "Sound Check") */
  continueLabel?: string;
  /** Hide the bottom continue button (default true) */
  hideContinueButton?: boolean;
  /** Show dedicated Page 1 Letter Introduction before Page 2 (Capital) & Page 3 (Small) writing (default true when not singleForm) */
  showIntroFlow?: boolean;
  onComplete: (timeSpentMs: number) => void;
  onCaseComplete?: (caseType: 'upper' | 'lower') => void;
}

interface SampledPoint extends TracePoint {
  t: number; // 0..1 normalized arc length
  angle: number; // tangent angle in radians
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 0..1
  size: number;
  color: string;
}

interface TouchRipple {
  x: number;
  y: number;
  life: number; // 0..1
  maxRadius: number;
  color: string;
}

function catmullRom(p0: number, p1: number, p2: number, p3: number, u: number): number {
  const u2 = u * u;
  const u3 = u2 * u;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * u +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * u3)
  );
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgb(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number,
  alpha = 1
): string {
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(lerp(c1[0], c2[0], clamped));
  const g = Math.round(lerp(c1[1], c2[1], clamped));
  const b = Math.round(lerp(c1[2], c2[2], clamped));
  return alpha >= 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Smooth sub-sample interpolation along a resampled stroke at exact arc-length t in [0, 1].
 */
export function sampleStrokeAt(stroke: SampledPoint[], t: number): SampledPoint {
  if (stroke.length === 0) return { x: 50, y: 50, t: 0, angle: 0 };
  if (stroke.length === 1 || t <= 0) return stroke[0];
  if (t >= 1) return stroke[stroke.length - 1];

  const scaled = t * (stroke.length - 1);
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const a = stroke[idx];
  const b = stroke[Math.min(stroke.length - 1, idx + 1)];

  // Shortest-angle interpolation so the liquid droplet rotates smoothly around curves
  let dAngle = b.angle - a.angle;
  while (dAngle > Math.PI) dAngle -= Math.PI * 2;
  while (dAngle < -Math.PI) dAngle += Math.PI * 2;

  return {
    x: lerp(a.x, b.x, frac),
    y: lerp(a.y, b.y, frac),
    t,
    angle: a.angle + dAngle * frac,
  };
}

export function resampleStroke(points: TracePoint[], sampleCount = 140): SampledPoint[] {
  if (points.length < 2) return [];
  const dense: TracePoint[] = [];
  const subPerSeg = 14;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    for (let s = 0; s < subPerSeg; s++) {
      const u = s / subPerSeg;
      dense.push({
        x: catmullRom(p0.x, p1.x, p2.x, p3.x, u),
        y: catmullRom(p0.y, p1.y, p2.y, p3.y, u),
      });
    }
  }
  dense.push(points[points.length - 1]);

  const cumLen: number[] = [0];
  let total = 0;
  for (let i = 1; i < dense.length; i++) {
    total += Math.hypot(dense[i].x - dense[i - 1].x, dense[i].y - dense[i - 1].y);
    cumLen.push(total);
  }
  if (total === 0) return [];

  const result: SampledPoint[] = [];
  for (let s = 0; s <= sampleCount; s++) {
    const t = s / sampleCount;
    const targetDist = t * total;
    let segIdx = 0;
    while (segIdx < cumLen.length - 2 && cumLen[segIdx + 1] < targetDist) {
      segIdx++;
    }
    const segStart = cumLen[segIdx];
    const segEnd = cumLen[segIdx + 1];
    const ratio = segEnd > segStart ? (targetDist - segStart) / (segEnd - segStart) : 0;
    const p0 = dense[segIdx];
    const p1 = dense[segIdx + 1];
    const x = p0.x + (p1.x - p0.x) * ratio;
    const y = p0.y + (p1.y - p0.y) * ratio;
    const angle = Math.atan2(p1.y - p0.y, p1.x - p0.x);
    result.push({ x, y, t, angle });
  }
  return result;
}

// Liquid turquoise -> settled emerald-teal palette
const TURQUOISE_START: [number, number, number] = [6, 182, 212]; // #06B6D4
const TURQUOISE_MID: [number, number, number] = [20, 184, 166]; // #14B8A6
const TURQUOISE_TIP: [number, number, number] = [45, 212, 191]; // #2DD4BF
const SETTLED_START: [number, number, number] = [13, 148, 136]; // #0D9488
const SETTLED_END: [number, number, number] = [16, 185, 129]; // #10B981

export const SynchronisedTracingCanvas: React.FC<SynchronisedTracingCanvasProps> = ({
  config,
  alreadyCompleted = false,
  initialUpperCompleted = false,
  initialLowerCompleted = false,
  autoCompleteOnFinish = true,
  singleForm,
  showIntroFlow = true,
  onComplete,
  onCaseComplete,
}) => {
  const fullSpec = useMemo(
    () => getLetterTracingSpec(config.id || config.letter),
    [config.id, config.letter]
  );

  const forms = useMemo<{ key: 'upper' | 'lower'; spec: LetterCaseFormSpec }[]>(() => {
    if (singleForm) {
      return [
        {
          key: 'lower',
          spec: {
            glyph: singleForm.glyph,
            caseType: 'lower',
            strokes: singleForm.strokes,
            startPoint: singleForm.strokes[0]?.[0] ?? { x: 50, y: 50 },
            strokeCount: singleForm.strokes.length,
            strokeDirections: [],
            formationCue: singleForm.formationCue ?? '',
          },
        },
      ];
    }

    const upperStrokes =
      config.upperTracingStrokes ??
      fullSpec?.upperForm.strokes ??
      config.tracingStrokes;
    const lowerStrokes =
      config.tracingStrokes ??
      fullSpec?.lowerForm.strokes ??
      upperStrokes;

    return [
      {
        key: 'upper',
        spec: {
          glyph: config.upper,
          caseType: 'upper',
          strokes: upperStrokes,
          startPoint: upperStrokes[0]?.[0] ?? { x: 50, y: 20 },
          strokeCount: upperStrokes.length,
          strokeDirections: fullSpec?.upperForm.strokeDirections ?? [],
          formationCue: fullSpec?.upperForm.formationCue ?? '',
        },
      },
      {
        key: 'lower',
        spec: {
          glyph: config.letter,
          caseType: 'lower',
          strokes: lowerStrokes,
          startPoint: lowerStrokes[0]?.[0] ?? { x: 50, y: 35 },
          strokeCount: lowerStrokes.length,
          strokeDirections: fullSpec?.lowerForm.strokeDirections ?? [],
          formationCue: fullSpec?.lowerForm.formationCue ?? '',
        },
      },
    ];
  }, [config, fullSpec, singleForm]);

  const shouldResumeLower =
    !singleForm && initialUpperCompleted && !initialLowerCompleted && !alreadyCompleted;

  const [activeCaseIdx, setActiveCaseIdx] = useState(() => (shouldResumeLower ? 1 : 0));
  const [completedCases, setCompletedCases] = useState<Record<string, boolean>>(() => ({
    upper: Boolean(alreadyCompleted || initialUpperCompleted),
    lower: Boolean(alreadyCompleted || initialLowerCompleted),
  }));
  const [strokeIndex, setStrokeIndex] = useState(0);
  const [letterDone, setLetterDone] = useState(false);
  const hasIntroFlow = !singleForm && showIntroFlow;
  const [flowStage, setFlowStage] = useState<'intro' | 'write'>(() =>
    !hasIntroFlow || shouldResumeLower ? 'write' : 'intro'
  );
  const [hintMessage, setHintMessage] = useState<string | null>(null);
  const [asmrSoundOn, setAsmrSoundOn] = useState(true);
  const cancelPromptRef = useRef<(() => void) | null>(null);
  const demoActiveRef = useRef(true);
  const demoProgressRef = useRef(0);

  const playWritingInstruction = useCallback(
    (caseIdx: number) => {
      cancelPromptRef.current?.();
      const kind = caseIdx === 0 && forms.length > 1 ? 'write-upper' : 'write-lower';
      cancelPromptRef.current = audioEngine.speakWritingPrompt(
        kind,
        config.upper,
        config.letter
      );
    },
    [config.upper, config.letter, forms.length]
  );

  // Play the Page 2 or Page 3 writing prompt when entering write stage or switching case
  useEffect(() => {
    if (flowStage !== 'write') return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      await audioEngine.loadManifest();
      if (cancelled) return;
      playWritingInstruction(activeCaseIdx);
    }, 180);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      cancelPromptRef.current?.();
      cancelPromptRef.current = null;
    };
  }, [flowStage, activeCaseIdx, config.id, playWritingInstruction]);

  const activeForm = forms[activeCaseIdx] ?? forms[0];
  const sampledStrokes = useMemo(
    () =>
      alignStrokesToThreeLineGuide(activeForm.spec.glyph, activeForm.spec.strokes).map((s) =>
        resampleStroke(s, 140)
      ),
    [activeForm]
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDraggingRef = useRef(false);
  const strokeStartedRef = useRef(false);
  // Strict finger-controlled target progress (0..1); NEVER advances on a timer
  const targetProgressRef = useRef(0);
  // Smoothly interpolated visual liquid progress chasing targetProgressRef
  const displayProgressRef = useRef(0);
  // Smoothed liquid flow speed for organic droplet stretch at the leading edge
  const flowVelocityRef = useRef(0);
  const strokeIndexRef = useRef(0);
  const letterDoneRef = useRef(false);
  const offPathRef = useRef(false);
  const offPathSinceRef = useRef<number | null>(null);
  const startPromptRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const startTimeRef = useRef(Date.now());
  const rafRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);

  // Per-stroke smooth settle transition (0 = fresh turquoise glow, 1 = calm settled emerald-teal)
  const strokeSettleRef = useRef<number[]>([]);
  // Sequential liquid light wave across the completed letter (0 -> 1.3)
  const completionWaveRef = useRef<number>(0);
  const sparklesRef = useRef<SparkleParticle[]>([]);
  const ripplesRef = useRef<TouchRipple[]>([]);
  const autoAdvanceTimerRef = useRef<number | null>(null);

  const resetActiveFormState = useCallback(() => {
    strokeIndexRef.current = 0;
    targetProgressRef.current = 0;
    displayProgressRef.current = 0;
    flowVelocityRef.current = 0;
    strokeStartedRef.current = false;
    letterDoneRef.current = false;
    offPathRef.current = false;
    offPathSinceRef.current = null;
    startPromptRef.current = false;
    isDraggingRef.current = false;
    strokeSettleRef.current = [];
    completionWaveRef.current = 0;
    sparklesRef.current = [];
    ripplesRef.current = [];
    demoProgressRef.current = 0;
    demoActiveRef.current = true;
    setStrokeIndex(0);
    setLetterDone(false);
    setHintMessage(null);
    audioEngine.stopTraceBrushSound();
  }, []);

  // Reset when letter/config changes
  useEffect(() => {
    void audioEngine.preloadTraceBrushSound();
    startTimeRef.current = Date.now();
    const resumeLower =
      !singleForm && initialUpperCompleted && !initialLowerCompleted && !alreadyCompleted;
    setFlowStage(!hasIntroFlow || resumeLower ? 'write' : 'intro');
    setActiveCaseIdx(resumeLower ? 1 : 0);
    setCompletedCases({
      upper: Boolean(alreadyCompleted || initialUpperCompleted),
      lower: Boolean(alreadyCompleted || initialLowerCompleted),
    });
    resetActiveFormState();
    return () => {
      audioEngine.stopTraceBrushSound();
      if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
    };
  }, [config.id, singleForm?.glyph, hasIntroFlow, resetActiveFormState]);

  const spawnRipple = (x: number, y: number, color: string, maxRadius = 26) => {
    if (ripplesRef.current.length > 6) ripplesRef.current.shift();
    ripplesRef.current.push({ x, y, life: 1, maxRadius, color });
  };

  const spawnSparkles = (x: number, y: number, count = 8, color = '#2DD4BF') => {
    const colors = [color, '#5EEAD4', '#FDE68A', '#34D399'];
    for (let i = 0; i < count; i++) {
      if (sparklesRef.current.length >= 24) break;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 0.22 + Math.random() * 0.45;
      sparklesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        size: 2.0 + Math.random() * 2.0,
        color: colors[i % colors.length],
      });
    }
  };

  const drawFrame = useCallback(
    (nowMs: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dt =
        lastFrameTimeRef.current > 0
          ? Math.min(0.05, Math.max(0.001, (nowMs - lastFrameTimeRef.current) / 1000))
          : 0.016;
      lastFrameTimeRef.current = nowMs;

      // 1. Update smooth liquid follow-through (chases finger-controlled targetProgressRef)
      const prevDisplay = displayProgressRef.current;
      const target = targetProgressRef.current;
      const smoothing = 1 - Math.exp(-22 * dt);
      let nextDisplay = prevDisplay + (target - prevDisplay) * smoothing;
      if (Math.abs(target - nextDisplay) < 0.0008) {
        nextDisplay = target;
      }
      displayProgressRef.current = nextDisplay;

      // Instantaneous liquid flow speed for droplet stretch
      const instVel = Math.abs(nextDisplay - prevDisplay) / dt;
      flowVelocityRef.current =
        flowVelocityRef.current + (instVel - flowVelocityRef.current) * (1 - Math.exp(-12 * dt));

      // Gentle liquid settle progress for completed strokes
      for (let i = 0; i < strokeSettleRef.current.length; i++) {
        if (strokeSettleRef.current[i] < 1) {
          strokeSettleRef.current[i] = Math.min(1, strokeSettleRef.current[i] + dt * 1.85);
        }
      }

      // Completion liquid ripple wave across the letter
      if (letterDoneRef.current && completionWaveRef.current < 1.35) {
        completionWaveRef.current = Math.min(1.35, completionWaveRef.current + dt * 1.15);
      }

      // Ghost stroke demonstration animation when waiting for the learner to start a stroke
      if (
        !letterDoneRef.current &&
        !strokeStartedRef.current &&
        targetProgressRef.current < 0.01 &&
        demoActiveRef.current
      ) {
        demoProgressRef.current += dt * 0.62;
        if (demoProgressRef.current > 1.28) {
          demoProgressRef.current = 0;
        }
      }

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, rect.width, rect.height);

      const toPx = (pt: TracePoint) => ({
        x: (pt.x / 100) * rect.width,
        y: (pt.y / 100) * rect.height,
      });
      const strokePxWidth = Math.max(18, rect.width * 0.072);
      const timeSec = nowMs * 0.001;

      // Guide tracks for all strokes (3-line handwriting guide is rendered via SVG overlay)
      for (let sIdx = 0; sIdx < sampledStrokes.length; sIdx++) {
        const stroke = sampledStrokes[sIdx];
        if (stroke.length < 2) continue;
        const isCurrent = sIdx === strokeIndexRef.current && !letterDoneRef.current;
        ctx.save();
        ctx.strokeStyle = isCurrent ? '#E0F2FE' : '#E2E8F0';
        ctx.lineWidth = strokePxWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        const first = toPx(stroke[0]);
        ctx.moveTo(first.x, first.y);
        for (let i = 1; i < stroke.length; i++) {
          const p = toPx(stroke[i]);
          ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Subtle dashed inner centerline
        ctx.strokeStyle = isCurrent ? '#7DD3FC' : '#94A3B8';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 7]);
        ctx.stroke();
        ctx.restore();
      }

      // Helper: build continuous path up to exact sub-sample progress t
      const traceSubPath = (stroke: SampledPoint[], maxT: number) => {
        const tip = sampleStrokeAt(stroke, maxT);
        const lastIdx = Math.min(stroke.length - 1, Math.floor(maxT * (stroke.length - 1)));
        const p0 = toPx(stroke[0]);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        for (let i = 1; i <= lastIdx; i++) {
          const p = toPx(stroke[i]);
          ctx.lineTo(p.x, p.y);
        }
        const tipPx = toPx(tip);
        ctx.lineTo(tipPx.x, tipPx.y);
        return { p0, tip, tipPx };
      };

      // Lightweight 3-layer liquid ink renderer (no heavy shadowBlur -> smooth 60 FPS on mobile)
      const drawLiquidInkStroke = (
        stroke: SampledPoint[],
        maxT: number,
        settle: number, // 0 = active glowing turquoise, 1 = calm settled emerald-teal
        wavePos = -1 // 0..1 wave crest travelling across stroke on letter completion
      ) => {
        if (stroke.length < 2 || maxT <= 0.002) return;
        const { p0, tipPx } = traceSubPath(stroke, maxT);

        // Layer 1: Soft outer liquid glow halo (fades gently as stroke settles)
        const haloAlpha = lerp(0.24, 0.09, settle);
        const haloWidth = strokePxWidth * lerp(1.38, 1.18, settle);
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = lerpRgb(TURQUOISE_MID, SETTLED_END, settle, haloAlpha);
        ctx.lineWidth = haloWidth;
        ctx.stroke();

        // Layer 2: Main rich turquoise-to-aqua liquid ink gradient
        const grad = ctx.createLinearGradient(p0.x, p0.y, tipPx.x, tipPx.y);
        grad.addColorStop(0, lerpRgb(TURQUOISE_START, SETTLED_START, settle));
        grad.addColorStop(0.55, lerpRgb(TURQUOISE_MID, SETTLED_END, settle));
        grad.addColorStop(1, lerpRgb(TURQUOISE_TIP, SETTLED_END, settle));
        ctx.strokeStyle = grad;
        ctx.lineWidth = strokePxWidth;
        ctx.stroke();

        // Layer 3: Offset glossy specular inner highlight
        ctx.save();
        ctx.translate(-strokePxWidth * 0.11, -strokePxWidth * 0.11);
        ctx.strokeStyle = `rgba(255, 255, 255, ${lerp(0.42, 0.26, settle)})`;
        ctx.lineWidth = strokePxWidth * 0.24;
        ctx.stroke();
        ctx.restore();

        // Optional liquid light wave crest on letter completion
        if (wavePos >= 0 && wavePos <= 1) {
          const wp = toPx(sampleStrokeAt(stroke, wavePos));
          const waveRadius = strokePxWidth * 0.9;
          const waveGrad = ctx.createRadialGradient(wp.x, wp.y, 1, wp.x, wp.y, waveRadius);
          waveGrad.addColorStop(0, 'rgba(255, 255, 255, 0.82)');
          waveGrad.addColorStop(0.45, 'rgba(94, 234, 212, 0.45)');
          waveGrad.addColorStop(1, 'rgba(45, 212, 191, 0)');
          ctx.fillStyle = waveGrad;
          ctx.beginPath();
          ctx.arc(wp.x, wp.y, waveRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      };

      // 2. Render completed strokes with smooth settle transition & completion wave
      const totalStrokes = sampledStrokes.length;
      for (let sIdx = 0; sIdx < totalStrokes; sIdx++) {
        if (letterDoneRef.current || sIdx < strokeIndexRef.current) {
          const settle = strokeSettleRef.current[sIdx] ?? 1;
          let wavePos = -1;
          if (letterDoneRef.current && completionWaveRef.current < 1.35) {
            const slice = 1 / Math.max(1, totalStrokes);
            const localWave = (completionWaveRef.current - sIdx * slice * 0.85) / (slice * 1.15);
            if (localWave >= 0 && localWave <= 1) {
              wavePos = localWave;
            }
          }
          drawLiquidInkStroke(sampledStrokes[sIdx], 1, settle, wavePos);
        }
      }

      // 3. Render active stroke + ghost demo guide + fluid liquid droplet at the leading edge
      const curStroke = sampledStrokes[strokeIndexRef.current];
      if (!letterDoneRef.current && curStroke && curStroke.length > 1) {
        const dispProg = displayProgressRef.current;

        // Animated ghost tracing demonstration before the child starts drawing this stroke
        if (dispProg < 0.01 && !strokeStartedRef.current && demoActiveRef.current) {
          const dT = Math.min(1, demoProgressRef.current);
          if (dT > 0.02) {
            const { tipPx: dTipPx } = traceSubPath(curStroke, dT);
            ctx.save();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.strokeStyle = 'rgba(20, 184, 166, 0.24)';
            ctx.lineWidth = strokePxWidth * 0.62;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(dTipPx.x, dTipPx.y, strokePxWidth * 0.34, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(13, 148, 136, 0.72)';
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.stroke();
            ctx.restore();
          }
        }

        if (dispProg > 0.002) {
          drawLiquidInkStroke(curStroke, dispProg, 0);
        }

        const tip = sampleStrokeAt(curStroke, dispProg);
        const tipPx = toPx(tip);
        const isOff = offPathRef.current;
        const isStartPrompt = startPromptRef.current;
        const isIdleAtStart = dispProg < 0.005;

        ctx.save();
        ctx.translate(tipPx.x, tipPx.y);

        // Organic pulsing glow ring around the liquid droplet
        const pulse = 0.5 + 0.5 * Math.sin(timeSec * (isOff || isStartPrompt ? 7.5 : 3.8));
        const baseRadius = Math.max(13, strokePxWidth * 0.58);
        const haloR = baseRadius * (isOff || isStartPrompt ? 1.85 + pulse * 0.35 : 1.48 + pulse * 0.25);

        ctx.beginPath();
        ctx.arc(0, 0, haloR, 0, Math.PI * 2);
        ctx.fillStyle = isOff
          ? `rgba(245, 158, 11, ${0.18 + pulse * 0.14})`
          : `rgba(20, 184, 166, ${0.16 + pulse * 0.14})`;
        ctx.fill();

        // Moving liquid droplet / teardrop meniscus aligned to stroke tangent
        ctx.save();
        ctx.rotate(tip.angle);

        const stretch = isIdleAtStart
          ? 0.04 * pulse
          : Math.min(0.28, flowVelocityRef.current * 0.14);
        const scaleX = 1 + stretch + (isIdleAtStart ? 0.05 * pulse : 0);
        const scaleY = 1 - stretch * 0.32 + (isIdleAtStart ? 0.05 * pulse : 0);
        ctx.scale(scaleX, scaleY);

        // Glossy liquid droplet body
        const dropGrad = ctx.createRadialGradient(
          -baseRadius * 0.28,
          -baseRadius * 0.28,
          baseRadius * 0.1,
          0,
          0,
          baseRadius * 1.15
        );
        if (isOff) {
          dropGrad.addColorStop(0, '#FDE68A');
          dropGrad.addColorStop(0.45, '#F59E0B');
          dropGrad.addColorStop(1, '#D97706');
        } else {
          dropGrad.addColorStop(0, '#CCFBF1');
          dropGrad.addColorStop(0.4, '#2DD4BF');
          dropGrad.addColorStop(1, '#0D9488');
        }

        ctx.beginPath();
        ctx.arc(0, 0, baseRadius, 0, Math.PI * 2);
        ctx.fillStyle = dropGrad;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.stroke();

        // Crisp wet specular glint inside the droplet
        if (!isIdleAtStart) {
          ctx.beginPath();
          ctx.ellipse(
            -baseRadius * 0.24,
            -baseRadius * 0.28,
            baseRadius * 0.28,
            baseRadius * 0.14,
            -0.5,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
          ctx.fill();
        }
        ctx.restore();

        // Stroke number badge on the starting droplet before tracing begins
        if (isIdleAtStart) {
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '800 12px Plus Jakarta Sans, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(strokeIndexRef.current + 1), 0, 0.5);
        }

        // Animated directional indicator gently bobbing forward along the stroke tangent
        const arrowBob = Math.sin(timeSec * 4.5) * 2.5;
        ctx.save();
        ctx.rotate(tip.angle);
        ctx.translate(baseRadius + 7 + arrowBob, 0);
        ctx.beginPath();
        ctx.moveTo(0, -5);
        ctx.lineTo(9, 0);
        ctx.lineTo(0, 5);
        ctx.closePath();
        ctx.fillStyle = isOff ? '#F59E0B' : '#0D9488';
        ctx.fill();
        ctx.restore();

        ctx.restore();
      }

      // 4. Touch & settle ripples
      if (ripplesRef.current.length > 0) {
        const nextRipples: TouchRipple[] = [];
        for (const r of ripplesRef.current) {
          const px = toPx(r);
          const radius = 10 + (1 - r.life) * r.maxRadius;
          ctx.save();
          ctx.strokeStyle = r.color;
          ctx.globalAlpha = Math.max(0, r.life * 0.55);
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(px.x, px.y, radius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          const nextLife = r.life - dt * 2.4;
          if (nextLife > 0) {
            nextRipples.push({ ...r, life: nextLife });
          }
        }
        ripplesRef.current = nextRipples;
      }

      // 5. Lightweight sparkle particles (max 24, brief life)
      if (sparklesRef.current.length > 0) {
        const nextSparkles: SparkleParticle[] = [];
        for (const sp of sparklesRef.current) {
          const px = toPx(sp);
          ctx.save();
          ctx.globalAlpha = Math.max(0, sp.life);
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(px.x, px.y, sp.size * sp.life, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          const nextLife = sp.life - dt * 2.1;
          if (nextLife > 0) {
            nextSparkles.push({
              ...sp,
              x: sp.x + sp.vx * (dt * 60),
              y: sp.y + sp.vy * (dt * 60),
              life: nextLife,
            });
          }
        }
        sparklesRef.current = nextSparkles;
      }

      ctx.restore();
    },
    [sampledStrokes]
  );

  // Clean 60 FPS animation loop (pauses cleanly on unmount)
  useEffect(() => {
    let active = true;
    lastFrameTimeRef.current = 0;

    const tick = (nowMs: number) => {
      if (!active) return;
      drawFrame(nowMs);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    const handleResize = () => drawFrame(performance.now());
    window.addEventListener('resize', handleResize);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && canvasRef.current) {
      ro = new ResizeObserver(() => drawFrame(performance.now()));
      ro.observe(canvasRef.current);
    }

    return () => {
      active = false;
      window.removeEventListener('resize', handleResize);
      ro?.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [drawFrame]);

  const toNormPoint = (clientX: number, clientY: number): TracePoint | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
    };
  };

  const handleTraceInput = (pt: TracePoint, isStartEvent: boolean) => {
    if (letterDoneRef.current) return;
    const curStroke = sampledStrokes[strokeIndexRef.current];
    if (!curStroke || curStroke.length === 0) return;

    // Require starting near the starting liquid droplet (dot 1, 2, ...) before advancing
    if (!strokeStartedRef.current) {
      const distToStart = Math.hypot(pt.x - curStroke[0].x, pt.y - curStroke[0].y);
      if (distToStart <= 17) {
        cancelPromptRef.current?.();
        strokeStartedRef.current = true;
        startPromptRef.current = false;
        offPathRef.current = false;
        offPathSinceRef.current = null;
        setHintMessage(null);
        spawnRipple(curStroke[0].x, curStroke[0].y, '#14B8A6', 24);
        if (asmrSoundOn) audioEngine.startTraceSound();
        lastPointerRef.current = { x: pt.x, y: pt.y, time: performance.now() };
      } else {
        if (isStartEvent) {
          startPromptRef.current = true;
          spawnRipple(curStroke[0].x, curStroke[0].y, '#0D9488', 28);
          setHintMessage(`Start at dot ${strokeIndexRef.current + 1}`);
        }
        return;
      }
    }

    // Calculate pointer speed for tactile tracing audio
    const now = updateTraceSoundFromPointer(lastPointerRef, pt.x, pt.y, asmrSoundOn);

    const curProg = targetProgressRef.current;
    // Strict forward window: liquid NEVER jumps ahead of the child's finger/mouse
    const startIdx = Math.floor(curProg * (curStroke.length - 1));
    const endIdx = Math.min(curStroke.length - 1, startIdx + 14);

    let bestDist = Infinity;
    let bestT = curProg;
    for (let i = startIdx; i <= endIdx; i++) {
      const d = Math.hypot(pt.x - curStroke[i].x, pt.y - curStroke[i].y);
      if (d < bestDist) {
        bestDist = d;
        bestT = curStroke[i].t;
      }
    }

    if (bestDist <= 14.5) {
      if (offPathRef.current) {
        offPathRef.current = false;
        offPathSinceRef.current = null;
        setHintMessage(null);
      }
      if (bestT > targetProgressRef.current) {
        targetProgressRef.current = bestT;
      }

      // Stroke completion threshold (95% along stroke)
      if (targetProgressRef.current >= 0.95) {
        const endPt = curStroke[curStroke.length - 1];
        const completedStrokeIdx = strokeIndexRef.current;
        strokeSettleRef.current[completedStrokeIdx] = 0;
        spawnRipple(endPt.x, endPt.y, '#14B8A6', 24);
        spawnSparkles(endPt.x, endPt.y, 7, '#2DD4BF');

        if (completedStrokeIdx + 1 < sampledStrokes.length) {
          strokeIndexRef.current += 1;
          targetProgressRef.current = 0;
          displayProgressRef.current = 0;
          flowVelocityRef.current = 0;
          strokeStartedRef.current = false;
          isDraggingRef.current = false;
          demoProgressRef.current = 0;
          demoActiveRef.current = true;
          setStrokeIndex(strokeIndexRef.current);
          if (asmrSoundOn) audioEngine.playStrokeCompleteSound(completedStrokeIdx);
        } else {
          targetProgressRef.current = 1;
          displayProgressRef.current = 1;
          letterDoneRef.current = true;
          completionWaveRef.current = 0;
          strokeStartedRef.current = false;
          isDraggingRef.current = false;
          demoActiveRef.current = false;
          setLetterDone(true);
          spawnRipple(50, 50, '#10B981', 38);
          spawnSparkles(50, 50, 12, '#2DD4BF');
          if (asmrSoundOn) audioEngine.playLetterCompleteSparkle();

          const finishedKey = activeForm.key;
          const nextCompleted = { ...completedCases, [finishedKey]: true };
          setCompletedCases(nextCompleted);
          onCaseComplete?.(finishedKey);

          // Smoothly advance from Capital (Page 2) -> Small (Page 3)
          if (forms.length > 1 && activeCaseIdx === 0) {
            audioEngine.playEncouragement('correct', { cooldownMs: 0, delayMs: 180 });
            if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
            autoAdvanceTimerRef.current = window.setTimeout(() => {
              setActiveCaseIdx(1);
              resetActiveFormState();
            }, 1500);
          } else {
            cancelPromptRef.current = audioEngine.speakWritingPrompt(
              'finished',
              config.upper,
              config.letter
            );
            if (
              autoCompleteOnFinish &&
              forms.every((f) => nextCompleted[f.key] || f.key === finishedKey)
            ) {
              if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
              autoAdvanceTimerRef.current = window.setTimeout(() => {
                onComplete(Date.now() - startTimeRef.current);
              }, 900);
            }
          }
        }
      }
    } else if (bestDist > 16.5) {
      audioEngine.stopTraceBrushSound();
      if (!offPathRef.current) {
        offPathRef.current = true;
        offPathSinceRef.current = now;
        setHintMessage('Follow the droplet');
      } else if (
        bestDist > 26 &&
        offPathSinceRef.current !== null &&
        now - offPathSinceRef.current > 450 &&
        targetProgressRef.current > 0.06
      ) {
        // Gentle liquid recoil nudge (never harshly erases the stroke)
        targetProgressRef.current = Math.max(0, targetProgressRef.current - 0.035);
        offPathSinceRef.current = now;
        const tip = sampleStrokeAt(curStroke, targetProgressRef.current);
        spawnRipple(tip.x, tip.y, '#F59E0B', 20);
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (letterDoneRef.current) return;
    demoActiveRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDraggingRef.current = true;
    const pt = toNormPoint(e.clientX, e.clientY);
    if (pt) handleTraceInput(pt, true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current || letterDoneRef.current) return;
    const pt = toNormPoint(e.clientX, e.clientY);
    if (pt) handleTraceInput(pt, false);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    lastPointerRef.current = null;
    offPathSinceRef.current = null;
    audioEngine.stopTraceBrushSound();
  };

  const upperCompleted = Boolean(
    completedCases['upper'] || (activeCaseIdx === 0 && letterDone) || alreadyCompleted
  );
  const lowerCompleted = Boolean(
    completedCases['lower'] || (activeCaseIdx === 1 && letterDone) || alreadyCompleted
  );

  const handleSelectCase = (idx: number) => {
    if (!canSelectTracingCase(idx, upperCompleted)) {
      setHintMessage(`Trace Capital ${config.upper} first`);
      return;
    }
    cancelPromptRef.current?.();
    if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
    setActiveCaseIdx(idx);
    resetActiveFormState();
  };

  const handleReset = () => {
    if (autoAdvanceTimerRef.current) window.clearTimeout(autoAdvanceTimerRef.current);
    resetActiveFormState();
  };

  const handleReplayDemo = () => {
    if (letterDoneRef.current) return;
    demoProgressRef.current = 0;
    demoActiveRef.current = true;
  };

  if (flowStage === 'intro' && hasIntroFlow) {
    return (
      <LetterIntroductionPage
        upper={config.upper}
        lower={config.letter}
        soundLabel={config.sound}
        audio={config.audio}
        onStartWriting={() => {
          setActiveCaseIdx(0);
          resetActiveFormState();
          setFlowStage('write');
        }}
      />
    );
  }

  return (
    <div className="w-full max-w-[520px] mx-auto rounded-[32px] bg-white/85 backdrop-blur-md border border-white/90 shadow-[0_20px_50px_rgba(23,37,84,0.12)] px-4 py-5 sm:px-8 sm:py-6 flex flex-col items-center gap-4">
      {/* Header Controls + Capital / Small Page Pills */}
      <div className="flex items-center justify-between w-full max-w-[380px] gap-2 flex-wrap">
        <div className="flex items-center gap-1.5">
          {hasIntroFlow && (
            <button
              type="button"
              onClick={() => {
                cancelPromptRef.current?.();
                setFlowStage('intro');
              }}
              className="px-2.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs transition"
            >
              Intro
            </button>
          )}
          <button
            type="button"
            onClick={() => playWritingInstruction(activeCaseIdx)}
            aria-label="Replay writing instruction"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-amber-400 hover:bg-amber-300 active:scale-95 text-slate-900 font-extrabold text-xs sm:text-sm shadow-sm transition"
          >
            <Volume2 className="w-4 h-4" />
            <span>Guide</span>
          </button>
          {!letterDone && (
            <button
              type="button"
              onClick={handleReplayDemo}
              aria-label="Watch stroke demonstration"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold text-xs transition"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Watch</span>
            </button>
          )}
        </div>

        {forms.length > 1 && (
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-100 border border-slate-200">
            {forms.map((f, idx) => {
              const isCurrent = idx === activeCaseIdx;
              const isDone = Boolean(completedCases[f.key]);
              const isUnlocked = canSelectTracingCase(idx, upperCompleted);
              return (
                <button
                  key={f.key}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => handleSelectCase(idx)}
                  aria-label={`Trace ${f.key === 'upper' ? 'capital' : 'small'} ${f.spec.glyph}${!isUnlocked ? ' (locked)' : ''}`}
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold transition ${
                    isCurrent
                      ? 'bg-teal-500 text-white shadow-sm'
                      : isDone
                        ? 'bg-emerald-100 text-emerald-800'
                        : isUnlocked
                          ? 'text-slate-600 hover:bg-slate-200/70'
                          : 'text-slate-400 opacity-60 cursor-not-allowed'
                  }`}
                >
                  <span>{f.spec.glyph}</span>
                  {isDone ? (
                    <Check className="w-3 h-3 stroke-[3]" />
                  ) : !isUnlocked ? (
                    <Lock className="w-3 h-3" />
                  ) : null}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              cancelPromptRef.current?.();
              audioEngine.speakPhoneme(config.audio);
            }}
            aria-label={`Hear phoneme sound ${config.sound}`}
            className="px-2.5 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100 text-teal-800 font-extrabold text-xs transition"
          >
            {config.sound}
          </button>
          <button
            type="button"
            onClick={() => {
              const next = !asmrSoundOn;
              setAsmrSoundOn(next);
              if (!next) audioEngine.stopTraceBrushSound();
            }}
            aria-label={asmrSoundOn ? 'Mute tracing sound' : 'Enable tracing sound'}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"
          >
            {asmrSoundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{letterDone ? 'Again' : 'Clear'}</span>
          </button>
        </div>
      </div>

      {/* Formation Cue */}
      <div className="text-center">
        <span className="inline-block px-3 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs font-extrabold">
          {forms.length > 1
            ? `${activeForm.key === 'upper' ? 'Uppercase' : 'Lowercase'} ${activeForm.spec.glyph} · Stroke ${Math.min(strokeIndex + 1, activeForm.spec.strokeCount)} of ${activeForm.spec.strokeCount}`
            : `Trace ${activeForm.spec.glyph} · Stroke ${Math.min(strokeIndex + 1, activeForm.spec.strokeCount)} of ${activeForm.spec.strokeCount}`}
        </span>
        {activeForm.spec.formationCue && (
          <p className="mt-1 text-xs font-semibold text-slate-500">{activeForm.spec.formationCue}</p>
        )}
      </div>

      {/* White Handwriting Canvas Pad with Exact 3-Line SVG Guidelines */}
      <div
        className={`relative w-full max-w-[340px] sm:max-w-[360px] aspect-square rounded-[2rem] border-4 bg-white overflow-hidden transition-all duration-300 select-none ${
          letterDone
            ? 'border-emerald-400 scale-[1.01]'
            : hintMessage
              ? 'border-amber-300'
              : 'border-sky-200'
        }`}
      >
        <HandwritingGuideSvg className="z-20" />
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 w-full h-full touch-none cursor-crosshair rounded-[1.75rem]"
          aria-label={`Draw letter ${activeForm.spec.glyph}`}
        />

        {hintMessage && !letterDone && (
          <div className="pointer-events-none absolute bottom-3 inset-x-0 flex justify-center">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-bold text-xs shadow-sm">
              {hintMessage}
            </span>
          </div>
        )}

        {letterDone && (
          <div className="pointer-events-none absolute top-3 inset-x-0 flex justify-center">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-500 text-white font-extrabold text-sm shadow-md animate-pop-in">
              <Sparkles className="w-4 h-4" />
              {forms.length > 1 && activeCaseIdx === 0 && !completedCases['lower']
                ? `Great ${activeForm.spec.glyph}! Next: ${forms[1].spec.glyph}`
                : 'Great tracing!'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
