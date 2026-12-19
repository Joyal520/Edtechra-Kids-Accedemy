import React from 'react';
import { ConfettiBurst } from './ConfettiBurst';

export type AnswerFeedbackState = 'none' | 'correct' | 'wrong';

export const ANSWER_FEEDBACK_CLASSES = {
  correctOutline: 'animate-success-pop border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md',
  correctSolid: 'animate-success-pop border-emerald-500 bg-emerald-500 text-white shadow-md',
  wrong: 'animate-shake-gentle border-rose-500 bg-rose-50 text-rose-700',
} as const;

export function getAnswerFeedbackClass(
  state: AnswerFeedbackState,
  variant: 'outline' | 'solid' = 'solid'
): string {
  if (state === 'correct') {
    return variant === 'outline'
      ? ANSWER_FEEDBACK_CLASSES.correctOutline
      : ANSWER_FEEDBACK_CLASSES.correctSolid;
  }
  if (state === 'wrong') {
    return ANSWER_FEEDBACK_CLASSES.wrong;
  }
  return '';
}

export const AnswerConfetti: React.FC<{ active: boolean; className?: string }> = ({
  active,
  className = '',
}) => <ConfettiBurst active={active} className={className} />;
