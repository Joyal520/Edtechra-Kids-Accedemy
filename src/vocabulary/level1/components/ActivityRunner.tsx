import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Volume2 } from 'lucide-react';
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
        {activityId === 'listen-find' && findRounds[roundIdx] && (
          <div className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:gap-6">
            {findRounds[roundIdx].choices.map((item) => {
              const isSuccess = successId === item.id;
              const isWrong = wrongId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleAnswer(item, findRounds[roundIdx].target.id)}
                  className={`storybook-card-shadow flex aspect-square cursor-pointer items-center justify-center rounded-[28px] border-4 bg-white p-5 transition-all duration-200 hover:-translate-y-1 ${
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
        )}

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
            <div className="grid w-full grid-cols-3 gap-3 sm:gap-5">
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
        {activityId === 'odd-one-out' && oddRounds[roundIdx] && (
          <div className="grid w-full max-w-2xl grid-cols-2 gap-4 sm:gap-6">
            {oddRounds[roundIdx].choices.map((item) => {
              const isSuccess = successId === item.id;
              const isWrong = wrongId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleAnswer(item, oddRounds[roundIdx].oddItem.id)}
                  className={`storybook-card-shadow flex aspect-square cursor-pointer items-center justify-center rounded-[28px] border-4 bg-white p-5 transition-all hover:-translate-y-1 ${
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
        )}

        {/* ACTIVITY 06: LISTEN AND CHOOSE (Natural Sounds or Spoken Clues) */}
        {activityId === 'listen-choose' && chooseRounds[roundIdx] && (
          <div className="flex w-full max-w-2xl flex-col items-center gap-6">
            <button
              type="button"
              disabled={isPlaying}
              onClick={playCurrentPrompt}
              aria-label="Hear sound or clue"
              className="inline-flex h-20 w-20 cursor-pointer items-center justify-center rounded-full border-4 border-[#76BDB5] bg-[#EEF8F4] text-[#3B2F2F] shadow-md transition-transform hover:scale-105 disabled:opacity-55"
            >
              <Volume2 className={`h-10 w-10 text-[#4F988F] ${isPlaying ? 'animate-pulse' : ''}`} />
            </button>

            <div className="grid w-full grid-cols-2 gap-4 sm:gap-6">
              {chooseRounds[roundIdx].choices.map((item) => {
                const isSuccess = successId === item.id;
                const isWrong = wrongId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleAnswer(item, chooseRounds[roundIdx].target.id)}
                    className={`storybook-card-shadow flex aspect-square cursor-pointer items-center justify-center rounded-[28px] border-4 bg-white p-5 transition-all hover:-translate-y-1 ${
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
          </div>
        )}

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
