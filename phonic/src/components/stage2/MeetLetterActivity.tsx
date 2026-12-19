import React from 'react';
import { GroupLetterSoundDiscovery } from '../tracing/GroupLetterSoundDiscovery';
import type { AlphabetLetterConfig } from './stage2Config';

interface MeetLetterActivityProps {
  config: AlphabetLetterConfig;
  alreadyCompleted?: boolean;
  showCasePair?: boolean;
  onComplete: (timeSpentMs: number) => void;
}

/**
 * Sound discovery card for an individual letter/sound without duplicating tracing.
 */
export const MeetLetterActivity: React.FC<MeetLetterActivityProps> = ({
  config,
  alreadyCompleted = false,
  onComplete,
}) => {
  const startRef = React.useRef(Date.now());

  return (
    <GroupLetterSoundDiscovery
      title={`Sound ${config.upper} ${config.letter}`}
      subtitle="Tap the card to hear its pure phonics sound."
      badgeLabel="Letter Sound Discovery"
      accentColor="blue"
      items={[
        {
          id: config.id,
          upper: config.upper,
          lower: config.letter,
          soundLabel: config.sound,
          audio: config.audio,
        },
      ]}
      exploredIds={alreadyCompleted ? [config.id] : []}
      onLetterExplored={() => {}}
      onContinue={() => onComplete(Date.now() - startRef.current)}
      continueLabel="Next Letter"
    />
  );
};
