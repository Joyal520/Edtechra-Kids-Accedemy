import React, { useEffect, useMemo, useState } from 'react';
import {
  useApp,
  type Stage14RoadmapLevelNumber,
} from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';
import {
  Stage14DiscoverStructureLevel,
  Stage14WelcomeLevel,
} from '../components/stage14/Stage14IntroLevels';
import {
  Stage14BreakWord,
  Stage14CompoundBuilders,
  Stage14CountSyllables,
  Stage14FindHiddenWords,
  Stage14SyllableDetectives,
} from '../components/stage14/Stage14SyllableCompoundLevels';
import {
  Stage14PrefixActivities,
  Stage14PrefixGroup1,
  Stage14PrefixGroup2,
  Stage14PrefixPower,
  Stage14SuffixActivities,
  Stage14SuffixGroup1,
  Stage14SuffixGroup2,
  Stage14SuffixGroup3,
  Stage14SuffixGroup4,
  Stage14SuffixPower,
} from '../components/stage14/Stage14PrefixSuffixLevels';
import {
  Stage14ChangeYToILesson,
  Stage14DoubleConsonantLesson,
  Stage14DropSilentELesson,
  Stage14SpellingRuleChallenge,
  Stage14SpellingRuleDetectives,
} from '../components/stage14/Stage14SpellingRuleLevels';
import {
  Stage14DiscoverSchwa,
  Stage14HearHiddenVowel,
  Stage14MasteryAssessment,
  Stage14SchwaDetectives,
  Stage14WordBuildingChallenge,
  Stage14WordDetectiveChallenge,
  Stage14WordStructureRevision,
} from '../components/stage14/Stage14SchwaAndCumulativeLevels';
import { Stage2PictureAssessment } from '../components/stage2/Stage2PictureAssessment';
import { buildStage14PictureSessionQuestions } from '../components/stage14/stage14PictureData';

interface Stage14WordDetectiveViewProps {
  initialLevel?: Stage14RoadmapLevelNumber;
  onNavigate: (route: AppRoute) => void;
}

