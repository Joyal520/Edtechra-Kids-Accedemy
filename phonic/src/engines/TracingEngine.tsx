import React, { useEffect, useRef, useState } from 'react';
import { Check, Eraser, Shield, Sparkles } from 'lucide-react';
import { AudioButton } from '../components/ui';
import { audioEngine, updateTraceSoundFromPointer, type TracePointerSample } from '../audio/audioEngine';
import { isSingleLetter } from '../audio/phonemeMap';
import { SynchronisedTracingCanvas } from '../components/stage2/SynchronisedTracingCanvas';
import { getLetterTracingSpec } from '../components/tracing/letterTracingData';
import { HandwritingGuideSvg } from '../components/tracing/HandwritingGuideSvg';
import type { TracingConfig } from './types';

interface TracingEngineProps {
  config: TracingConfig;
  onComplete?: (modeUsed: 'guardrail' | 'freehand') => void;
}

const INK_COLORS = [
  { hex: '#14213D', label: 'Navy' },
  { hex: '#0F766E', label: 'Teal' },
  { hex: '#2B5B84', label: 'Slate Blue' },
  { hex: '#B45309', label: 'Terracotta' },
];

export const TracingEngine: React.FC<TracingEngineProps> = ({ config, onComplete }) => {
  const { letter, writeCue } = config;
  const spec = getLetterTracingSpec(letter);

  if (spec) {
    return (
      <div className="rounded-2xl border border-[#E2DDD5] bg-white p-4 shadow-xs space-y-2">
        {writeCue && (
          <p className="text-xs font-semibold text-[#475569] text-center">
            Formation cue: <span className="text-[#14213D]">{writeCue}</span>
          </p>
        )}
        <SynchronisedTracingCanvas
          config={{
            id: spec.id,
            letter: spec.lower,
            upper: spec.upper,
            sound: `/${spec.audio}/`,
            audio: spec.audio,
            distractors: [],
            extraDistractors: [],
            tracingStrokes: spec.lowerForm.strokes,
            upperTracingStrokes: spec.upperForm.strokes,
          }}
          showIntroFlow={false}
          hideContinueButton
          autoCompleteOnFinish
          onComplete={() => onComplete?.('guardrail')}
        />
      </div>
    );
  }

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastPointerRef = useRef<TracePointerSample | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [strokePoints, setStrokePoints] = useState(0);
  const [color, setColor] = useState(INK_COLORS[0].hex);
  const [done, setDone] = useState(false);
  const [mode, setMode] = useState<'guardrail' | 'freehand'>(config.initialMode ?? 'guardrail');
  const [resetCount, setResetCount] = useState(0);

  const drawGuide = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    traceMode: 'guardrail' | 'freehand'
  ) => {
    ctx.clearRect(0, 0, w, h);
    ctx.save();

    // Clean handwriting baselines
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.save();

    const fontSize = letter.length > 2 ? 96 : letter.length === 2 ? 124 : 168;
    ctx.font = `700 ${fontSize}px Andika, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const baseY = h * 0.8;

    if (traceMode === 'guardrail') {
      ctx.fillStyle = '#EAE6DF';
      ctx.fillText(letter, w / 2, baseY);
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.strokeText(letter, w / 2, baseY);
      ctx.setLineDash([]);
      // Start point indicator (1)
      ctx.fillStyle = '#0F766E';
      ctx.beginPath();
      ctx.arc(w / 2 - 22, h * 0.34, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 10px Plus Jakarta Sans, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText('1', w / 2 - 22, h * 0.34 + 0.5);
    } else {
      ctx.fillStyle = '#F3EFE9';
      ctx.fillText(letter, w / 2, baseY);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.strokeText(letter, w / 2, baseY);
    }

    ctx.restore();
  };

  useEffect(() => {
    void audioEngine.preloadTraceBrushSound();
    return () => {
      audioEngine.stopTraceBrushSound();
    };
  }, []);

  useEffect(() => {
    setStrokePoints(0);
    setDone(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) drawGuide(ctx, canvas.width, canvas.height, mode);
  }, [letter, mode]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.strokeStyle = color;
    ctx.lineWidth = mode === 'guardrail' ? 14 : 12;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x, y);
    setDrawing(true);
    lastPointerRef.current = {
      x: (x / canvas.width) * 100,
      y: (y / canvas.height) * 100,
      time: performance.now(),
    };
    audioEngine.startTraceSound();
    audioEngine.speakPhoneme(letter);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
    updateTraceSoundFromPointer(
      lastPointerRef,
      (x / canvas.width) * 100,
      (y / canvas.height) * 100
    );
    setStrokePoints((p) => {
      const next = p + 1;
      if (next >= 18 && !done) {
        setDone(true);
        audioEngine.stopTraceBrushSound();
        audioEngine.playSfx('star');
        onComplete?.(mode);
      }
      return next;
    });
  };

  const handlePointerUp = () => {
    setDrawing(false);
    lastPointerRef.current = null;
    audioEngine.stopTraceBrushSound();
  };

  const handleClear = () => {
    audioEngine.stopTraceBrushSound();
    lastPointerRef.current = null;
    const nextResets = resetCount + 1;
    setResetCount(nextResets);
    let nextMode = mode;
    if (mode === 'freehand' && nextResets >= 2) {
      nextMode = 'guardrail';
      setMode('guardrail');
    }
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) drawGuide(ctx, canvas.width, canvas.height, nextMode);
    }
    setStrokePoints(0);
    setDone(false);
    audioEngine.playSfx('tap');
  };

  const coveragePct = Math.min(100, Math.round((strokePoints / 18) * 100));

  return (
    <div className="rounded-2xl border border-[#E2DDD5] bg-white p-4 shadow-xs space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                mode === 'guardrail'
                  ? 'border-[#0F766E]/30 bg-[#F0FDFA] text-[#0F766E]'
                  : 'border-[#CBD5E1] bg-[#FAF8F5] text-[#2B5B84]'
              }`}
            >
              {mode === 'guardrail' ? <Shield className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
              {mode === 'guardrail' ? 'Guided Trace' : 'Freehand'}
            </span>
            <button
              type="button"
              onClick={() => setMode((m) => (m === 'guardrail' ? 'freehand' : 'guardrail'))}
              className="text-xs font-semibold text-[#475569] underline hover:text-[#14213D]"
            >
              Switch to {mode === 'guardrail' ? 'Freehand' : 'Guided'}
            </button>
          </div>
          {writeCue && (
            <p className="mt-1 text-xs font-semibold text-[#475569]">
              Formation cue: <span className="text-[#14213D]">{writeCue}</span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <AudioButton
            variant="phoneme"
            label="Sound"
            onClick={() => audioEngine.speakPhoneme(letter)}
          />
          {isSingleLetter(letter) && (
            <AudioButton
              variant="letter-name"
              label="Name"
              onClick={() => audioEngine.speakLetterName(letter)}
            />
          )}
          <button
            type="button"
            onClick={handleClear}
            className="flex min-h-[40px] items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#475569] hover:text-[#14213D]"
          >
            <Eraser className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="relative w-full max-w-[340px] rounded-xl border border-[#CBD5E1] bg-white overflow-hidden">
          <HandwritingGuideSvg className="z-20" />
          <canvas
            ref={canvasRef}
            width={320}
            height={210}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label={`Tracing canvas for letter ${letter}`}
            className="relative z-10 w-full touch-none cursor-crosshair block"
          />
          {done && (
            <div className="absolute top-3 right-3 z-30 flex items-center gap-1 rounded-lg bg-[#15803D] px-2.5 py-1 text-xs font-bold text-white animate-pop-in">
              <Check className="h-3.5 w-3.5" /> Traced
            </div>
          )}
        </div>
      </div>

      <div className="h-1.5 w-full rounded-full bg-[#EFEAE2] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#0F766E] transition-all"
          style={{ width: `${coveragePct}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#475569]">Ink:</span>
          {INK_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => setColor(c.hex)}
              style={{ backgroundColor: c.hex }}
              className={`h-6 w-6 rounded-full border-2 transition ${
                color === c.hex ? 'scale-110 border-[#0F766E]' : 'border-white opacity-80'
              }`}
              aria-label={`Select ${c.label} ink`}
            />
          ))}
        </div>
        {done && mode === 'guardrail' && (
          <button
            type="button"
            onClick={() => setMode('freehand')}
            className="text-xs font-bold text-[#0F766E] underline"
          >
            Try Freehand
          </button>
        )}
      </div>
    </div>
  );
};
