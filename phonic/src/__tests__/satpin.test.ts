import { describe, expect, it } from 'vitest';
import manifest from '../../public/audio/phonics/manifest.json';
import {
  SATPIN_ALL_WORDS,
  SATPIN_GROUP1_WORDS,
  SATPIN_GROUP2_WORDS,
  SATPIN_GROUP3_WORDS,
  SATPIN_GROUP4_WORDS,
  SATPIN_GROUP5_WORDS,
  SATPIN_GROUP6_WORDS,
  SATPIN_LETTERS,
  SATPIN_ROADMAP_STEPS,
  SATPIN_SPECIAL_WORD_NOTES,
  SATPIN_TRACE_SPECS,
  makeSatpinVisualItems,
  makeSatpinWordEntries,
} from '../components/satpin/satpinData';
import {
  defaultSatpinProgress,
  isSatpinStageCompleted,
  isStage2LevelUnlocked,
  migrateSatpinProgress,
  type SatpinProgress,
} from '../store/AppContext';

describe('SATPIN Module Data & Progression (Phase 1)', () => {
  it('defines the exact S A T P I N letter sequence', () => {
    expect(SATPIN_LETTERS.map((l) => l.upper)).toEqual(['S', 'A', 'T', 'P', 'I', 'N']);
    expect(SATPIN_LETTERS.map((l) => l.lower)).toEqual(['s', 'a', 't', 'p', 'i', 'n']);
  });

  it('provides tracing specs for all 12 uppercase and lowercase SATPIN letters', () => {
    expect(SATPIN_TRACE_SPECS.map((s) => s.id)).toEqual([
      'S', 's', 'A', 'a', 'T', 't', 'P', 'p', 'I', 'i', 'N', 'n',
    ]);
    for (const spec of SATPIN_TRACE_SPECS) {
      expect(spec.strokes.length).toBeGreaterThanOrEqual(1);
      for (const stroke of spec.strokes) {
        expect(stroke.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('defines the exact 14-level SATPIN roadmap sequentially starting at letters', () => {
    expect(SATPIN_ROADMAP_STEPS.map((s) => s.id)).toEqual([
      'letters',
      'tracing',
      'g1-meet',
      'g1-recognise',
      'g2-meet',
      'g2-recognise',
      'g3-blend',
      'g3-recognise',
      'g4-blend',
      'g4-recognise',
      'g5-blend',
      'g5-recognise',
      'g6-revision',
      'satpin-mastery',
    ]);
    expect(SATPIN_ROADMAP_STEPS.length).toBe(14);
    const initial = defaultSatpinProgress();
    expect(initial.currentStep).toBe('letters');
    expect(initial.completedSteps).toEqual([]);
    expect(initial.wordGroupCompletedIds).toEqual([]);
    expect(initial.wordLessonsCompleted).toEqual({});
  });

  it('defines the exact Stage 1 dataset across Groups 1–6, sight-blend notes for is/as, and visual images', () => {
    expect([...SATPIN_GROUP1_WORDS]).toEqual(['at', 'an', 'in']);
    expect([...SATPIN_GROUP2_WORDS]).toEqual(['it', 'is', 'in', 'an', 'at', 'as']);
    expect([...SATPIN_GROUP3_WORDS]).toEqual(['sat', 'sap', 'tap', 'nap']);
    expect([...SATPIN_GROUP4_WORDS]).toEqual(['sit', 'sip', 'tip', 'nip']);
    expect([...SATPIN_GROUP5_WORDS]).toEqual(['pan', 'pin', 'pat', 'pit']);
    expect([...SATPIN_GROUP6_WORDS]).toEqual(['tan', 'tin', 'sin', 'nit']);

    expect(SATPIN_ALL_WORDS).toHaveLength(22);
    expect(new Set(SATPIN_ALL_WORDS).size).toBe(22);

    expect(SATPIN_SPECIAL_WORD_NOTES.is).toBeTruthy();
    expect(SATPIN_SPECIAL_WORD_NOTES.as).toBeTruthy();

    const entries = makeSatpinWordEntries('test', SATPIN_ALL_WORDS);
    expect(entries).toHaveLength(22);
    for (const entry of entries) {
      expect(entry.audioUrl).toBe(`/audio/phonics/words/${entry.word}.mp3`);
      expect(entry.graphemes).toEqual(entry.word.split(''));
    }

    const visualItems = makeSatpinVisualItems(
      5,
      ['sit', 'pin', 'pan', 'tap', 'tin'],
      ['sit', 'pin', 'pan', 'tap', 'tin']
    );
    expect(visualItems.map((v) => v.slug)).toEqual(['sit', 'pin', 'pan', 'tap', 'tin']);
    for (const item of visualItems) {
      expect(item.imageUrl).toBe(`/images/satpin/${item.slug}.jpg`);
    }
  });

  it('registers all 23 Stage 1 word audio files in manifest.json', () => {
    const items = (manifest as { items: Record<string, { url?: string }> }).items;
    for (const word of SATPIN_ALL_WORDS) {
      const entry = items[`words:${word}`];
      expect(entry, `Missing manifest entry for ${word}`).toBeTruthy();
      expect(entry.url).toBe(`/audio/phonics/words/${word}.mp3`);
    }
  });

  it('migrates legacy Stage 1 progress without auto-completing new levels and preserves Stage 2 unlock', () => {
    const legacyPartial: SatpinProgress = {
      ...defaultSatpinProgress(),
      lettersLearned: ['S', 'A', 'T', 'P', 'I', 'N'],
      tracingCompleted: ['S', 's'],
      wordGroupCompletedIds: [],
      wordLessonsCompleted: { 'two-letter': true },
      completedSteps: ['letters', 'tracing', 'word-group', 'two-letter'] as unknown as SatpinProgress['completedSteps'],
      currentStep: 'two-letter-listen' as unknown as SatpinProgress['currentStep'],
    };

    const migrated = migrateSatpinProgress(legacyPartial);
    // Preserves legacy completedSteps entries and does NOT auto-complete new steps
    expect(migrated.completedSteps).toContain('letters');
    expect(migrated.completedSteps).toContain('tracing');
    expect(migrated.completedSteps).not.toContain('g1-meet');
    expect(migrated.completedSteps).not.toContain('satpin-mastery');
    // Points currentStep to first uncompleted valid step
    expect(migrated.currentStep).toBe('g1-meet');
    // Partial legacy progress does NOT unlock Stage 2
    expect(isSatpinStageCompleted(migrated.completedSteps)).toBe(false);
    expect(isStage2LevelUnlocked(1, undefined, migrated.completedSteps, false)).toBe(false);

    // Legacy 5-step Stage 1 completers retain Stage 2 unlock
    const legacyComplete = [
      'letters',
      'tracing',
      'two-letter',
      'three-letter',
      'four-letter',
    ] as unknown as SatpinProgress['completedSteps'];
    expect(isSatpinStageCompleted(legacyComplete)).toBe(true);
    expect(isStage2LevelUnlocked(1, undefined, legacyComplete, false)).toBe(true);
  });
});
