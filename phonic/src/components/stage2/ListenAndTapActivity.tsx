import React, { useEffect, useMemo, useRef, useState } from 'react';
import { audioEngine } from '../../audio/audioEngine';
import type {
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import {
  shuffleOptions,
  type ListenAndTapQuestion,
} from './stage2WordPracticeConfig';
import { ListenAndTapBackground, ListenAndTapShell } from '../lessons/ListenAndTapShell';

interface ListenAndTapActivityProps {
  groupId: number;
  stageLabel?: string;
  questions: ListenAndTapQuestion[];
  savedProgress?: Stage2PracticeActivityProgress;
  onQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onComplete: (totalTimeSpentMs: number) => void;
}

export const ListenAndTapActivity: React.FC<ListenAndTapActivityProps> = ({
  groupId,
  stageLabel,
  questions,
  savedProgress,
  onQuestionResult,
  onComplete,
}) => {
  const [qIdx, setQIdx] = useState<number>(() => {
    if (!savedProgress) return 0;
    const firstUnfinished = questions.findIndex(
      (q) => !savedProgress.questions?.[q.id]?.completed
    );
    return firstUnfinished >= 0 ? firstUnfinished : 0;
  });
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const activityStartRef = useRef<number>(Date.now());
  const questionStartRef = useRef<number>(Date.now());

  const question = questions[qIdx];

  const randomizedOptions = useMemo(
    () => shuffleOptions(question.options),
    [question.id, question.options]
  );

  useEffect(() => {
    setAttempts(0);
    setFeedback('none');
    setSelectedOption(null);
    questionStartRef.current = Date.now();

    const timer = setTimeout(() => {
      audioEngine.speakWordAsset(question.audioUrl, question.targetWord);
    }, 180);

    return () => {
      clearTimeout(timer);
      audioEngine.stopSpeech();
    };
  }, [question.id, question.audioUrl, question.targetWord]);

  const handleReplay = () => {
    audioEngine.speakWordAsset(question.audioUrl, question.targetWord);
  };

  const handlePick = (opt: string) => {
    if (feedback === 'correct') return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setSelectedOption(opt);

    if (opt === question.targetWord) {
      setFeedback('correct');
      audioEngine.playSfx('correct');
      audioEngine.playEncouragement('correct', { delayMs: 260 });

      const deltaMs = Date.now() - questionStartRef.current;
      const retries = Math.max(0, nextAttempts - 1);
      const score = retries === 0 ? 20 : 10;

      onQuestionResult(
        {
          questionId: question.id,
          targetWord: question.targetWord,
          attempts: nextAttempts,
          retries,
          score,
          correctOnFirstAttempt: retries === 0,
          completed: true,
        },
        deltaMs
      );
    } else {
      setFeedback('wrong');
      audioEngine.playSfx('tryAgain');
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
    } else {
      audioEngine.playEncouragement('activityComplete');
      onComplete(Date.now() - activityStartRef.current);
    }
  };

  const isLast = qIdx === questions.length - 1;
  const resolvedStageLabel = stageLabel ?? `Group ${groupId}`;

  return (
    <>
      <ListenAndTapBackground />
      <div className="relative z-10 w-full">
        <ListenAndTapShell
          stageLabel={resolvedStageLabel}
          questionIndex={qIdx}
          totalQuestions={questions.length}
          options={randomizedOptions}
          selectedOption={selectedOption}
          targetWord={question.targetWord}
          feedback={feedback}
          attempts={attempts}
          onPlayWord={handleReplay}
          onPickOption={handlePick}
          onNext={handleNext}
          nextLabel={isLast ? 'Continue to Missing Letter' : 'Next'}
        />
      </div>
    </>
  );
};