export const Stage14WordDetectiveView: React.FC<Stage14WordDetectiveViewProps> = ({
  initialLevel = 1,
  onNavigate,
}) => {
  const {
    activeProfile,
    triggerLevelCelebration,
    completeStage14Level,
    recordStage14PictureQuestion,
    completeStage14PictureRecognition,
    recordStage14WeakWord,
  } = useApp();

  const s14 = activeProfile?.stage14Progress;
  const [activeLevel, setActiveLevel] = useState<Stage14RoadmapLevelNumber>(initialLevel);
  const pictureQuestions = useMemo(() => buildStage14PictureSessionQuestions(), []);

  useEffect(() => {
    setActiveLevel(initialLevel);
  }, [initialLevel]);

  const finishAndNext = (
    lvl: Stage14RoadmapLevelNumber,
    words: string[] = []
  ) => {
    completeStage14Level(lvl, words);
    if (lvl < 30) {
      setActiveLevel((lvl + 1) as Stage14RoadmapLevelNumber);
    } else {
      onNavigate({ name: 'journey' });
    }
  };

  const back = () => onNavigate({ name: 'journey' });

  switch (activeLevel) {
    case 1:
      return <Stage14WelcomeLevel onComplete={() => finishAndNext(1)} onBack={back} />;
    case 2:
      return <Stage14DiscoverStructureLevel onComplete={() => finishAndNext(2)} onBack={back} />;
    case 3:
      return <Stage14SyllableDetectives onComplete={() => finishAndNext(3)} onBack={back} />;
    case 4:
      return <Stage14CountSyllables onComplete={() => finishAndNext(4)} onBack={back} />;
    case 5:
      return <Stage14BreakWord onComplete={() => finishAndNext(5)} onBack={back} />;
    case 6:
      return <Stage14CompoundBuilders onComplete={() => finishAndNext(6)} onBack={back} />;
    case 7:
      return <Stage14FindHiddenWords onComplete={() => finishAndNext(7)} onBack={back} />;
    case 8:
      return <Stage14PrefixPower onComplete={() => finishAndNext(8)} onBack={back} />;
    case 9:
      return <Stage14PrefixGroup1 onComplete={() => finishAndNext(9)} onBack={back} />;
    case 10:
      return <Stage14PrefixGroup2 onComplete={() => finishAndNext(10)} onBack={back} />;
    case 11:
      return <Stage14PrefixActivities onComplete={() => finishAndNext(11)} onBack={back} />;
    case 12:
      return <Stage14SuffixPower onComplete={() => finishAndNext(12)} onBack={back} />;
    case 13:
      return <Stage14SuffixGroup1 onComplete={() => finishAndNext(13)} onBack={back} />;
    case 14:
      return <Stage14SuffixGroup2 onComplete={() => finishAndNext(14)} onBack={back} />;
    case 15:
      return <Stage14SuffixGroup3 onComplete={() => finishAndNext(15)} onBack={back} />;
    case 16:
      return <Stage14SuffixGroup4 onComplete={() => finishAndNext(16)} onBack={back} />;
    case 17:
      return <Stage14SuffixActivities onComplete={() => finishAndNext(17)} onBack={back} />;
    case 18:
      return <Stage14SpellingRuleDetectives onComplete={() => finishAndNext(18)} onBack={back} />;
    case 19:
      return <Stage14DoubleConsonantLesson onComplete={() => finishAndNext(19)} onBack={back} />;
    case 20:
      return <Stage14DropSilentELesson onComplete={() => finishAndNext(20)} onBack={back} />;
    case 21:
      return <Stage14ChangeYToILesson onComplete={() => finishAndNext(21)} onBack={back} />;
    case 22:
      return <Stage14SpellingRuleChallenge onComplete={() => finishAndNext(22)} onBack={back} />;
    case 23:
      return <Stage14DiscoverSchwa onComplete={() => finishAndNext(23)} onBack={back} />;
    case 24:
      return <Stage14HearHiddenVowel onComplete={() => finishAndNext(24)} onBack={back} />;
    case 25:
      return (
        <Stage14SchwaDetectives
          onWeakWord={(w) => recordStage14WeakWord(w)}
          onComplete={(words) => finishAndNext(25, words)}
          onBack={back}
        />
      );
    case 26:
      return (
        <Stage14WordBuildingChallenge
          onWeakWord={(w) => recordStage14WeakWord(w)}
          onComplete={(words) => finishAndNext(26, words)}
          onBack={back}
        />
      );
    case 27:
      return (
        <Stage2PictureAssessment
          customQuestions={pictureQuestions}
          savedProgress={s14?.pictureRecognition}
          onQuestionResult={(outcome, deltaMs) =>
            recordStage14PictureQuestion(outcome, deltaMs)
          }
          onComplete={(totalMs) => {
            completeStage14PictureRecognition(totalMs);
            triggerLevelCelebration({
              key: 'stage14-level27',
              stage: 14,
              level: 27,
              xpEarned: 50,
              starsEarned: 3,
            });
            setActiveLevel(28);
          }}
          onBackToRoadmap={back}
        />
      );
    case 28:
      return <Stage14WordStructureRevision onComplete={() => finishAndNext(28)} onBack={back} />;
    case 29:
      return (
        <Stage14WordDetectiveChallenge
          onWeakWord={(w) => recordStage14WeakWord(w)}
          onComplete={(words) => finishAndNext(29, words)}
          onBack={back}
        />
      );
    case 30:
      return (
        <Stage14MasteryAssessment
          onWeakWord={(w) => recordStage14WeakWord(w)}
          onComplete={(words) => finishAndNext(30, words)}
          onBack={back}
        />
      );
  }
};
