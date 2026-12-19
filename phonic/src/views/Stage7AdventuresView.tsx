import React, { useEffect, useState } from 'react';
import {
  useApp,
  type Stage7RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import {
  Stage7DiscoverBlends,
  Stage7LetsBlendSounds,
} from '../components/stage7/Stage7DiscoverBlends';
import { Stage2WordLesson } from '../components/stage2/Stage2WordLesson';
import { getStage7WordGroup } from '../components/stage7/stage7WordGroups';
import { Stage7GroupActivities } from '../components/stage7/Stage7GroupActivities';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { STAGE7_LEVEL23_PICTURE_QUESTIONS } from '../components/stage7/stage7PictureData';
import {
  Stage7BlendRevision,
  Stage7MasteryAssessment,
  Stage7SuffixChallenge,
} from '../components/stage7/Stage7CumulativeLevels';
import { getStage7WordLevelDescriptor } from '../components/stage2/wordGroupLevels';

interface Stage7AdventuresViewProps {
  initialLevel?: Stage7RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage7AdventuresView: React.FC<Stage7AdventuresViewProps> = ({
  initialLevel = 1,
  onNavigate,
}) => {
  const {
    activeProfile,
    completeStage7LevelFlag,
    recordStage7WordCompleted,
    recordStage7PracticeQuestion,
    completeStage7PracticeActivity,
    recordStage7PictureQuestion,
    completeStage7PictureRecognition,
    recordStage7WeakWord,
  } = useApp();

  const s7 = activeProfile?.stage7Progress;
  const [activeLevel, setActiveLevel] = useState<Stage7RoadmapLevelNumber>(initialLevel);

  useEffect(() => {
    setActiveLevel(initialLevel);
  }, [initialLevel]);

  // Level 1: Discover Consonant Blends
  if (activeLevel === 1) {
    return (
      <Stage7DiscoverBlends
        onComplete={() => {
          completeStage7LevelFlag(1);
          setActiveLevel(2);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 2: Let's Blend Sounds
  if (activeLevel === 2) {
    return (
      <Stage7LetsBlendSounds
        onComplete={() => {
          completeStage7LevelFlag(2);
          setActiveLevel(3);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Levels 3–22: 10 Word Groups (Odd = Meet My Words, Even = Activities)
  if (activeLevel >= 3 && activeLevel <= 22) {
    const desc = getStage7WordLevelDescriptor(activeLevel);
    if (desc) {
      const { groupId, kind } = desc;
      const gProg = s7?.wordLearning?.groups?.[groupId];

      if (kind === 'blending') {
        const groupCfg = getStage7WordGroup(groupId);
        return (
          <Stage2WordLesson
            key={`s7-meet-${groupId}`}
            groupId={groupId}
            customWords={groupCfg.words}
            badgeLabel={`Stage 7 · Level ${activeLevel} of 26 · ${groupCfg.title}`}
            completeButtonLabel={`Next: Level ${activeLevel + 1} (Activities)`}
            backButtonLabel="Roadmap"
            summaryBackLabel="Roadmap"
            completedEntryIds={gProg?.completedEntryIds ?? []}
            onWordCompleted={(entryId, word, total) =>
              recordStage7WordCompleted(groupId, entryId, word, total)
            }
            onStartPractice={() =>
              setActiveLevel((activeLevel + 1) as Stage7RoadmapLevelNumber)
            }
            onBackToGroups={() => onNavigate({ name: 'journey' })}
          />
        );
      }

      return (
        <Stage7GroupActivities
          key={`s7-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          savedListen={gProg?.practice?.listenAndTap}
          savedMissing={gProg?.practice?.missingLetter}
          onQuestionResult={(activityId, outcome, deltaMs) => {
            recordStage7PracticeQuestion(groupId, activityId, outcome, deltaMs);
            if (outcome.retries > 0) {
              recordStage7WeakWord(outcome.targetWord);
            }
          }}
          onActivityComplete={(activityId, totalMs) =>
            completeStage7PracticeActivity(groupId, activityId, totalMs)
          }
          onLevelComplete={() => {
            if (activeLevel < 22) {
              setActiveLevel((activeLevel + 1) as Stage7RoadmapLevelNumber);
            } else {
              setActiveLevel(23);
            }
          }}
          onBack={() => onNavigate({ name: 'journey' })}
        />
      );
    }
  }

  // Level 23: Picture Recognition
  if (activeLevel === 23) {
    return (
      <Stage2PictureAssessment
        customQuestions={STAGE7_LEVEL23_PICTURE_QUESTIONS}
        savedProgress={s7?.pictureRecognition}
        onQuestionResult={(outcome, deltaMs) =>
          recordStage7PictureQuestion(outcome, deltaMs)
        }
        onComplete={(totalMs) => {
          completeStage7PictureRecognition(totalMs);
          setActiveLevel(24);
        }}
        onBackToRoadmap={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 24: Blend Builders Revision
  if (activeLevel === 24) {
    return (
      <Stage7BlendRevision
        weakWords={s7?.weakWords ?? []}
        onComplete={(words) => {
          completeStage7LevelFlag(24, words);
          setActiveLevel(25);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 25: Suffix Challenge
  if (activeLevel === 25) {
    return (
      <Stage7SuffixChallenge
        onWeakWord={(word) => recordStage7WeakWord(word)}
        onComplete={(words) => {
          completeStage7LevelFlag(25, words);
          setActiveLevel(26);
        }}
        onBack={() => onNavigate({ name: 'journey' })}
      />
    );
  }

  // Level 26: Stage 7 Mastery (15 Questions)
  return (
    <Stage7MasteryAssessment
      onWeakWord={(word) => recordStage7WeakWord(word)}
      onComplete={(words) => {
        completeStage7LevelFlag(26, words);
        onNavigate({ name: 'journey' });
      }}
      onBack={() => onNavigate({ name: 'journey' })}
    />
  );
};
