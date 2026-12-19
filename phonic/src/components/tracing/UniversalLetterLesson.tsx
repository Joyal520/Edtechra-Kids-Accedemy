import React from 'react';
import { SynchronisedTracingCanvas } from '../stage2/SynchronisedTracingCanvas';
import type { TracePoint } from './letterTracingData';

export interface UniversalLetterLessonProps {
  id: string;
  upper: string;
  lower: string;
  soundLabel: string;
  audio: string;
  upperStrokes: TracePoint[][];
  lowerStrokes: TracePoint[][];
  alreadyCompleted?: boolean;
  continueLabel?: string;
  hideContinueButton?: boolean;
  onCaseComplete?: (caseType: 'upper' | 'lower') => void;
  onComplete: (timeSpentMs: number) => void;
}

/**
 * Reusable universal letter-learning template for every letter and digraph in the curriculum:
 * Page 1 (Animated Capital -> Small Introduction + "Now, let's learn to write them!" -> Start Writing)
 * -> Page 2 (Capital Tracing with liquid ink & stroke guidance + encouragement)
 * -> Page 3 (Small Tracing with liquid ink & stroke guidance + completion celebration)
 */
export const UniversalLetterLesson: React.FC<UniversalLetterLessonProps> = ({
  id,
  upper,
  lower,
  soundLabel,
  audio,
  upperStrokes,
  lowerStrokes,
  alreadyCompleted = false,
  continueLabel = 'Continue',
  hideContinueButton = false,
  onCaseComplete,
  onComplete,
}) => {
  return (
    <SynchronisedTracingCanvas
      key={id}
      config={{
        id,
        letter: lower,
        upper,
        sound: soundLabel,
        audio,
        distractors: [],
        extraDistractors: [],
        tracingStrokes: lowerStrokes,
        upperTracingStrokes: upperStrokes,
      }}
      alreadyCompleted={alreadyCompleted}
      continueLabel={continueLabel}
      hideContinueButton={hideContinueButton}
      showIntroFlow
      onCaseComplete={onCaseComplete}
      onComplete={onComplete}
    />
  );
};
