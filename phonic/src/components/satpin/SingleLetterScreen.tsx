import React from 'react';
import { audioEngine } from '../../audio/audioEngine';
import { PhonicsAdventureLesson, type LessonSoundItem } from '../lessons/PhonicsAdventureLesson';
import { SATPIN_LETTERS } from './satpinData';

interface SingleLetterScreenProps {
  learnedLetters?: string[];
  unlockAll?: boolean;
  satpinCompleted?: boolean;
  onLetterHeard: (letter: string) => void;
  onComplete: () => void;
}

export const SingleLetterScreen: React.FC<SingleLetterScreenProps> = ({
  learnedLetters = [],
  unlockAll = false,
  satpinCompleted = false,
  onLetterHeard,
  onComplete,
}) => {
  const learnedUpper = new Set(learnedLetters.map((l) => l.toUpperCase()));

  const items: LessonSoundItem[] = SATPIN_LETTERS.map((l) => ({
    id: l.upper,
    upper: l.upper,
    lower: l.lower,
    onPlay: () => {
      onLetterHeard(l.upper);
      onLetterHeard(l.lower);
      audioEngine.speakPhoneme(l.grapheme);
    },
  }));

  const learnedIds = SATPIN_LETTERS.filter((l) => learnedUpper.has(l.upper.toUpperCase())).map(
    (l) => l.upper
  );

  return (
    <PhonicsAdventureLesson
      items={items}
      learnedIds={learnedIds}
      unlockAll={unlockAll}
      levelCompleted={satpinCompleted}
      onComplete={onComplete}
      completeLabel="Continue to letter tracing"
    />
  );
};
