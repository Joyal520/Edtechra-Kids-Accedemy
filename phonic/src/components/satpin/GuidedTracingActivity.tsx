import React, { useMemo, useState } from 'react';
import { SynchronisedTracingCanvas } from '../stage2/SynchronisedTracingCanvas';
import { Level2LetterNav } from '../tracing/Level2LetterNav';
import {
  canAdvanceFromTracingLetter,
  getResumeTracingIndex,
  isTracingLetterUnlocked,
} from '../tracing/tracingProgression';
import { SATPIN_LETTERS, SATPIN_TRACE_SPECS } from './satpinData';

interface GuidedTracingActivityProps {
  completedLetters: string[];
  onLetterTraced: (letterForm: string) => void;
  onCompleteAll: () => void;
  onBack: () => void;
}

const SATPIN_ORDER = SATPIN_LETTERS.map((item) => item.upper);

export const GuidedTracingActivity: React.FC<GuidedTracingActivityProps> = ({
  completedLetters,
  onLetterTraced,
  onCompleteAll,
  onBack,
}) => {
  const isPairDone = (upper: string, lower: string) =>
    completedLetters.includes(upper) && completedLetters.includes(lower);

  const isLetterIdDone = (upperId: string) => {
    const spec = SATPIN_LETTERS.find((l) => l.upper === upperId);
    return spec ? isPairDone(spec.upper, spec.lower) : false;
  };

  const initialIndex = useMemo(
    () => getResumeTracingIndex(SATPIN_ORDER, isLetterIdDone),
    []
  );

  const [index, setIndex] = useState<number>(initialIndex);

  const current = SATPIN_LETTERS[index];
  const upperSpec = SATPIN_TRACE_SPECS.find((s) => s.id === current.upper);
  const lowerSpec = SATPIN_TRACE_SPECS.find((s) => s.id === current.lower);

  const upperDone = completedLetters.includes(current.upper);
  const lowerDone = completedLetters.includes(current.lower);
  const pairDone = canAdvanceFromTracingLetter(upperDone, lowerDone, false);

  const handleNext = () => {
    if (index + 1 < SATPIN_LETTERS.length) {
      setIndex((i) => i + 1);
    } else {
      onCompleteAll();
    }
  };

  return (
    <div className="min-h-[calc(100dvh-104px)] md:min-h-[calc(100dvh-96px)] flex flex-col items-center justify-between gap-4 py-1 sm:py-2">
      {/* Horizontal Letter Navigation Row */}
      <Level2LetterNav
        currentIndex={index}
        items={SATPIN_LETTERS.map((item, i) => ({
          id: item.upper,
          upper: item.upper,
          lower: item.lower,
          done: isPairDone(item.upper, item.lower),
          unlocked: isTracingLetterUnlocked(SATPIN_ORDER, i, isLetterIdDone),
          current: i === index,
          onSelect: () => setIndex(i),
        }))}
      />

      {/* 3-Page Guided Flow: Page 1 (Intro) -> Page 2 (Capital) -> Page 3 (Small) */}
      <div className="w-full max-w-xl my-auto">
        <SynchronisedTracingCanvas
          key={current.upper}
          config={{
            id: current.grapheme,
            letter: current.lower,
            upper: current.upper,
            sound: current.soundHint,
            audio: current.grapheme,
            distractors: [],
            extraDistractors: [],
            tracingStrokes: lowerSpec?.strokes ?? [],
            upperTracingStrokes: upperSpec?.strokes ?? [],
          }}
          alreadyCompleted={pairDone}
          initialUpperCompleted={upperDone}
          initialLowerCompleted={lowerDone}
          hideContinueButton
          autoCompleteOnFinish
          onComplete={handleNext}
          onCaseComplete={(caseType) => {
            onLetterTraced(caseType === 'upper' ? current.upper : current.lower);
          }}
        />
      </div>
    </div>
  );
};
