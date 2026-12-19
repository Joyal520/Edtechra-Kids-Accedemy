import React, { useEffect, useRef, useState } from 'react';
import { Check, Eraser, Volume2 } from 'lucide-react';
import { audioEngine, updateTraceSoundFromPointer, type TracePointerSample } from '../audio/audioEngine';
import { HandwritingGuideSvg } from '../components/tracing/HandwritingGuideSvg';

interface LetterTraceCanvasProps {
  letter: string;
  writeCue?: string;
  onComplete?: () => void;
}

const CRAYON_COLORS = ['#EB5E55', '#1D8FE1', '#8B5CF6', '#10B981', '#F59E0B'];

export const LetterTraceCanvas: React.FC<LetterTraceCanvasProps> = ({ letter, writeCue, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastPointerRef = useRef<TracePointerSample | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [strokePoints, setStrokePoints] = useState(0);
  const [color, setColor] = useState(CRAYON_COLORS[0]);
  const [done, setDone] = useState(false);

  const drawGuide = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.clearRect(0, 0, w, h);

    // Large dotted guide glyph seated directly on the 80% baseline
    ctx.save();
    const fontSize = letter.length > 2 ? 96 : letter.length === 2 ? 124 : 168;
    ctx.font = `700 ${fontSize}px Andika, Fredoka, ui-rounded, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const baseY = h * 0.8;
    ctx.fillStyle = '#E2E8F0';
    ctx.fillText(letter, w / 2, baseY);
    ctx.setLineDash([5, 6]);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 2;
    ctx.strokeText(letter, w / 2, baseY);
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
    if (ctx) drawGuide(ctx, canvas.width, canvas.height);
  }, [letter]);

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
    ctx.lineWidth = 14;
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
        onComplete?.();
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
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) drawGuide(ctx, canvas.width, canvas.height);
    setStrokePoints(0);
    setDone(false);
    audioEngine.playSfx('tap');
  };

  return (
    <div className="rounded-3xl bg-white border-2 border-slate-200 p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-700">
            Trace & Say
          </span>
          {writeCue && (
            <p className="mt-1 text-sm font-bold text-slate-700">
              Say it as you write: <span className="text-sky-600">{writeCue}</span>
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => audioEngine.speakPhoneme(letter)}
            className="flex h-10 items-center gap-1.5 rounded-2xl bg-sky-50 px-3 text-sm font-bold text-sky-700 border border-sky-200 hover:bg-sky-100"
          >
            <Volume2 className="h-4 w-4" /> Hear
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="flex h-10 items-center gap-1.5 rounded-2xl bg-slate-100 px-3 text-sm font-bold text-slate-700 hover:bg-slate-200"
          >
            <Eraser className="h-4 w-4" /> Clear
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="relative w-full max-w-[340px] rounded-2xl border-2 border-slate-200 bg-white overflow-hidden">
          <HandwritingGuideSvg className="z-20" />
          <canvas
            ref={canvasRef}
            width={320}
            height={210}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative z-10 w-full touch-none cursor-crosshair block"
          />
          {done && (
            <div className="absolute top-3 right-3 z-30 flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-xs font-extrabold text-white shadow animate-pop-in">
              <Check className="h-3.5 w-3.5" /> Traced!
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500">Crayon:</span>
          {CRAYON_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              style={{ backgroundColor: c }}
              className={`h-7 w-7 rounded-full border-2 transition ${
                color === c ? 'scale-110 border-slate-900 shadow' : 'border-white opacity-80'
              }`}
              aria-label={`Select crayon color ${c}`}
            />
          ))}
        </div>
        {!done && (
          <button
            type="button"
            onClick={() => {
              setDone(true);
              audioEngine.playSfx('star');
              onComplete?.();
            }}
            className="text-xs font-bold text-slate-500 underline hover:text-slate-700"
          >
            Mark done
          </button>
        )}
      </div>
    </div>
  );
};
