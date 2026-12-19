import React, { useEffect, useMemo, useState } from 'react';
import {
  useApp,
  type Stage12RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import {
  Stage12DiscoverAlternativeSpellings,
  Stage12OneSoundManySpellings,
} from '../components/stage12/Stage12DiscoverLevels';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import {
  getStage12WordGroup,
  STAGE12_SPECIAL_WORD_NOTES,
} from '../components/stage12/stage12WordGroups';
import { Stage12GroupActivities } from '../components/stage12/Stage12GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { buildStage12PictureSessionQuestions } from '../components/stage12/stage12PictureData';
import {
  Stage12MasteryAssessment,
  Stage12RevisionView,
} from '../components/stage12/Stage12CumulativeLevels';
import { getStage12WordLevelDescriptor } from '../components/stage2/wordGroupLevels';

interface Stage12AlternativeSpellingsViewProps {
  initialLevel?: Stage12RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage12AlternativeSpellingsView: React.FC<
  Stage12AlternativeSpellingsViewProps
> = ({ initialLevel = 1, onNavigate }) => {
  const {
    activeProfile,
    triggerLevelCelebration,
    recordStage12SoundExplored,
    recordStage12WordCompleted,
    recordStage12PracticeQuestion,
    completeStage12PracticeActivity,
    recordStage12PictureQuestion,
    completeStage12PictureRecognition,
    recordStage12WeakWord,
    completeStage12LevelFlag,
  } = useApp();

  const s12 = activeProfile?.stage12Progress;
  const [activeLevel, setActiveLevel] = useState<Stage12RoadmapLevelNumber>(initialLevel);
  const pictureQuestions = useMemo(() => buildStage12PictureSessionQuestions(), []);

  useEffect(() => {
    setActiveLevel(initialLevel);
  }, [initialLevel]);

  if (activeLevel === 1) {
    return (
      <Stage12DiscoverAlternativeSpellings
        onComplete={() => {
          completeStage12LevelFlag(1, []);
          setActiveLevel(2);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  if (activeLevel === 2) {
    return (
      <Stage12OneSoundManySpellings
        exploredSounds={s12?.exploredSounds ?? []}
        onSoundExplored={(soundKey) => recordStage12SoundExplored(soundKey)}
        onComplete={() => {
          completeStage12LevelFlag(2, []);
          setActiveLevel(3);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  const wordDescriptor = getStage12WordLevelDescriptor(activeLevel);
  if (wordDescriptor) {
    const groupId = wordDescriptor.groupId;
    const group = getStage12WordGroup(groupId);
    const groupProg = s12?.wordLearning?.groups?.[groupId];

    if (wordDescriptor.kind === 'blending') {
      return (
        <Stage2WordLesson
          key={`s12-lesson-${groupId}`}
          groupId={groupId}
          customWords={group.words}
          badgeLabel={`Stage 12 · ${group.soundLabel}`}
          specialWordNotes={STAGE12_SPECIAL_WORD_NOTES}
          completeButtonLabel="Start Activities"
          backButtonLabel="Roadmap"
          summaryBackLabel="Back to Roadmap"
          completedEntryIds={groupProg?.completedEntryIds ?? []}
          onWordCompleted={(entryId, word, total) =>
            recordStage12WordCompleted(groupId, entryId, word, total)
          }
          onStartPractice={() =>
            setActiveLevel((activeLevel + 1) as Stage12RoadmapLevelNumber)
          }
          onBackToGroups={() => onNavigate({ name: 'journey' })}
        />
      );
    }

    return (
      <Stage12GroupActivities
        key={`s12-act-${groupId}`}
        groupId={groupId}
        levelNumber={activeLevel}
        savedListen={groupProg?.practice?.listenAndTap}
        savedMissing={groupProg?.practice?.missingLetter}
        onQuestionResult={(actId, outcome, deltaMs) =>
          recordStage12PracticeQuestion(groupId, actId, outcome, deltaMs)
        }
        onActivityComplete={(actId, totalMs) =>
          completeStage12PracticeActivity(groupId, actId, totalMs)
        }
        onLevelComplete={() => {
          triggerLevelCelebration({
            key: `stage12-level${activeLevel}`,
            stage: 12,
            level: activeLevel,
            xpEarned: 50,
            starsEarned: 3,
          });
          setActiveLevel((activeLevel + 1) as Stage12RoadmapLevelNumber);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  if (activeLevel === 25) {
    return (
      <Stage2PictureAssessment
        customQuestions={pictureQuestions}
        savedProgress={s12?.pictureRecognition}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage12PictureQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage12PictureRecognition(totalMs);
          triggerLevelCelebration({
            key: 'stage12-level25',
            stage: 12,
            level: 25,
            xpEarned: 50,
            starsEarned: 3,
          });
          setActiveLevel(26);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  if (activeLevel === 26) {
    return (
      <Stage12RevisionView
        onWeakWord={(word) => recordStage12WeakWord(word)}
        onComplete={(words) => {
          completeStage12LevelFlag(26, words);
          setActiveLevel(27);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  return (
    <Stage12MasteryAssessment
      onWeakWord={(word) => recordStage12WeakWord(word)}
      onComplete={(words) => {
        completeStage12LevelFlag(27, words);
        onNavigate({ name: 'journey' });
      }}
      onBack={() => onNavigate({ name: 'journey' })}
    />
  );
};
