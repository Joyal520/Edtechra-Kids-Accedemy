import { describe, expect, it, vi } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  ALPHABET_LETTERS,
  COMPLETE_LETTER_TRACING_DATA,
  getLetterTracingSpec,
} from '../components/tracing/letterTracingData';
import {
  canAdvanceFromTracingLetter,
  canSelectTracingCase,
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../components/tracing/tracingProgression';
import { resampleStroke, sampleStrokeAt } from '../components/stage2/SynchronisedTracingCanvas';
import {
  alignStrokesToThreeLineGuide,
  GUIDE_BASE_Y,
  GUIDE_MID_Y,
  GUIDE_TOP_Y,
} from '../components/tracing/handwritingGuides';
import {
  audioEngine,
  buildLetterIntroPhrases,
  LETTER_TRACING_SOUND_URL,
  updateTraceSoundFromPointer,
  type TracePointerSample,
} from '../audio/audioEngine';
import { STAGE2_LETTER_CONFIGS, STAGE2_ORDER } from '../components/stage2/stage2Config';
import { STAGE3_ORDER } from '../components/stage3/stage3Config';
import { STAGE4_ORDER } from '../components/stage4/stage4Config';
import { SATPIN_LETTERS } from '../components/satpin/satpinData';

describe('Complete A-Z Uppercase & Lowercase Letter Tracing Coverage', () => {
  it('provides complete uppercase and lowercase tracing specs for all 26 letters A-Z', () => {
    expect(ALPHABET_LETTERS.length).toBe(26);

    for (const ch of ALPHABET_LETTERS) {
      const spec = getLetterTracingSpec(ch);
      expect(spec, `Missing tracing spec for ${ch}`).not.toBeNull();
      expect(spec!.upper).toBe(ch.toUpperCase());
      expect(spec!.lower).toBe(ch);

      expect(spec!.upperForm.glyph).toBe(ch.toUpperCase());
      expect(spec!.upperForm.strokes.length).toBeGreaterThanOrEqual(1);
      expect(spec!.upperForm.startPoint).toEqual(spec!.upperForm.strokes[0][0]);

      expect(spec!.lowerForm.glyph).toBe(ch);
      expect(spec!.lowerForm.strokes.length).toBeGreaterThanOrEqual(1);
      expect(spec!.lowerForm.startPoint).toEqual(spec!.lowerForm.strokes[0][0]);

      // Verify every stroke resamples cleanly for finger-synchronised tracking
      for (const stroke of [...spec!.upperForm.strokes, ...spec!.lowerForm.strokes]) {
        expect(stroke.length).toBeGreaterThanOrEqual(2);
        const resampled = resampleStroke(stroke, 60);
        expect(resampled.length).toBe(61);
        expect(resampled[0].t).toBe(0);
        expect(resampled[resampled.length - 1].t).toBe(1);
      }
    }
  });

  it('covers all Stage 1-4 letters including ng digraph', () => {
    const stage1 = SATPIN_LETTERS.map((l) => l.lower);
    const allStageLetters = [...stage1, ...STAGE2_ORDER, ...STAGE3_ORDER, ...STAGE4_ORDER];
    for (const id of allStageLetters) {
      expect(COMPLETE_LETTER_TRACING_DATA[id]).toBeDefined();
      expect(COMPLETE_LETTER_TRACING_DATA[id].upperForm.strokes.length).toBeGreaterThanOrEqual(1);
      expect(COMPLETE_LETTER_TRACING_DATA[id].lowerForm.strokes.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('smoothly interpolates sub-sample points along a stroke for liquid tip motion', () => {
    const stroke = resampleStroke(
      [
        { x: 20, y: 20 },
        { x: 50, y: 50 },
        { x: 80, y: 80 },
      ],
      60
    );
    const start = sampleStrokeAt(stroke, 0);
    const mid = sampleStrokeAt(stroke, 0.5);
    const end = sampleStrokeAt(stroke, 1);

    expect(start.x).toBeCloseTo(20, 1);
    expect(start.y).toBeCloseTo(20, 1);
    expect(mid.x).toBeCloseTo(50, 1);
    expect(mid.y).toBeCloseTo(50, 1);
    expect(end.x).toBeCloseTo(80, 1);
    expect(end.y).toBeCloseTo(80, 1);
    expect(mid.t).toBe(0.5);
  });

  it('builds dynamic British English capital and small letter intro phrases for every letter', () => {
    expect(buildLetterIntroPhrases('A', 'a')).toEqual({
      upperPhrase: 'This is capital A.',
      lowerPhrase: 'This is small a.',
      bothPhrase: 'Capital A and small a.',
      outroPhrase: "Now, let's learn to write them!",
    });
    expect(buildLetterIntroPhrases('S', 's')).toEqual({
      upperPhrase: 'This is capital S.',
      lowerPhrase: 'This is small s.',
      bothPhrase: 'Capital S and small s.',
      outroPhrase: "Now, let's learn to write them!",
    });
    expect(buildLetterIntroPhrases('Z', 'z')).toEqual({
      upperPhrase: 'This is capital zed.',
      lowerPhrase: 'This is small zed.',
      bothPhrase: 'Capital zed and small zed.',
      outroPhrase: "Now, let's learn to write them!",
    });
  });

  it('has complete ElevenLabs intro & writing flow audio assets for all 26 letters A-Z', () => {
    const items = manifest.items as Record<string, { url: string; bytes?: number; voice?: string }>;
    expect(items['letter-introductions:write_them']?.bytes ?? 0).toBeGreaterThan(1000);

    for (const ch of ALPHABET_LETTERS) {
      const keys = [
        `letter-introductions:capital_${ch}`,
        `letter-introductions:small_${ch}`,
        `letter-introductions:both_${ch}`,
        `letter-introductions:write_capital_${ch}`,
        `letter-introductions:write_small_${ch}`,
        `letter-introductions:finished_${ch}`,
      ];
      for (const k of keys) {
        expect(items[k], `Missing ElevenLabs flow asset ${k}`).toBeDefined();
        expect(items[k].bytes ?? 0).toBeGreaterThan(1000);
        expect(items[k].voice).toBe('elevenlabs_alice');
      }
    }

    const lettersDoneClip = items['encouragement:letters_completed_01'];
    expect(lettersDoneClip).toBeDefined();
    expect(lettersDoneClip.url).toBe('/audio/encouragement/letters-complete/letters_completed_01.mp3');
    expect(lettersDoneClip.voice).toBe('elevenlabs_alice');
    expect(lettersDoneClip.bytes ?? 0).toBeGreaterThan(3000);
  });

  it('enforces strict sequential tracing progression (Capital -> Small -> Next Letter) across all 26 letters', () => {
    // Small case (index 1) is always locked until Capital (index 0) is completed
    expect(canSelectTracingCase(0, false)).toBe(true);
    expect(canSelectTracingCase(1, false)).toBe(false);
    expect(canSelectTracingCase(1, true)).toBe(true);

    // Advancing to the next letter is blocked until BOTH uppercase and lowercase are traced
    expect(canAdvanceFromTracingLetter(false, false, false)).toBe(false);
    expect(canAdvanceFromTracingLetter(true, false, false)).toBe(false);
    expect(canAdvanceFromTracingLetter(false, true, false)).toBe(false);
    expect(canAdvanceFromTracingLetter(true, true, false)).toBe(true);
    expect(canAdvanceFromTracingLetter(false, false, true)).toBe(true);

    // Letter unlocking across all 26 letters + ng prevents skipping ahead
    const allIds = [...ALPHABET_LETTERS, 'ng'];
    const done = new Set<string>();
    const isDone = (id: string) => done.has(id);

    expect(getResumeTracingIndex(allIds, isDone)).toBe(0);
    expect(isTracingLetterUnlocked(allIds, 0, isDone)).toBe(true);
    expect(isTracingLetterUnlocked(allIds, 1, isDone)).toBe(false);
    expect(isTracingLetterUnlocked(allIds, 5, isDone)).toBe(false);

    for (let i = 0; i < allIds.length; i++) {
      expect(isTracingLetterUnlocked(allIds, i, isDone)).toBe(true);
      if (i + 1 < allIds.length) {
        expect(isTracingLetterUnlocked(allIds, i + 1, isDone)).toBe(false);
      }
      done.add(allIds[i]);
      if (i + 1 < allIds.length) {
        expect(isTracingLetterUnlocked(allIds, i + 1, isDone)).toBe(true);
        expect(getResumeTracingIndex(allIds, isDone)).toBe(i + 1);
      }
    }
  });

  it('aligns uppercase, short lowercase, ascenders, and descenders to the 20/50/80 three-line guide', () => {
    const rangeY = (glyph: string, strokes: { x: number; y: number }[][]) => {
      const aligned = alignStrokesToThreeLineGuide(glyph, strokes);
      const ys = aligned.flat().map((p) => p.y);
      return { minY: Math.min(...ys), maxY: Math.max(...ys) };
    };

    for (const ch of ['N', 'P', 'S', 'A', 'B']) {
      const spec = getLetterTracingSpec(ch)!;
      const { minY, maxY } = rangeY(ch, spec.upperForm.strokes);
      expect(minY).toBeCloseTo(GUIDE_TOP_Y, 1);
      expect(maxY).toBeCloseTo(GUIDE_BASE_Y, 1);
    }

    for (const ch of ['n', 's', 'a']) {
      const spec = getLetterTracingSpec(ch)!;
      const { minY, maxY } = rangeY(ch, spec.lowerForm.strokes);
      expect(minY).toBeCloseTo(GUIDE_MID_Y, 1);
      expect(maxY).toBeCloseTo(GUIDE_BASE_Y, 1);
    }

    for (const ch of ['b', 'd', 'h', 'k', 'l', 't']) {
      const spec = getLetterTracingSpec(ch)!;
      const { minY, maxY } = rangeY(ch, spec.lowerForm.strokes);
      expect(minY).toBeCloseTo(GUIDE_TOP_Y, 1);
      expect(maxY).toBeCloseTo(GUIDE_BASE_Y, 1);
    }

    for (const ch of ['g', 'p', 'q', 'y']) {
      const spec = getLetterTracingSpec(ch)!;
      const { minY, maxY } = rangeY(ch, spec.lowerForm.strokes);
      expect(minY).toBeCloseTo(GUIDE_MID_Y, 1);
      expect(maxY).toBeGreaterThan(GUIDE_BASE_Y);
    }
  });

  it('maintains accurate primary-school proportions and guide alignment for M/m, D/d, G/g, O/o', () => {
    // Stage 2 configs share exact geometry with COMPLETE_LETTER_TRACING_DATA
    for (const id of ['m', 'd', 'g', 'o'] as const) {
      const spec = getLetterTracingSpec(id)!;
      expect(STAGE2_LETTER_CONFIGS[id].tracingStrokes).toEqual(spec.lowerForm.strokes);
      expect(STAGE2_LETTER_CONFIGS[id].upperTracingStrokes).toEqual(spec.upperForm.strokes);
    }

    // Lowercase c: round proportions (not vertically squashed oval) and clearly open mouth
    const cAligned = alignStrokesToThreeLineGuide('c', getLetterTracingSpec('c')!.lowerForm.strokes)[0];
    const cXs = cAligned.map((p) => p.x);
    const cYs = cAligned.map((p) => p.y);
    const cWidth = Math.max(...cXs) - Math.min(...cXs);
    const cHeight = Math.max(...cYs) - Math.min(...cYs);
    expect(cHeight).toBeCloseTo(30, 1);
    expect(cWidth / cHeight).toBeGreaterThanOrEqual(0.95);
    expect(cWidth / cHeight).toBeLessThanOrEqual(1.12);
    expect(Math.abs(cAligned[0].y - cAligned[cAligned.length - 1].y)).toBeGreaterThanOrEqual(18);

    // Lowercase k: stem spans [20..80], upper arm spans [50..65], lower arm spans [65..80]
    const kAligned = alignStrokesToThreeLineGuide('k', getLetterTracingSpec('k')!.lowerForm.strokes);
    expect(kAligned.length).toBe(3);
    expect(Math.min(...kAligned[0].map((p) => p.y))).toBeCloseTo(GUIDE_TOP_Y, 1);
    expect(Math.max(...kAligned[0].map((p) => p.y))).toBeCloseTo(GUIDE_BASE_Y, 1);
    expect(kAligned[1][0].y).toBeCloseTo(GUIDE_MID_Y, 1);
    expect(kAligned[1][kAligned[1].length - 1].y).toBeCloseTo(65, 1);
    expect(kAligned[2][0].y).toBeCloseTo(65, 1);
    expect(kAligned[2][kAligned[2].length - 1].y).toBeCloseTo(GUIDE_BASE_Y, 1);

    // Lowercase e: round body (width/height ~ 1.0-1.15) with crossbar inside [60..66]
    const eAligned = alignStrokesToThreeLineGuide('e', getLetterTracingSpec('e')!.lowerForm.strokes)[0];
    const eWidth = Math.max(...eAligned.map((p) => p.x)) - Math.min(...eAligned.map((p) => p.x));
    const eHeight = Math.max(...eAligned.map((p) => p.y)) - Math.min(...eAligned.map((p) => p.y));
    expect(eHeight).toBeCloseTo(30, 1);
    expect(eWidth / eHeight).toBeGreaterThanOrEqual(1.0);
    expect(eWidth / eHeight).toBeLessThanOrEqual(1.18);
    expect(eAligned[0].y).toBeGreaterThanOrEqual(62);
    expect(eAligned[0].y).toBeLessThanOrEqual(66);

    // Uppercase M: symmetrical outer stems [20..80] and deep center V (>= 74)
    const MAligned = alignStrokesToThreeLineGuide('M', getLetterTracingSpec('M')!.upperForm.strokes);
    expect(MAligned.length).toBe(4);
    expect(MAligned[1][MAligned[1].length - 1].x).toBeCloseTo(50, 1);
    expect(MAligned[1][MAligned[1].length - 1].y).toBeGreaterThanOrEqual(74);
    expect(MAligned[2][0]).toEqual(MAligned[1][MAligned[1].length - 1]);

    // Lowercase m: vertical starting stem [50..80] and two symmetrical wide arches [50..80]
    const mAligned = alignStrokesToThreeLineGuide('m', getLetterTracingSpec('m')!.lowerForm.strokes);
    expect(mAligned.length).toBe(3);
    expect(mAligned[0][0].y).toBeCloseTo(GUIDE_MID_Y, 1);
    expect(mAligned[0][mAligned[0].length - 1].y).toBeCloseTo(GUIDE_BASE_Y, 1);
    const arch1W = Math.max(...mAligned[1].map((p) => p.x)) - Math.min(...mAligned[1].map((p) => p.x));
    const arch2W = Math.max(...mAligned[2].map((p) => p.x)) - Math.min(...mAligned[2].map((p) => p.x));
    expect(arch1W).toBeCloseTo(arch2W, 1);
    expect(arch1W).toBeGreaterThanOrEqual(27);
  });

  it('ships the recorded letter-tracing sound URL and modulates playback on pointer movement', async () => {
    expect(LETTER_TRACING_SOUND_URL).toBe('/audio/sfx/letter-tracing.mp3');

    const spy = vi.spyOn(audioEngine, 'updateTraceBrushSound').mockImplementation(() => {});
    const ref: { current: TracePointerSample | null } = { current: null };

    updateTraceSoundFromPointer(ref, 10, 10, true);
    expect(spy).not.toHaveBeenCalled();

    // Micro-jitter below 0.25 does not trigger brush sound
    updateTraceSoundFromPointer(ref, 10.1, 10.1, true);
    expect(spy).not.toHaveBeenCalled();

    // Real tracing drag triggers speed-modulated sound
    updateTraceSoundFromPointer(ref, 22, 18, true);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toBeGreaterThan(0);
    expect(spy.mock.calls[0][0]).toBeLessThanOrEqual(1);

    // Muted tracing does not emit sound
    updateTraceSoundFromPointer(ref, 35, 30, false);
    expect(spy).toHaveBeenCalledTimes(1);

    spy.mockRestore();
  });
});
