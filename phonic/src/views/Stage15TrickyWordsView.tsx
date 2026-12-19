import React, { useEffect, useState } from 'react';
import { BookMarked } from 'lucide-react';
import {
  useApp,
  type Stage15RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import {
  Stage15DiscoverTrickyWords,
  Stage15WelcomeLevel,
} from '../components/stage15/Stage15IntroLevels';
import {
  Stage15GroupActivities,
  Stage15MeetTrickyGroup,
} from '../components/stage15/Stage15GroupLevels';
import {
  Stage15BuildWordLevel,
  Stage15CompleteSentenceLevel,
  Stage15CumulativeLevel,
  Stage15FindTrickyPartLevel,
  Stage15ListenChooseLevel,
  Stage15ReadingLevel,
  Stage15SpellingLevel,
} from '../components/stage15/Stage15PracticeAndMasteryLevels';
import { MyTrickyWordsCollection } from '../components/stage15/MyTrickyWordsCollection';

interface Stage15TrickyWordsViewProps {
  initialLevel?: Stage15RoadmapLevelNumber;
  initialShowCollection?: boolean;
  onNavigate: (route: AppRoute) => void;
}

export const Stage15TrickyWordsView: React.FC<Stage15TrickyWordsViewProps> = ({
  initialLevel = 1,
  initialShowCollection = false,
  onNavigate,
}) => {
  const { completeStage15Level, recordStage15WordRevision } = useApp();
  const [activeLevel, setActiveLevel] = useState<Stage15RoadmapLevelNumber>(initialLevel);
  const [showCollection, setShowCollection] = useState(initialShowCollection);

  useEffect(() => {
    setActiveLevel(initialLevel);
  }, [initialLevel]);

  useEffect(() => {
    setShowCollection(initialShowCollection);
  }, [initialShowCollection]);

  if (showCollection) {
    return <MyTrickyWordsCollection onBack={() => setShowCollection(false)} />;
  }

  const back = () => onNavigate({ name: 'journey' });
  const finishAndNext = (lvl: Stage15RoadmapLevelNumber, words: string[] = []) => {
    completeStage15Level(lvl, words);
    if (lvl < 26) {
      setActiveLevel((lvl + 1) as Stage15RoadmapLevelNumber);
    } else {
      onNavigate({ name: 'journey' });
    }
  };

  const renderLevel = () => {
    if (activeLevel === 1) {
      return <Stage15WelcomeLevel onComplete={() => finishAndNext(1)} onBack={back} />;
    }
    if (activeLevel === 2) {
      return <Stage15DiscoverTrickyWords onComplete={() => finishAndNext(2)} onBack={back} />;
    }
    if (activeLevel >= 3 && activeLevel <= 18) {
      const offset = activeLevel - 3;
      const groupId = Math.floor(offset / 2) + 1;
      const isMeet = offset % 2 === 0;
      if (isMeet) {
        return (
          <Stage15MeetTrickyGroup
            key={`s15-meet-${groupId}`}
            groupId={groupId}
            levelNumber={activeLevel}
            onWordSeen={(w) => recordStage15WordRevision(w, true, true)}
            onComplete={() => finishAndNext(activeLevel)}
            onBack={back}
          />
        );
      }
      return (
        <Stage15GroupActivities
          key={`s15-act-${groupId}`}
          groupId={groupId}
          levelNumber={activeLevel}
          onWordOutcome={(w, correct) => recordStage15WordRevision(w, correct)}
          onComplete={() => finishAndNext(activeLevel)}
          onBack={back}
        />
      );
    }
    switch (activeLevel) {
      case 19:
        return <Stage15FindTrickyPartLevel onWordOutcome={(w, ok) => recordStage15WordRevision(w, ok)} onComplete={() => finishAndNext(19)} onBack={back} />;
      case 20:
        return <Stage15BuildWordLevel onWordOutcome={(w, ok) => recordStage15WordRevision(w, ok)} onComplete={() => finishAndNext(20)} onBack={back} />;
      case 21:
        return <Stage15ListenChooseLevel onWordOutcome={(w, ok) => recordStage15WordRevision(w, ok)} onComplete={() => finishAndNext(21)} onBack={back} />;
      case 22:
        return <Stage15CompleteSentenceLevel onWordOutcome={(w, ok) => recordStage15WordRevision(w, ok)} onComplete={() => finishAndNext(22)} onBack={back} />;
      case 23:
        return <Stage15ReadingLevel onComplete={() => finishAndNext(23)} onBack={back} />;
      case 24:
        return <Stage15SpellingLevel onWordOutcome={(w, ok) => recordStage15WordRevision(w, ok)} onComplete={() => finishAndNext(24)} onBack={back} />;
      case 25:
        return (
          <Stage15CumulativeLevel
            levelNumber={25}
            title="Tricky Words Revision"
            onWordOutcome={(w, ok) => recordStage15WordRevision(w, ok)}
            onComplete={(words) => finishAndNext(25, words)}
            onBack={back}
          />
        );
      case 26:
        return (
          <Stage15CumulativeLevel
            levelNumber={26}
            title="Stage 15 Mastery"
            onWordOutcome={(w, ok) => recordStage15WordRevision(w, ok)}
            onComplete={(words) => finishAndNext(26, words)}
            onBack={back}
          />
        );
    }
  };

  return (
    <div className="space-y-4">
      <div className="max-w-3xl mx-auto flex justify-end">
        <button
          type="button"
          onClick={() => setShowCollection(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-xs shadow-sm transition"
        >
          <BookMarked className="w-4 h-4" />
          <span>MY TRICKY WORDS (300)</span>
        </button>
      </div>
      {renderLevel()}
    </div>
  );
};
