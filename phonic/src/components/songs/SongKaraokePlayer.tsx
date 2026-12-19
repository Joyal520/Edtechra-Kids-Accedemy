import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import type { PhonicsSong } from './songsTypes';
import {
  findActiveLineIndex,
  findActiveWordAtTime,
  formatTime,
  splitWordByPhonicsPatterns,
} from './karaokeSync';
import { SongIllustration } from './SongIllustration';

interface SongKaraokePlayerProps {
  song: PhonicsSong;
  completed?: boolean;
  onSongCompleted?: (songId: string) => void;
  onBack: () => void;
}

export const SongKaraokePlayer: React.FC<SongKaraokePlayerProps> = ({
  song,
  completed = false,
  onSongCompleted,
  onBack,
}) => {
  const { settings } = useApp();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lineRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [durationSec, setDurationSec] = useState(song.durationSec);
  const [highlightPhonics, setHighlightPhonics] = useState(true);
  const [audioError, setAudioError] = useState<string | null>(null);
  const hasReportedCompleteRef = useRef(false);

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const syncTimeFromAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setCurrentTimeSec(audio.currentTime);
  }, []);

  // Initialize / cleanup audio element when song changes
  useEffect(() => {
    stopRaf();
    setIsPlaying(false);
    setCurrentTimeSec(0);
    setDurationSec(song.durationSec);
    setAudioError(null);
    hasReportedCompleteRef.current = false;

    const audio = new Audio(song.audioUrl);
    audio.preload = 'auto';
    audio.volume = !settings.soundEnabled ? 0 : Math.min(1, Math.max(0, settings.volume ?? 0.9));
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDurationSec(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTimeSec(audio.currentTime);
    };

    const handleSeeked = () => {
      setCurrentTimeSec(audio.currentTime);
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
      setCurrentTimeSec(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTimeSec(audio.duration || song.durationSec);
      if (!hasReportedCompleteRef.current && onSongCompleted) {
        hasReportedCompleteRef.current = true;
        onSongCompleted(song.id);
      }
    };

    const handleError = () => {
      setIsPlaying(false);
      setAudioError('Could not load this song audio file.');
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('seeked', handleSeeked);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      stopRaf();
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('seeked', handleSeeked);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.src = '';
      audioRef.current = null;
    };
  }, [song.id, song.audioUrl, song.durationSec, stopRaf, onSongCompleted]);

  // Sync volume/mute changes live
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = !settings.soundEnabled
        ? 0
        : Math.min(1, Math.max(0, settings.volume ?? 0.9));
    }
  }, [settings.soundEnabled, settings.volume]);

  // 60fps requestAnimationFrame loop while playing for crisp word-by-word sync
  useEffect(() => {
    if (!isPlaying) {
      stopRaf();
      return;
    }

    const tick = () => {
      syncTimeFromAudio();
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      stopRaf();
    };
  }, [isPlaying, stopRaf, syncTimeFromAudio]);

  const activeWord = useMemo(
    () => findActiveWordAtTime(song.lines, currentTimeSec),
    [song.lines, currentTimeSec]
  );

  const activeLineIdx = useMemo(() => {
    if (activeWord) return activeWord.lineIdx;
    return findActiveLineIndex(song.lines, currentTimeSec);
  }, [activeWord, song.lines, currentTimeSec]);

  // Gently scroll active lyric line into view when it changes
  useEffect(() => {
    if (activeLineIdx < 0) return;
    const el = lineRefs.current[activeLineIdx];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeLineIdx]);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      return;
    }
    try {
      if (audio.ended || (durationSec > 0 && audio.currentTime >= durationSec - 0.05)) {
        audio.currentTime = 0;
        setCurrentTimeSec(0);
      }
      await audio.play();
    } catch {
      setAudioError('Playback was blocked. Tap Play again to start the song.');
    }
  };

  const handleRestart = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setCurrentTimeSec(0);
    try {
      await audio.play();
    } catch {
      // If autoplay fails, at least reset to 0:00
      setIsPlaying(false);
    }
  };

  const handleSeek = (nextTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.max(0, Math.min(durationSec || song.durationSec, nextTime));
    audio.currentTime = clamped;
    setCurrentTimeSec(clamped);
  };

  const handleWordClick = async (startSec: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = startSec;
    setCurrentTimeSec(startSec);
    if (!isPlaying) {
      try {
        await audio.play();
      } catch {
        // ignore
      }
    }
  };

  const progressPct =
    durationSec > 0 ? Math.min(100, Math.max(0, (currentTimeSec / durationSec) * 100)) : 0;

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-sm shadow-xs transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Songs</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHighlightPhonics((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-extrabold border transition ${
              highlightPhonics
                ? 'bg-rose-50 border-rose-200 text-rose-700'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              Phonics Letters ({song.targetGrapheme}): {highlightPhonics ? 'ON' : 'OFF'}
            </span>
          </button>

          {completed && (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-emerald-100 text-emerald-800 text-xs font-extrabold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Sung!</span>
            </span>
          )}
        </div>
      </div>

      {/* Song Header + Controls Card */}
      <div
        className={`rounded-3xl bg-gradient-to-br ${song.theme.cardBg} border-2 ${song.theme.cardBorder} shadow-md p-5 sm:p-7 space-y-5`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <SongIllustration kind={song.theme.illustration} size={76} />

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${song.theme.badgeBg} ${song.theme.badgeText}`}
              >
                <Music className="w-3.5 h-3.5" />
                <span>{song.targetSoundLabel}</span>
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/80 text-slate-700 text-xs font-bold border border-white">
                {formatTime(durationSec)}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#172554] leading-tight">
              {song.title}
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-slate-600">
              Follow the glowing word as you sing! Tap any word to jump to that part.
            </p>
          </div>
        </div>

        {/* Audio Error Banner if any */}
        {audioError && (
          <div className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-bold text-rose-700 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{audioError}</span>
          </div>
        )}

        {/* Progress Bar + Timers */}
        <div className="bg-white/90 backdrop-blur-xs rounded-2xl p-4 border border-white shadow-xs space-y-3">
          <div className="space-y-1.5">
            <div className="relative flex items-center">
              <input
                type="range"
                aria-label="Song playback position"
                min={0}
                max={durationSec || song.durationSec}
                step={0.05}
                value={Math.min(currentTimeSec, durationSec || song.durationSec)}
                onChange={(e) => handleSeek(Number(e.target.value))}
                className="w-full h-3 rounded-full appearance-none cursor-pointer accent-[#2563EB] bg-slate-200"
                style={{
                  background: `linear-gradient(to right, ${song.theme.accentHex} ${progressPct}%, #E2E8F0 ${progressPct}%)`,
                }}
              />
            </div>

            <div className="flex items-center justify-between text-xs font-extrabold text-slate-600 tabular-nums">
              <span>{formatTime(currentTimeSec)}</span>
              <span>{formatTime(durationSec)}</span>
            </div>
          </div>

          {/* Transport Controls */}
          <div className="flex items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart song"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 font-extrabold text-sm transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restart</span>
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause song' : 'Play song'}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#172554] hover:bg-[#1e3a8a] active:scale-95 text-white font-display font-extrabold text-base shadow-md transition"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5 fill-current" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>{currentTimeSec > 0.2 ? 'Resume' : 'Play Song'}</span>
                </>
              )}
            </button>

            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-slate-50 text-slate-500 text-xs font-bold">
              <Volume2 className="w-4 h-4" />
              <span>{!settings.soundEnabled ? 'Muted' : 'Sound On'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Karaoke Lyrics Stage */}
      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="font-display text-lg font-extrabold text-[#172554]">
            Sing-Along Lyrics
          </h2>
          <div className="flex items-center gap-3 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-slate-600">
              <span className="w-3 h-3 rounded-full bg-amber-300 border border-amber-500 inline-block" />
              Current word
            </span>
            {highlightPhonics && (
              <span className="inline-flex items-center gap-1.5 text-rose-700">
                <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                Target sound ({song.targetGrapheme})
              </span>
            )}
          </div>
        </div>

        {!song.hasLyrics || song.lines.length === 0 ? (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 text-center space-y-2">
            <AlertTriangle className="w-8 h-8 text-amber-600 mx-auto" />
            <div className="font-display text-lg font-extrabold text-amber-900">
              Lyrics Not Available Yet
            </div>
            <p className="text-sm font-medium text-amber-800">
              No matching lyrics were supplied for this track. You can still listen to the audio
              using the player above.
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
            {song.lines.map((line, lineIdx) => {
              const isLineActive = activeLineIdx === lineIdx;
              const isLinePast =
                activeLineIdx > lineIdx ||
                (activeLineIdx === -1 && currentTimeSec > line.endSec + 0.1);

              return (
                <div
                  key={line.id}
                  ref={(el) => {
                    lineRefs.current[lineIdx] = el;
                  }}
                  className={`rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 transition-colors duration-200 ${
                    isLineActive
                      ? 'bg-sky-50/90 border-2 border-sky-200 shadow-xs'
                      : isLinePast
                        ? 'bg-slate-50/60 border border-transparent opacity-80'
                        : 'bg-white border border-slate-100'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-2 font-phonics text-xl sm:text-2xl md:text-[26px] leading-relaxed font-bold">
                    {line.words.map((w, wordIdx) => {
                      const isSung =
                        activeWord?.lineIdx === lineIdx && activeWord?.wordIdx === wordIdx;
                      const segments = highlightPhonics
                        ? splitWordByPhonicsPatterns(w.text, song.highlightPatterns)
                        : [{ text: w.text, isTarget: false }];

                      return (
                        <button
                          key={`${line.id}-w-${wordIdx}`}
                          type="button"
                          onClick={() => handleWordClick(w.startSec)}
                          className={`inline-flex items-baseline rounded-xl px-2 py-0.5 transition-all duration-150 cursor-pointer focus-visible:outline-2 ${
                            isSung
                              ? 'bg-amber-300 text-[#172554] scale-105 shadow-sm ring-2 ring-amber-400'
                              : 'text-[#172554] hover:bg-slate-100'
                          }`}
                        >
                          {segments.map((seg, segIdx) => (
                            <span
                              key={segIdx}
                              className={
                                seg.isTarget
                                  ? isSung
                                    ? 'text-rose-700 underline decoration-rose-600 decoration-2 underline-offset-4 font-extrabold'
                                    : 'text-rose-600 underline decoration-rose-400/80 decoration-2 underline-offset-4 font-extrabold'
                                  : undefined
                              }
                            >
                              {seg.text}
                            </span>
                          ))}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
