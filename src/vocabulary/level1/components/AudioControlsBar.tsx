import { Volume2, VolumeX } from 'lucide-react';
import { useEffect, useState } from 'react';
import { audioManager } from '../audioManager';
import type { AudioController } from '../../level2/level2AudioManager';

interface AudioControlsBarProps {
  onReplay?: () => void;
  showReplay?: boolean;
  controller?: AudioController;
}

export function AudioControlsBar({
  onReplay,
  showReplay = true,
  controller = audioManager,
}: AudioControlsBarProps) {
  const [playing, setPlaying] = useState(controller.isPlaying());
  const [muted, setMuted] = useState(controller.isMuted());
  const [volume, setVolume] = useState(controller.getVolume());

  useEffect(() => {
    setPlaying(controller.isPlaying());
    setMuted(controller.isMuted());
    setVolume(controller.getVolume());
    return controller.subscribe(setPlaying);
  }, [controller]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    controller.setMuted(next);
  };

  const handleVolume = (val: number) => {
    setVolume(val);
    if (muted && val > 0) {
      setMuted(false);
      controller.setMuted(false);
    }
    controller.setVolume(val);
  };

  return (
    <div className="flex items-center gap-3">
      {showReplay && onReplay && (
        <button
          type="button"
          onClick={onReplay}
          disabled={playing}
          aria-label="Replay audio"
          className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-[#FFD978] bg-[#FFF4DB] text-[#3B2F2F] shadow-sm transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-55"
        >
          <Volume2 className={`h-6 w-6 text-[#F28B55] ${playing ? 'animate-pulse' : ''}`} />
        </button>
      )}

      <div className="hidden items-center gap-2 rounded-full border border-[#EADBC8] bg-[#FFF9EF] px-3 py-1.5 sm:flex">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          className="cursor-pointer text-[#6E5D57] hover:text-[#3B2F2F]"
        >
          {muted ? <VolumeX className="h-4 w-4 text-[#E98779]" /> : <Volume2 className="h-4 w-4" />}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={muted ? 0 : volume}
          onChange={(e) => handleVolume(Number(e.target.value))}
          aria-label="Audio volume"
          className="h-1.5 w-20 cursor-pointer accent-[#76BDB5]"
        />
      </div>
    </div>
  );
}
