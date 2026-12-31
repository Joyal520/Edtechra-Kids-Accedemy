import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Play, RotateCcw, Sparkles, Star, Volume2, X } from 'lucide-react';
import type { Level1Unit, Level1VocabItem } from '../../../data/level1Vocabulary';
import { LEVEL1_ALL_ITEMS } from '../../../data/level1Vocabulary';
import { audioManager } from '../audioManager';
import {
  addTimeSpent,
  LEVEL1_ACTIVITIES,
  markActivityCompleted,
  markItemsLearned,
  recordAttempt,
  type ActivityId,
} from '../progressStore';
import {
  generateFixedChoiceRounds,
  generateListenAndChooseRounds,
  generateListenAndFindRounds,
  generateListenAndRememberRounds,
  generateMissingPictureRounds,
  generateOddOneRounds,
  getSessionItems,
} from '../questionEngine';
import { AudioControlsBar } from './AudioControlsBar';
import { ConfettiBurst } from './ConfettiBurst';

interface ActivityRunnerProps {
  unit: Level1Unit;
  activityId: ActivityId;
  sessionIndex: number;
  onExit: () => void;
  onComplete: (nextActivityId?: ActivityId) => void;
}

export function ActivityRunner({
  unit,
  activityId,
  sessionIndex,
  onExit,
  onComplete,
}: ActivityRunnerProps) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [retriedRound, setRetriedRound] = useState(false);
  const [isPlaying, setIsPlaying] = useState(audioManager.isPlaying());
  const [finished, setFinished] = useState(false);

  // Sub-phases for Memory (04) and Missing Picture (07)
  const [memoryPhase, setMemoryPhase] = useState<'listen' | 'hide' | 'ask'>('listen');
  const [missingPhase, setMissingPhase] = useState<'observe' | 'hide' | 'ask'>('observe');

  // Drag state for Listen and Match (03)
  const [dragItemId, setDragItemId] = useState<string | null>(null);
  const [dropHot, setDropHot] = useState(false);
  const [matchedItem, setMatchedItem] = useState<Level1VocabItem | null>(null);
  const dropZoneRef = useRef<HTMLDivElement | null>(null);

  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    const unsub = audioManager.subscribe(setIsPlaying);
    startTimeRef.current = Date.now();
    return () => {
      unsub();
      audioManager.stop();
      const elapsedSec = Math.round((Date.now() - startTimeRef.current) / 1000);
      addTimeSpent(unit.id, elapsedSec);
    };
  }, [unit.id, activityId]);

  // Reset per-activity state when activityId or sessionIndex changes
  useEffect(() => {
    setRoundIdx(0);
    setCelebrate(false);
    setSuccessId(null);
    setWrongId(null);
    setRetriedRound(false);
    setFinished(false);
    setMatchedItem(null);
  }, [activityId, sessionIndex, unit.id]);

  // Data rounds per activity
  const learnItems = useMemo(
    () => getSessionItems(unit, sessionIndex),
    [unit, sessionIndex]
  );

  const findRounds = useMemo(
    () => (activityId === 'listen-find' ? generateListenAndFindRounds(unit, sessionIndex) : []),
    [activityId, unit, sessionIndex]
  );

  const matchRounds = useMemo(
    () => (activityId === 'listen-match' ? generateFixedChoiceRounds(unit, sessionIndex, 3) : []),
    [activityId, unit, sessionIndex]
  );

  const rememberRounds = useMemo(
    () => (activityId === 'listen-remember' ? generateListenAndRememberRounds(unit, sessionIndex) : []),
    [activityId, unit, sessionIndex]
  );

  const oddRounds = useMemo(
    () => (activityId === 'odd-one-out' ? generateOddOneRounds(unit, sessionIndex, LEVEL1_ALL_ITEMS) : []),
    [activityId, unit, sessionIndex]
  );

  const chooseRounds = useMemo(
    () => (activityId === 'listen-choose' ? generateListenAndChooseRounds(unit, sessionIndex) : []),
    [activityId, unit, sessionIndex]
  );

  const missingRounds = useMemo(
    () => (activityId === 'missing-picture' ? generateMissingPictureRounds(unit, sessionIndex) : []),
    [activityId, unit, sessionIndex]
  );

  const popRounds = useMemo(
    () => (activityId === 'listen-pop' ? generateFixedChoiceRounds(unit, sessionIndex, 4) : []),
    [activityId, unit, sessionIndex]
  );

  const totalRounds =
    activityId === 'listen-learn'
      ? learnItems.length
      : 5;

  // Preload upcoming audio
  useEffect(() => {
    const urls = unit.items.slice(0, 12).map((i) => i.audio);
    audioManager.preload(urls);
  }, [unit]);

  // Auto-play instruction for current round
  const playCurrentPrompt = useCallback(async () => {
    if (finished) return;

    if (activityId === 'listen-learn') {
      const item = learnItems[roundIdx];
      if (!item) return;
      await audioManager.playWord(item.audio, item.name);
      await new Promise((r) => window.setTimeout(r, 380));
      await audioManager.playPromptAndWord('say', item.audio, item.name);
    } else if (activityId === 'listen-find') {
      const r = findRounds[roundIdx];
      if (r) await audioManager.playPromptAndWord('find', r.target.audio, r.target.name);
    } else if (activityId === 'listen-match') {
      const r = matchRounds[roundIdx];
      if (r) await audioManager.playPromptAndWord('match', r.target.audio, r.target.name);
    } else if (activityId === 'listen-remember') {
      const r = rememberRounds[roundIdx];
      if (!r) return;
      if (memoryPhase === 'ask') {
        await audioManager.playPromptAndWord('where_is', r.target.audio, r.target.name);
      }
    } else if (activityId === 'odd-one-out') {
      await audioManager.playPrompt('odd_one', 'Which one does not belong?');
    } else if (activityId === 'listen-choose') {
      const r = chooseRounds[roundIdx];
      if (!r) return;
      if (r.mode === 'sound' && r.soundKind) {
        await audioManager.playNaturalSound(r.soundKind);
      } else if (r.clueText) {
        await audioManager.playClue(r.clueText);
      }
    } else if (activityId === 'missing-picture') {
      if (missingPhase === 'ask') {
        await audioManager.playPrompt('missing', 'Which picture is missing?');
      }
    } else if (activityId === 'listen-pop') {
      const r = popRounds[roundIdx];
      if (r) await audioManager.playPromptAndWord('pop', r.target.audio, r.target.name);
    }
  }, [
    finished,
    activityId,
    roundIdx,
    learnItems,
    findRounds,
    matchRounds,
    rememberRounds,
    memoryPhase,
    chooseRounds,
    missingPhase,
    popRounds,
  ]);

  // Sequence orchestration for Activity 04 (Listen and Remember)
  useEffect(() => {
    if (activityId !== 'listen-remember' || finished) return;
    const r = rememberRounds[roundIdx];
    if (!r) return;

    let cancelled = false;
    setMemoryPhase('listen');

    (async () => {
      await audioManager.playWordSequence(r.sequence, 420);
      if (cancelled) return;
      setMemoryPhase('hide');
      await new Promise((res) => window.setTimeout(res, 700));
      if (cancelled) return;
      setMemoryPhase('ask');
      await audioManager.playPromptAndWord('where_is', r.target.audio, r.target.name);
    })();

    return () => {
      cancelled = true;
    };
  }, [activityId, roundIdx, rememberRounds, finished]);

  // Sequence orchestration for Activity 07 (Missing Picture)
  useEffect(() => {
    if (activityId !== 'missing-picture' || finished) return;
    const r = missingRounds[roundIdx];
    if (!r) return;

    let cancelled = false;
    setMissingPhase('observe');

    const t1 = window.setTimeout(() => {
      if (cancelled) return;
      setMissingPhase('hide');
      window.setTimeout(() => {
        if (cancelled) return;
        setMissingPhase('ask');
        audioManager.playPrompt('missing', 'Which picture is missing?');
      }, 650);
    }, 2200);

    return () => {
      cancelled = true;
      window.clearTimeout(t1);
    };
  }, [activityId, roundIdx, missingRounds, finished]);

  // Auto-play prompt for standard rounds
  useEffect(() => {
    if (
      activityId === 'listen-remember' ||
      activityId === 'missing-picture' ||
      finished
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      playCurrentPrompt();
    }, 220);
    return () => window.clearTimeout(timer);
  }, [activityId, roundIdx, finished, playCurrentPrompt]);

  const finishActivity = useCallback(() => {
    markActivityCompleted(unit.id, activityId);
    if (activityId === 'listen-learn') {
      markItemsLearned(
        unit.id,
        learnItems.map((i) => i.id)
      );
    }
    audioManager.playFeedback('complete');
    setCelebrate(true);
    setFinished(true);
  }, [unit.id, activityId, learnItems]);

  const goPrevRound = useCallback(() => {
    setSuccessId(null);
    setWrongId(null);
    setMatchedItem(null);
    setRetriedRound(false);
    setCelebrate(false);
    setRoundIdx((prev) => Math.max(0, prev - 1));
  }, []);

  const advanceRound = useCallback(() => {
    setSuccessId(null);
    setWrongId(null);
    setMatchedItem(null);
    setRetriedRound(false);
    setCelebrate(false);
    if (roundIdx + 1 >= totalRounds) {
      finishActivity();
    } else {
      setRoundIdx((prev) => prev + 1);
    }
  }, [roundIdx, totalRounds, finishActivity]);

  // Keyboard navigation (Left/Right arrows) for Listen & Learn vocabulary cards
  useEffect(() => {
    if (activityId !== 'listen-learn' || finished) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && roundIdx > 0) goPrevRound();
      else if (e.key === 'ArrowRight') advanceRound();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activityId, finished, roundIdx, goPrevRound, advanceRound]);

  const handleAnswer = (chosen: Level1VocabItem, expectedId: string) => {
    if (successId || isPlaying) return;

    if (chosen.id === expectedId) {
      recordAttempt(unit.id, expectedId, true, retriedRound);
      markItemsLearned(unit.id, [expectedId]);
      setSuccessId(chosen.id);
      setCelebrate(true);
      audioManager.playFeedback(activityId === 'listen-pop' ? 'pop' : 'correct');
      window.setTimeout(() => {
        advanceRound();
      }, 1150);
    } else {
      recordAttempt(unit.id, expectedId, false, true);
      setRetriedRound(true);
      setWrongId(chosen.id);
      audioManager.playFeedback('wrong');
      window.setTimeout(() => {
        setWrongId((prev) => (prev === chosen.id ? null : prev));
      }, 650);
    }
  };

  const handleDropMatch = (item: Level1VocabItem, targetId: string) => {
    if (successId || isPlaying) return;
    if (item.id === targetId) {
      setMatchedItem(item);
      handleAnswer(item, targetId);
    } else {
      handleAnswer(item, targetId);
    }
  };

  // Pointer drag support for touchscreens in Activity 03
  const handlePointerUp = (item: Level1VocabItem, targetId: string, clientX: number, clientY: number) => {
    setDragItemId(null);
    setDropHot(false);
    const dz = dropZoneRef.current;
    if (!dz) return;
    const rect = dz.getBoundingClientRect();
    if (
      clientX >= rect.left - 20 &&
      clientX <= rect.right + 20 &&
      clientY >= rect.top - 20 &&
      clientY <= rect.bottom + 20
    ) {
      handleDropMatch(item, targetId);
    }
  };

  const nextActivityMeta = useMemo(() => {
    const idx = LEVEL1_ACTIVITIES.findIndex((a) => a.id === activityId);
    return idx >= 0 && idx + 1 < LEVEL1_ACTIVITIES.length
      ? LEVEL1_ACTIVITIES[idx + 1]
      : undefined;
  }, [activityId]);

  if (finished) {
    return (
      <div className="relative flex min-h-[75vh] flex-col items-center justify-center px-4 py-10 text-center">
        <ConfettiBurst active={true} />
        <div className="storybook-shadow w-full max-w-md rounded-[32px] border-2 border-[#FFD978] bg-[#FFF4DB] p-8">
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#FFF9EF] border-2 border-[#FFD978] shadow-sm">
            <Sparkles className="h-12 w-12 text-[#F28B55]" />
          </div>
          <img
            src={unit.coverImage}
            alt=""
            className="mx-auto mb-6 h-32 w-32 rounded-2xl bg-white object-contain p-2 shadow-xs"
          />
          <div className="flex flex-col gap-3">
            {nextActivityMeta && (
              <button
                type="button"
                onClick={() => onComplete(nextActivityMeta.id)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] px-7 py-4 font-display text-xl font-semibold text-white shadow-md transition-transform hover:scale-[1.02]"
              >
                <span>Next</span>
                <ArrowRight className="h-6 w-6" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onComplete(undefined)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#EADBC8] bg-[#FFF9EF] px-6 py-3.5 font-display text-lg font-semibold text-[#3B2F2F]"
            >
              <Check className="h-5 w-5 text-[#76BDB5]" />
              <span>Back to Unit</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (activityId === 'listen-learn' && learnItems[roundIdx]) {
    const currentItem = learnItems[roundIdx];
    const playWordOnly = () => audioManager.playWord(currentItem.audio, currentItem.name);
    const repeatWord = () => {
      audioManager.stop();
      audioManager.playWord(currentItem.audio, currentItem.name);
    };
    return (
      <div
        className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-cover bg-center bg-no-repeat px-3 py-4 sm:px-6 sm:py-6"
        style={{ backgroundImage: "url('/assets/vocabulary/bg-meadow.webp')" }}
      >
        <ConfettiBurst active={celebrate} />

        {/* Subtle top controls + centered circular progress dots & counter */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => {
              audioManager.stop();
              onExit();
            }}
            aria-label="Back to unit"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white/95 text-[#092B67] shadow-md transition-transform hover:scale-105"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div
            className="flex flex-wrap items-center justify-center gap-2 rounded-full border-2 border-white/80 bg-white/85 px-3.5 py-1.5 shadow-md backdrop-blur-sm sm:gap-2.5 sm:px-5"
            aria-label={`Progress ${roundIdx + 1} of ${totalRounds}`}
          >
            <div className="flex items-center gap-1.5 sm:gap-2">
              {Array.from({ length: totalRounds }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 rounded-full transition-all duration-300 sm:h-3 ${
                    i < roundIdx
                      ? 'w-2.5 bg-[#3CC456] sm:w-3'
                      : i === roundIdx
                      ? 'w-7 bg-[#FF9800] ring-2 ring-[#FFC629]/60 sm:w-8'
                      : 'w-2.5 bg-[#CBD5E1] sm:w-3'
                  }`}
                />
              ))}
            </div>
            <span className="ml-1 font-display text-xs font-extrabold text-[#092B67] sm:text-sm">
              {roundIdx + 1} / {totalRounds}
            </span>
          </div>

          <AudioControlsBar onReplay={playCurrentPrompt} showReplay={false} />
        </div>

        {/* Centered Vocabulary Card with Side Prev / Next Circular Buttons */}
        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center py-4 sm:py-6">
          <div className="flex w-full items-center justify-center gap-2 sm:gap-6">
            <button
              type="button"
              onClick={goPrevRound}
              disabled={roundIdx === 0}
              aria-label="Previous word"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white text-[#092B67] shadow-lg transition-all hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-14 sm:w-14"
            >
              <ArrowLeft className="h-5 w-5 sm:h-7 sm:w-7" />
            </button>

            <button
              type="button"
              onClick={playWordOnly}
              aria-label={`Hear ${currentItem.name}`}
              className="group flex w-full max-w-[300px] cursor-pointer flex-col items-center justify-between rounded-[34px] border-[5px] border-[#FFC629] bg-[#FFFDF5] p-5 shadow-[0_20px_45px_-12px_rgba(9,43,103,0.32)] ring-4 ring-[#F59E0B]/25 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] sm:max-w-[400px] sm:rounded-[40px] sm:p-7"
            >
              <div className="flex aspect-square w-full max-w-[230px] items-center justify-center sm:max-w-[290px]">
                <img
                  src={currentItem.image}
                  alt={currentItem.name}
                  className="animate-gentle-float h-full w-full object-contain drop-shadow-sm"
                />
              </div>
              <span className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#092B67] sm:mt-4 sm:text-5xl">
                {currentItem.name}
              </span>
            </button>

            <button
              type="button"
              onClick={advanceRound}
              aria-label={roundIdx + 1 >= totalRounds ? 'Finish words' : 'Next word'}
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white text-[#092B67] shadow-lg transition-all hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
            >
              <ArrowRight className="h-5 w-5 sm:h-7 sm:w-7" />
            </button>
          </div>

          {/* Audio Controls: Listen • Play (Prominent Orange/Yellow) • Repeat */}
          <div className="mt-6 flex items-center justify-center gap-3 sm:mt-8 sm:gap-5">
            <button
              type="button"
              onClick={playWordOnly}
              aria-label="Listen to pronunciation"
              className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-white bg-white/95 px-4 py-2.5 text-[#092B67] shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95 sm:flex-row sm:gap-2 sm:rounded-full sm:px-6 sm:py-3"
            >
              <Volume2 className="h-5 w-5 text-[#1261C9] sm:h-6 sm:w-6" />
              <span className="font-display text-xs font-bold sm:text-base">Listen</span>
            </button>

            <button
              type="button"
              onClick={playCurrentPrompt}
              aria-label="Play learning audio"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-[3px] border-white bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-[0_12px_28px_-6px_rgba(245,124,0,0.65)] transition-transform hover:scale-105 active:scale-95 sm:px-10 sm:py-4 sm:text-2xl"
            >
              <Play className="h-6 w-6 fill-current sm:h-7 sm:w-7" />
              <span>Play</span>
            </button>

            <button
              type="button"
              onClick={repeatWord}
              aria-label="Repeat pronunciation"
              className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-white bg-white/95 px-4 py-2.5 text-[#092B67] shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95 sm:flex-row sm:gap-2 sm:rounded-full sm:px-6 sm:py-3"
            >
              <RotateCcw className="h-5 w-5 text-[#1261C9] sm:h-6 sm:w-6" />
              <span className="font-display text-xs font-bold sm:text-base">Repeat</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-4xl flex-col px-4 py-5 sm:px-6">
      <ConfettiBurst active={celebrate} />

      {/* Minimal Child-Friendly Top Bar (No Dense Text) */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            audioManager.stop();
            onExit();
          }}
          aria-label="Back to unit"
          className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] text-[#3B2F2F] shadow-xs transition-transform hover:scale-105"
        >
          <ArrowLeft className="h-6 w-6" />
        </button>

        {/* Progress Dots */}
        <div className="flex items-center gap-2.5" aria-label={`Step ${roundIdx + 1} of ${totalRounds}`}>
          {Array.from({ length: totalRounds }).map((_, i) => (
            <span
              key={i}
              className={`h-3.5 rounded-full transition-all duration-300 ${
                i < roundIdx
                  ? 'w-3.5 bg-[#76BDB5]'
                  : i === roundIdx
                  ? 'w-9 bg-[#F28B55]'
                  : 'w-3.5 bg-[#EADBC8]'
              }`}
            />
          ))}
        </div>

        <AudioControlsBar
          onReplay={playCurrentPrompt}
          showReplay={activityId !== 'listen-remember' || memoryPhase === 'ask'}
        />
      </div>

      {/* Main Activity Stage (Zero Written Labels for Kids!) */}
      <div className="flex flex-1 flex-col items-center justify-center">
        {/* ACTIVITY 01: LISTEN AND LEARN */}
        {activityId === 'listen-learn' && learnItems[roundIdx] && (
          <div className="flex w-full max-w-md flex-col items-center gap-6">
            <button
              type="button"
              disabled={isPlaying}
              onClick={() =>
                audioManager.playWord(learnItems[roundIdx].audio, learnItems[roundIdx].name)
              }
              aria-label="Hear word"
              className="group storybook-shadow flex aspect-square w-full max-w-[320px] cursor-pointer items-center justify-center rounded-[36px] border-4 border-[#FFD978] bg-white p-6 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              <img
                src={learnItems[roundIdx].image}
                alt=""
                className="animate-gentle-float h-full w-full object-contain"
              />
            </button>

            <div className="flex items-center gap-4">
              <button
                type="button"
                disabled={isPlaying}
                onClick={playCurrentPrompt}
                aria-label="Listen again"
                className="inline-flex h-16 w-16 cursor-pointer items-center justify-center rounded-full border-2 border-[#FFD978] bg-[#FFF4DB] text-[#F28B55] shadow-md transition-transform hover:scale-105 disabled:opacity-50"
              >
                <Volume2 className="h-8 w-8" />
              </button>

              <button
                type="button"
                onClick={advanceRound}
                aria-label="Next picture"
                className="inline-flex h-16 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] px-10 font-display text-xl font-bold text-white shadow-md transition-transform hover:scale-105"
              >
                <ArrowRight className="h-8 w-8" />
              </button>
            </div>
          </div>
        )}

        {/* ACTIVITY 02: LISTEN AND FIND */}
        {activityId === 'listen-find' && findRounds[roundIdx] && (() => {
          const isThree = findRounds[roundIdx].choices.length === 3;
          return (
            <div
              className={`mx-auto grid w-full gap-4 sm:gap-6 ${
                isThree
                  ? 'max-w-4xl grid-cols-2 md:grid-cols-3'
                  : 'max-w-2xl grid-cols-2'
              }`}
            >
              {findRounds[roundIdx].choices.map((item) => {
                const isSuccess = successId === item.id;
                const isWrong = wrongId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAnswer(item, findRounds[roundIdx].target.id)}
                    className={`relative storybook-card-shadow flex aspect-square w-full cursor-pointer items-center justify-center rounded-[28px] border-4 bg-white p-5 transition-all duration-200 hover:-translate-y-1 ${
                      isThree
                        ? 'last:odd:col-span-2 last:odd:mx-auto last:odd:w-[calc(50%-0.5rem)] md:last:odd:col-span-1 md:last:odd:mx-0 md:last:odd:w-full'
                        : ''
                    } ${
                      isSuccess
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                        : isWrong
                        ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2]'
                        : 'border-[#EADBC8] hover:border-[#FFD978]'
                    }`}
                  >
                    <img src={item.image} alt="" className="h-full w-full object-contain" />
                    {isSuccess && (
                      <>
                        <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-md">
                          <Check className="h-6 w-6 stroke-[3]" />
                        </span>
                        <span className="vocab-sparkle-star pointer-events-none absolute top-0 left-1/2 text-[#FFC629] drop-shadow-sm">
                          <Star className="h-8 w-8 fill-[#FFC629]" />
                        </span>
                      </>
                    )}
                    {isWrong && (
                      <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#EF4444] text-white shadow-md">
                        <X className="h-5 w-5 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })()}

        {/* ACTIVITY 03: LISTEN AND MATCH (Drag & Drop + Touch Friendly) */}
        {activityId === 'listen-match' && matchRounds[roundIdx] && (
          <div className="flex w-full max-w-2xl flex-col items-center gap-8">
            {/* Highlighted Drop Zone */}
            <div
              ref={dropZoneRef}
              onDragOver={(e) => {
                e.preventDefault();
                setDropHot(true);
              }}
              onDragLeave={() => setDropHot(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDropHot(false);
                if (dragItemId) {
                  const found = matchRounds[roundIdx].choices.find((c) => c.id === dragItemId);
                  if (found) handleDropMatch(found, matchRounds[roundIdx].target.id);
                }
              }}
              className={`flex h-44 w-44 items-center justify-center rounded-[32px] border-4 border-dashed p-4 transition-all sm:h-52 sm:w-52 ${
                matchedItem
                  ? 'border-solid border-[#76BDB5] bg-[#EEF8F4]'
                  : dropHot
                  ? 'scale-105 border-[#F28B55] bg-[#FFF4DB]'
                  : 'border-[#76BDB5] bg-[#FFF4DB]/70'
              }`}
            >
              {matchedItem ? (
                <img src={matchedItem.image} alt="" className="h-full w-full object-contain" />
              ) : (
                <Volume2 className="h-12 w-12 text-[#76BDB5]/60" />
              )}
            </div>

            {/* Three Picture Cards (Draggable or Tap-to-Place) */}
            <div className="mx-auto grid w-full max-w-4xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
              {matchRounds[roundIdx].choices.map((item) => {
                const isWrong = wrongId === item.id;
                const isMatched = matchedItem?.id === item.id;
                return (
                  <div
                    key={item.id}
                    draggable={!isMatched}
                    onDragStart={() => setDragItemId(item.id)}
                    onPointerDown={() => setDragItemId(item.id)}
                    onPointerUp={(e) =>
                      handlePointerUp(item, matchRounds[roundIdx].target.id, e.clientX, e.clientY)
                    }
                    onClick={() => {
                      if (!isMatched) {
                        handleDropMatch(item, matchRounds[roundIdx].target.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleDropMatch(item, matchRounds[roundIdx].target.id);
                      }
                    }}
                    className={`storybook-card-shadow flex aspect-square cursor-grab items-center justify-center rounded-[26px] border-4 bg-white p-3 transition-all active:cursor-grabbing sm:p-4 ${
                      isMatched
                        ? 'opacity-30 pointer-events-none border-[#76BDB5]'
                        : isWrong
                        ? 'animate-[wobble_0.4s_ease] border-[#E98779] bg-[#FDF1EF]'
                        : 'border-[#EADBC8] hover:-translate-y-1 hover:border-[#FFD978]'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt=""
                      draggable={false}
                      className="pointer-events-none h-full w-full object-contain"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ACTIVITY 04: LISTEN AND REMEMBER */}
        {activityId === 'listen-remember' && rememberRounds[roundIdx] && (
          <div className="flex w-full max-w-2xl flex-col items-center gap-6">
            {memoryPhase === 'hide' ? (
              <div className="flex h-64 w-full items-center justify-center rounded-[32px] border-4 border-[#D9CBEF] bg-[#F5F0FB]">
                <Sparkles className="h-14 w-14 animate-pulse text-[#9B85C9]" />
              </div>
            ) : (
              <div
                className={`grid w-full gap-4 sm:gap-6 ${
                  rememberRounds[roundIdx].sequence.length === 2 ? 'grid-cols-2 max-w-lg' : 'grid-cols-3'
                }`}
              >
                {(memoryPhase === 'listen'
                  ? rememberRounds[roundIdx].sequence
                  : rememberRounds[roundIdx].shuffled
                ).map((item) => {
                  const isSuccess = successId === item.id;
                  const isWrong = wrongId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={memoryPhase !== 'ask'}
                      onClick={() => handleAnswer(item, rememberRounds[roundIdx].target.id)}
                      className={`storybook-card-shadow flex aspect-square items-center justify-center rounded-[28px] border-4 bg-white p-4 transition-all ${
                        memoryPhase === 'ask' ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'
                      } ${
                        isSuccess
                          ? 'scale-105 border-[#76BDB5] bg-[#EEF8F4]'
                          : isWrong
                          ? 'animate-[wobble_0.4s_ease] border-[#E98779] bg-[#FDF1EF]'
                          : 'border-[#EADBC8]'
                      }`}
                    >
                      <img src={item.image} alt="" className="h-full w-full object-contain" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ACTIVITY 05: FIND THE ODD ONE */}
        {activityId === 'odd-one-out' && oddRounds[roundIdx] && (() => {
          const isThree = oddRounds[roundIdx].choices.length === 3;
          return (
            <div
              className={`mx-auto grid w-full gap-4 sm:gap-6 ${
                isThree
                  ? 'max-w-4xl grid-cols-2 md:grid-cols-3'
                  : 'max-w-2xl grid-cols-2'
              }`}
            >
              {oddRounds[roundIdx].choices.map((item) => {
                const isSuccess = successId === item.id;
                const isWrong = wrongId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAnswer(item, oddRounds[roundIdx].oddItem.id)}
                    className={`relative storybook-card-shadow flex aspect-square w-full cursor-pointer items-center justify-center rounded-[28px] border-4 bg-white p-5 transition-all hover:-translate-y-1 ${
                      isThree
                        ? 'last:odd:col-span-2 last:odd:mx-auto last:odd:w-[calc(50%-0.5rem)] md:last:odd:col-span-1 md:last:odd:mx-0 md:last:odd:w-full'
                        : ''
                    } ${
                      isSuccess
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                        : isWrong
                        ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2]'
                        : 'border-[#EADBC8] hover:border-[#FFD978]'
                    }`}
                  >
                    <img src={item.image} alt="" className="h-full w-full object-contain" />
                    {isSuccess && (
                      <>
                        <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-md">
                          <Check className="h-6 w-6 stroke-[3]" />
                        </span>
                        <span className="vocab-sparkle-star pointer-events-none absolute top-0 left-1/2 text-[#FFC629] drop-shadow-sm">
                          <Star className="h-8 w-8 fill-[#FFC629]" />
                        </span>
                      </>
                    )}
                    {isWrong && (
                      <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#EF4444] text-white shadow-md">
                        <X className="h-5 w-5 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          );
        })()}

        {/* ACTIVITY 06: LISTEN AND CHOOSE (Natural Sounds or Spoken Clues) */}
        {activityId === 'listen-choose' && chooseRounds[roundIdx] && (() => {
          const isThree = chooseRounds[roundIdx].choices.length === 3;
          return (
            <div className={`mx-auto flex w-full flex-col items-center gap-6 ${isThree ? 'max-w-4xl' : 'max-w-2xl'}`}>
              <button
                type="button"
                disabled={isPlaying}
                onClick={playCurrentPrompt}
                aria-label="Hear sound or clue"
                className="inline-flex h-20 w-20 cursor-pointer items-center justify-center rounded-full border-4 border-[#76BDB5] bg-[#EEF8F4] text-[#3B2F2F] shadow-md transition-transform hover:scale-105 disabled:opacity-55"
              >
                <Volume2 className={`h-10 w-10 text-[#4F988F] ${isPlaying ? 'animate-pulse' : ''}`} />
              </button>

              <div className={`grid w-full gap-4 sm:gap-6 ${isThree ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2'}`}>
                {chooseRounds[roundIdx].choices.map((item) => {
                  const isSuccess = successId === item.id;
                  const isWrong = wrongId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAnswer(item, chooseRounds[roundIdx].target.id)}
                      className={`relative storybook-card-shadow flex aspect-square w-full cursor-pointer items-center justify-center rounded-[28px] border-4 bg-white p-5 transition-all hover:-translate-y-1 ${
                        isThree
                          ? 'last:odd:col-span-2 last:odd:mx-auto last:odd:w-[calc(50%-0.5rem)] md:last:odd:col-span-1 md:last:odd:mx-0 md:last:odd:w-full'
                          : ''
                      } ${
                        isSuccess
                          ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                          : isWrong
                          ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2]'
                          : 'border-[#EADBC8] hover:border-[#FFD978]'
                      }`}
                    >
                      <img src={item.image} alt="" className="h-full w-full object-contain" />
                      {isSuccess && (
                        <>
                          <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-md">
                            <Check className="h-6 w-6 stroke-[3]" />
                          </span>
                          <span className="vocab-sparkle-star pointer-events-none absolute top-0 left-1/2 text-[#FFC629] drop-shadow-sm">
                            <Star className="h-8 w-8 fill-[#FFC629]" />
                          </span>
                        </>
                      )}
                      {isWrong && (
                        <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#EF4444] text-white shadow-md">
                          <X className="h-5 w-5 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* ACTIVITY 07: MISSING PICTURE */}
        {activityId === 'missing-picture' && missingRounds[roundIdx] && (
          <div className="flex w-full max-w-2xl flex-col items-center gap-6">
            {missingPhase === 'observe' && (
              <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
                {missingRounds[roundIdx].initialFour.map((item) => (
                  <div
                    key={item.id}
                    className="storybook-card-shadow flex aspect-square items-center justify-center rounded-[24px] border-4 border-[#FFD978] bg-white p-4"
                  >
                    <img src={item.image} alt="" className="h-full w-full object-contain" />
                  </div>
                ))}
              </div>
            )}

            {missingPhase === 'hide' && (
              <div className="flex h-48 w-full items-center justify-center rounded-[32px] border-4 border-[#FFD978] bg-[#FFF4DB]">
                <Sparkles className="h-14 w-14 animate-pulse text-[#F28B55]" />
              </div>
            )}

            {missingPhase === 'ask' && (
              <>
                {/* Remaining 3 + Mystery Slot */}
                <div className="grid w-full grid-cols-4 gap-3 rounded-[28px] border-2 border-[#EADBC8] bg-[#FFF4DB]/70 p-3 sm:gap-4 sm:p-4">
                  {missingRounds[roundIdx].remainingThree.map((item) => (
                    <div
                      key={item.id}
                      className="flex aspect-square items-center justify-center rounded-2xl bg-white p-2.5"
                    >
                      <img src={item.image} alt="" className="h-full w-full object-contain" />
                    </div>
                  ))}
                  <div className="flex aspect-square items-center justify-center rounded-2xl border-3 border-dashed border-[#F28B55] bg-[#FFF9EF] font-display text-3xl font-bold text-[#F28B55]">
                    ?
                  </div>
                </div>

                {/* 4 Answer Choices */}
                <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
                  {missingRounds[roundIdx].choices.map((item) => {
                    const isSuccess = successId === item.id;
                    const isWrong = wrongId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleAnswer(item, missingRounds[roundIdx].missingItem.id)}
                        className={`storybook-card-shadow flex aspect-square cursor-pointer items-center justify-center rounded-[24px] border-4 bg-white p-4 transition-all hover:-translate-y-1 ${
                          isSuccess
                            ? 'scale-105 border-[#76BDB5] bg-[#EEF8F4]'
                            : isWrong
                            ? 'animate-[wobble_0.4s_ease] border-[#E98779] bg-[#FDF1EF]'
                            : 'border-[#EADBC8] hover:border-[#FFD978]'
                        }`}
                      >
                        <img src={item.image} alt="" className="h-full w-full object-contain" />
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* ACTIVITY 08: LISTEN AND POP */}
        {activityId === 'listen-pop' && popRounds[roundIdx] && (
          <div className="grid w-full max-w-2xl grid-cols-2 gap-6 py-4 sm:gap-8">
            {popRounds[roundIdx].choices.map((item, idx) => {
              const isSuccess = successId === item.id;
              const isWrong = wrongId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleAnswer(item, popRounds[roundIdx].target.id)}
                  style={{ animationDelay: `${idx * 0.4}s` }}
                  className={`animate-gentle-float mx-auto flex aspect-square w-full max-w-[210px] cursor-pointer items-center justify-center rounded-full border-4 bg-white/90 p-6 shadow-[0_14px_30px_-8px_rgba(118,189,181,0.35)] transition-all duration-200 hover:scale-105 ${
                    isSuccess
                      ? 'scale-125 opacity-0 border-[#76BDB5]'
                      : isWrong
                      ? 'animate-[wobble_0.4s_ease] border-[#E98779] bg-[#FDF1EF]'
                      : 'border-[#B9DDF0] hover:border-[#76BDB5]'
                  }`}
                >
                  <img src={item.image} alt="" className="h-full w-full object-contain" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
