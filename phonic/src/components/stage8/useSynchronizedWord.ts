import { useCallback, useEffect, useRef, useState } from 'react';
import { audioEngine } from '../../audio/audioEngine';
import { useApp } from '../../store/AppContext';
import { STAGE8_WORD_TIMINGS, type Stage8WordTiming } from './stage8WordTimings';

const getStage8WordTiming = (word: string): Stage8WordTiming | undefined =>
  STAGE8_WORD_TIMINGS[word.toLowerCase()];

export interface UseSynchronizedWordOptions {
  getTiming?: (word: string) => Stage8WordTiming | undefined;
}

export function useSynchronizedWord(options?: UseSynchronizedWordOptions) {
  const getTiming = options?.getTiming ?? getStage8WordTiming;
  const { settings } = useApp();
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [activeLetterIdx, setActiveLetterIdx] = useState<number>(-1);
  const [isLoading, setIsLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const tokenRef = useRef(0);

  const stopWord = useCallback(() => {
    tokenRef.current += 1;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setActiveWord(null);
    setActiveLetterIdx(-1);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    return () => {
      stopWord();
      audioEngine.stopSpeech();
    };
  }, [stopWord]);

  const playWord = useCallback(
    (word: string) => {
      stopWord();
      audioEngine.stopSpeech();
      setAudioError(null);

      const clean = word.toLowerCase();
      const timing = getTiming(clean);
      if (!settings.soundEnabled || !timing) {
        if (!timing) setAudioError(`Audio unavailable for "${word}"`);
        return;
      }

      const token = ++tokenRef.current;
      setActiveWord(word.toUpperCase());
      setActiveLetterIdx(0);
      setIsLoading(true);

      const audio = new Audio(timing.audioUrl);
      audio.volume = settings.volume;
      audioRef.current = audio;

      const tick = () => {
        if (token !== tokenRef.current || !audioRef.current) return;
        const t = audioRef.current.currentTime;
        let idx = -1;
        for (let i = 0; i < timing.letters.length; i++) {
          if (t >= timing.letters[i].startSec) idx = i;
        }
        setActiveLetterIdx(idx);
        if (!audioRef.current.paused && !audioRef.current.ended) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };

      audio.addEventListener('canplaythrough', () => {
        if (token === tokenRef.current) setIsLoading(false);
      });

      audio.addEventListener('ended', () => {
        if (token !== tokenRef.current) return;
        stopWord();
      });

      audio.addEventListener('error', () => {
        if (token !== tokenRef.current) return;
        stopWord();
        setAudioError(`Could not load audio for ${word.toUpperCase()}`);
        audioEngine.speakWord(clean);
      });

      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (token === tokenRef.current) {
            setIsLoading(false);
            rafRef.current = requestAnimationFrame(tick);
          }
        }).catch(() => {
          if (token === tokenRef.current) {
            stopWord();
            audioEngine.speakWord(clean);
          }
        });
      } else {
        setIsLoading(false);
        rafRef.current = requestAnimationFrame(tick);
      }
    },
    [getTiming, settings.soundEnabled, settings.volume, stopWord]
  );

  return {
    activeWord,
    activeLetterIdx,
    isLoading,
    audioError,
    playWord,
    stopWord,
  };
}
