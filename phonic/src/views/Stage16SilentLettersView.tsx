import React, { useEffect, useState } from 'react';
import {
  useApp,
  type Stage16RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import {
  Stage16DiscoverSilentLetters,
  Stage16WelcomeLevel,
} from '../components/stage16/Stage16IntroLevels';
import {
  Stage16GroupActivities,
  Stage16MeetSilentGroup,
} from '../components/stage16/Stage16GroupLevels';
import {
  Stage16BuildWordLevel,
  Stage16ListenChooseLevel,
  Stage16MasteryAssessment,
  Stage16MixedFindSilentLevel,
  Stage16ReadingLevel,
  Stage16RevisionLevel,
} from '../components/stage16/Stage16PracticeAndMasteryLevels';

interface Stage16SilentLettersViewProps {
  initialLevel?: Stage16RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage16SilentLettersView: React.FC<
  Stage16SilentLettersViewProps
> = ({ initialLevel = 1, onNavigate }) => {
  const { completeStage16Level } = useApp();
  const [activeLevel, setActiveLevel] = useState<Stage16RoadmapLevelNumber>(initialLevel);

  useEffect(() => {
    setActiveLevel(initialLevel);
  }, [initialLevel]);

  const back = () => onNavigate({ name: 'journey' });
  const finishAndNext = (lvl: Stage16RoadmapLevelNumber, words: string[] = []) => {
    completeStage16Level(lvl, words);
    if (lvl < 30) {
      setActiveLevel((lvl + 1) as Stage16RoadmapLevelNumber);
    } else {
      onNavigate({ name: 'journey' });
    }
  };

  if (activeLevel === 1) {
    return <Stage16WelcomeLevel onComplete={() => finishAndNext(1)} onBack={back} />;
  }
  if (activeLevel === 2) {
    return <Stage16DiscoverSilentLetters onComplete={() => finishAndNext(2)} onBack={back} />;
  }
  if (activeLevel >= 3 && activeLevel <= 24) {
    const offset = activeLevel - 3;
    const groupId = Math.floor(offset / 2) + 1;
    const isMeet = offset % 2 === 0;
    if (isMeet) {
      return (
        <Stage16MeetSilentGroup
          key={`s16-meet-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          onComplete={() => finishAndNext(activeLevel)}
          onBack={back}
        />
      );
    }
    return (
      <Stage16GroupActivities
        key={`s16-act-${groupId}`}
        groupId={groupId}
        levelNumber={activeLevel}
        onComplete={() => finishAndNext(activeLevel)}
        onBack={back}
      />
    );
  }

  switch (activeLevel) {
    case 25:
      return <Stage16MixedFindSilentLevel onComplete={() => finishAndNext(25)} onBack={back} />;
    case 26:
      return <Stage16ListenChooseLevel onComplete={() => finishAndNext(26)} onBack={back} />;
    case 27:
      return <Stage16BuildWordLevel onComplete={() => finishAndNext(27)} onBack={back} />;
    case 28:
      return <Stage16ReadingLevel onComplete={() => finishAndNext(28)} onBack={back} />;
    case 29:
      return <Stage16RevisionLevel onComplete={() => finishAndNext(29)} onBack={back} />;
    case 30:
      return (
        <Stage16MasteryAssessment
          onComplete={(words) => finishAndNext(30, words)}
          onBack={back}
        />
      );
  }
};
