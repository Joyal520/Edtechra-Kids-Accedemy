import React from 'react';
import type {
  Stage2PracticeActivityProgress,
  Stage2PracticeQuestionOutcome,
} from '../../store/AppContext';
import { Stage3ImageRecognitionView } from '../stage3/Stage3ImageRecognitionView';
import {
  STAGE4_PICTURE_ITEMS,
  buildRandomizedStage4Challenge,
} from './stage4PictureRecognitionData';

interface Stage4ImageRecognitionViewProps {
  mode: 'learn' | 'challenge';
  learnCompleted: boolean;
  reviewedIds: string[];
  challengeProgress?: Stage2PracticeActivityProgress;
  onLearnItemViewed: (itemId: string) => void;
  onLearnComplete: () => void;
  onStartChallenge: () => void;
  onChallengeQuestionResult: (outcome: Stage2PracticeQuestionOutcome, deltaMs: number) => void;
  onChallengeComplete: (totalTimeSpentMs: number) => void;
  onBackToRoadmap: () => void;
}

export const Stage4ImageRecognitionView: React.FC<Stage4ImageRecognitionViewProps> = (props) => (
  <Stage3ImageRecognitionView
    {...props}
    items={STAGE4_PICTURE_ITEMS}
    buildChallenge={buildRandomizedStage4Challenge}
    stageCompletedLabel="Stage 4 Completed"
  />
);
