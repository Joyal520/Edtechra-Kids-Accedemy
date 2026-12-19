import React, { useEffect, useMemo, useState } from 'react';
import {
  useApp,
  type Stage13RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import {
  Stage13DiscoverAlternativeConsonants,
  Stage13OneSoundManySpellings,
} from '../components/stage13/Stage13DiscoverLevels';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import {
  getStage13WordGroup,
  STAGE13_SPECIAL_WORD_NOTES,
} from '../components/stage13/stage13WordGroups';
import { Stage13GroupActivities } from '../components/stage13/Stage13GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { buildStage13PictureSessionQuestions } from '../components/stage13/stage13PictureData';
import {
  Stage13MasteryAssessment,
  Stage13RevisionView,
} from '../components/stage13/Stage13CumulativeLevels';
import { getStage13WordLevelDescriptor } from '../components/stage2/wordGroupLevels';

interface Stage13AlternativeConsonantsViewProps {
  initialLevel?: Stage13RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage13AlternativeConsonantsView: React.FC<
  Stage13AlternativeConsonantsViewProps
> = ({ initialLevel = 1, onNavigate }) => {
  const {
    activeProfile,
    triggerLevelCelebration,
    recordStage13SoundExplored,
    recordStage13WordCompleted,
    recordStage13PracticeQuestion,
    completeStage13PracticeActivity,
    recordStage13PictureQuestion,
    completeStage13PictureRecognition,
    recordStage13WeakWord,
    completeStage13LevelFlag,
  } = useApp();

  const s13 = activeProfile?.stage13Progress;
  const [activeLevel, setActiveLevel] = useState<Stage13RoadmapLevelNumber>(initialLevel);
  const pictureQuestions = useMemo(() => buildStage13PictureSessionQuestions(), []);

  useEffect(() => {
    setActiveLevel(initialLevel);
  }, [initialLevel]);

  if (activeLevel === 1) {
    return (
      <Stage13DiscoverAlternativeConsonants
        onComplete={() => {
          completeStage13LevelFlag(1, []);
          setActiveLevel(2);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  if (activeLevel === 2) {
    return (
      <Stage13OneSoundManySpellings
        exploredSounds={s13?.exploredSounds ?? []}
        onSoundExplored={(soundLabel) => recordStage13SoundExplored(soundLabel)}
        onComplete={() => {
          completeStage13LevelFlag(2, []);
          setActiveLevel(3);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  const wordDescriptor = getStage13WordLevelDescriptor(activeLevel);
  if (wordDescriptor) {
    const groupId = wordDescriptor.groupId;
    const group = getStage13WordGroup(groupId);
    const groupProg = s13?.wordLearning?.groups?.[groupId];

    if (wordDescriptor.kind === 'blending') {
      return (
        <Stage2WordLesson
          key={`s13-lesson-${groupId}`}
          groupId={groupId}
          customWords={group.words}
          badgeLabel={`Stage 13 · ${group.soundLabel}`}
          specialWordNotes={STAGE13_SPECIAL_WORD_NOTES}
          completeButtonLabel="Start Activities"
          backButtonLabel="Roadmap"
          summaryBackLabel="Back to Roadmap"
          completedEntryIds={groupProg?.completedEntryIds ?? []}
          onWordCompleted={(entryId, word, total) =>
            recordStage13WordCompleted(groupId, entryId, word, total)
          }
          onStartPractice={() =>
            setActiveLevel((activeLevel + 1) as Stage13RoadmapLevelNumber)
          }
          onBackToGroups={() => onNavigate({ name: 'journey' })}
        />
      );
    }

    return (
      <Stage13GroupActivities
        key={`s13-act-${groupId}`}
        groupId={groupId}
        levelNumber={activeLevel}
        savedListen={groupProg?.practice?.listenAndTap}
        savedMissing={groupProg?.practice?.missingLetter}
        onQuestionResult={(actId, outcome, deltaMs) =>
          recordStage13PracticeQuestion(groupId, actId, outcome, deltaMs)
        }
        onActivityComplete={(actId, totalMs) =>
          completeStage13PracticeActivity(groupId, actId, totalMs)
        }
        onLevelComplete={() => {
          triggerLevelCelebration({
            key: `stage13-level${activeLevel}`,
            stage: 13,
            level: activeLevel,
            xpEarned: 50,
            starsEarned: 3,
          });
          setActiveLevel((activeLevel + 1) as Stage13RoadmapLevelNumber);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  if (activeLevel === 27) {
    return (
      <Stage2PictureAssessment
        customQuestions={pictureQuestions}
        savedProgress={s13?.pictureRecognition}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage13PictureQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage13PictureRecognition(totalMs);
          triggerLevelCelebration({
            key: 'stage13-level27',
            stage: 13,
            level: 27,
            xpEarned: 50,
            starsEarned: 3,
          });
          setActiveLevel(28);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  if (activeLevel === 28) {
    return (
      <Stage13RevisionView
        onWeakWord={(word) => recordStage13WeakWord(word)}
        onComplete={(words) => {
          completeStage13LevelFlag(28, words);
          setActiveLevel(29);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  return (
    <Stage13MasteryAssessment
      onWeakWord={(word) => recordStage13WeakWord(word)}
      onComplete={(words) => {
        completeStage13LevelFlag(29, words);
        onNavigate({ name: 'journey' });
      }}
      onBack={() => onNavigate({ name: 'journey' })}
    />
  );
};
