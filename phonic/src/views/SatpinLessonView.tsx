import React from 'react';
import { useApp, type SatpinStepId } from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import { SingleLetterScreen } from '../components/satpin/SingleLetterScreen';
import { GuidedTracingActivity } from '../components/satpin/GuidedTracingActivity';
import { SatpinLevelPlayer } from '../components/satpin/SatpinLevelPlayer';
import { SATPIN_ROADMAP_STEPS } from '../components/satpin/satpinData';

interface SatpinLessonViewProps {
  step: SatpinStepId;
  onNavigate: (route: AppRoute) => void;
}

export const SatpinLessonView: React.FC<SatpinLessonViewProps> = ({ step, onNavigate }) => {
  const {
    activeProfile,
    settings,
    recordSatpinLetter,
    recordSatpinTrace,
    recordSatpinWordGroupWord,
    completeSatpinOptionalActivity,
    completeSatpinStep,
  } = useApp();

  const progress = activeProfile?.satpinProgress;

  if (step === 'letters') {
    return (
      <SingleLetterScreen
        learnedLetters={progress?.lettersLearned ?? []}
        unlockAll={settings.unlockAllMode}
        satpinCompleted={Boolean(progress?.completedSteps?.includes('letters'))}
        onLetterHeard={(letter) => recordSatpinLetter(letter)}
        onComplete={() => {
          completeSatpinStep('letters', 2, [], () =>
            onNavigate({ name: 'satpin', step: 'tracing' })
          );
        }}
      />
    );
  }

  if (step === 'tracing') {
    return (
      <GuidedTracingActivity
        completedLetters={progress?.tracingCompleted ?? []}
        onLetterTraced={(letterForm) => recordSatpinTrace(letterForm)}
        onCompleteAll={() => {
          completeSatpinStep('tracing', 2, [], () =>
            onNavigate({ name: 'satpin', step: 'g1-meet' })
          );
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  const levelIndex = SATPIN_ROADMAP_STEPS.findIndex((s) => s.id === step);
  const nextStep = levelIndex >= 0 ? SATPIN_ROADMAP_STEPS[levelIndex + 1]?.id : undefined;

  return (
    <SatpinLevelPlayer
      key={step}
      step={step}
      levelNumber={levelIndex >= 0 ? levelIndex + 1 : 3}
      completedWordIds={progress?.wordGroupCompletedIds ?? []}
      onWordCompleted={(id, w) => recordSatpinWordGroupWord(id, w)}
      onOptionalComplete={(k, w) => completeSatpinOptionalActivity(k, w)}
      onCompleteLevel={(words) =>
        completeSatpinStep(step, 3, words, () =>
          nextStep
            ? onNavigate({ name: 'satpin', step: nextStep })
            : onNavigate({ name: 'journey' })
        )
      }
      onBack={() => onNavigate({ name: 'journey' })}
    />
  );
};
