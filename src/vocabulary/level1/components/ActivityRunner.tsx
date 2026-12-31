import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import type { Level1Unit, Level1VocabItem } from '../../../data/level1Vocabulary';
import { audioManager } from '../audioManager';
import {
  addTimeSpent,
  CORE_GROUP_STAGES,
  getUnitProgress,
  isGroupLearnCompleted,
  markActivityCompleted,
  markGroupStageCompleted,
  markItemsLearned,
  markReviewCompleted,
  recordAttempt,
  recordGroupWordIntroduced,
  recordWordStageResult,
  setUnitSessionIndex,
  type ActivityId,
  type CoreStageId,
} from '../progressStore';
import {
  generateFlipMemoryDeck,
  generateGroupReviewRounds,
  generateListenAndFindRounds,
  generateListenAndMatchRounds,
  generateUnitCompleteRounds,
  getSessionItems,
  getTotalSessions,
  type MemoryCard,
} from '../questionEngine';
import { AudioControlsBar } from './AudioControlsBar';

interface ActivityRunnerProps {
  unit: Level1Unit;
  activityId: ActivityId;
  sessionIndex: number;
  onExit: () => void;
  onComplete: (nextActivityId?: ActivityId, nextSessionIndex?: number) => void;
}

export function ActivityRunner({
  unit,
  activityId: requestedActivityId,
  sessionIndex,
  onExit,
  onComplete,
}: ActivityRunnerProps) {
  // Hard progression guard: a group can NEVER enter practice stages before Listen and Learn is completed
  const isPracticeStage =
    requestedActivityId === 'listen-find' ||
    requestedActivityId === 'listen-match' ||
    requestedActivityId === 'flip-memory';
  const activityId: ActivityId =
    isPracticeStage && !isGroupLearnCompleted(unit.id, sessionIndex)
      ? 'listen-learn'
      : requestedActivityId;
  const [roundIdx, setRoundIdx] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [retriedRound, setRetriedRound] = useState(false);
  const [finished, setFinished] = useState(false);
  const [missedIdsThisActivity, setMissedIdsThisActivity] = useState<string[]>([]);

  // Stage 3: Listen & Match (4 audio cards ↔ 4 picture cards)
  const [selectedAudioId, setSelectedAudioId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchWrongPicId, setMatchWrongPicId] = useState<string | null>(null);
  const [dragAudioId, setDragAudioId] = useState<string | null>(null);
  const [matchFeedback, setMatchFeedback] = useState<'correct' | 'wrong' | null>(null);

  // Stage 4: Flip Card Memory Game (5 pairs = 10 face-down cards)
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedItemIds, setMatchedItemIds] = useState<string[]>([]);
  const [memoryLocked, setMemoryLocked] = useState(false);
  const [memoryMissedItemIds, setMemoryMissedItemIds] = useState<string[]>([]);

  const startTimeRef = useRef<number>(Date.now());
  const totalGroups = getTotalSessions(unit);

  useEffect(() => {
    startTimeRef.current = Date.now();
    return () => {
      audioManager.stop();
      const elapsedSec = Math.round((Date.now() - startTimeRef.current) / 1000);
      addTimeSpent(unit.id, elapsedSec);
    };
  }, [unit.id, activityId, sessionIndex]);

  // Group words (5 words per group)
  const groupItems = useMemo(() => getSessionItems(unit, sessionIndex), [unit, sessionIndex]);

  useEffect(() => {
    let initialStep = 0;
    if (activityId === 'listen-learn' && !isGroupLearnCompleted(unit.id, sessionIndex)) {
      const savedStep = getUnitProgress(unit.id).groupProgress[sessionIndex]?.learnStepIndex ?? 0;
      initialStep = Math.min(Math.max(0, groupItems.length - 1), Math.max(0, savedStep));
    }
    setRoundIdx(initialStep);
    setCelebrate(false);
    setSuccessId(null);
    setWrongId(null);
    setRetriedRound(false);
    setFinished(false);
    setMissedIdsThisActivity([]);
    setSelectedAudioId(null);
    setMatchedIds([]);
    setMatchWrongPicId(null);
    setDragAudioId(null);
    setMatchFeedback(null);
    setFlippedUids([]);
    setMatchedItemIds([]);
    setMemoryLocked(false);
    setMemoryMissedItemIds([]);
  }, [activityId, sessionIndex, unit.id, groupItems.length]);

  // Round data per stage
  const findRounds = useMemo(
    () =>
      activityId === 'listen-find'
        ? generateListenAndFindRounds(unit, sessionIndex)
        : activityId === 'group-review'
        ? generateGroupReviewRounds(unit, sessionIndex, 6)
        : activityId === 'unit-complete'
        ? generateUnitCompleteRounds(unit, 10)
        : [],
    [activityId, unit, sessionIndex]
  );

  const matchRounds = useMemo(
    () => (activityId === 'listen-match' ? generateListenAndMatchRounds(unit, sessionIndex) : []),
    [activityId, unit, sessionIndex]
  );

  const memoryDeck = useMemo(
    () => (activityId === 'flip-memory' ? generateFlipMemoryDeck(unit, sessionIndex) : []),
    [activityId, unit, sessionIndex]
  );

  const isQuizStage =
    activityId === 'listen-find' || activityId === 'group-review' || activityId === 'unit-complete';

  const totalSteps =
    activityId === 'listen-learn'
      ? groupItems.length
      : isQuizStage
      ? findRounds.length
      : activityId === 'listen-match'
      ? matchRounds.length
      : activityId === 'flip-memory'
      ? groupItems.length
      : 1;

  const progressCurrent =
    activityId === 'flip-memory' ? matchedItemIds.length : roundIdx + 1;

  useEffect(() => {
    audioManager.preload(groupItems.map((i) => i.audio));
  }, [groupItems]);

  const playCurrentPrompt = useCallback(async () => {
    if (finished) return;
    if (activityId === 'listen-learn') {
      const item = groupItems[roundIdx];
      if (!item) return;
      await audioManager.playWord(item.audio, item.name);
      await new Promise((r) => window.setTimeout(r, 340));
      await audioManager.playPromptAndWord('say', item.audio, item.name);
    } else if (isQuizStage) {
      const r = findRounds[roundIdx];
      if (r) await audioManager.playPromptAndWord('find', r.target.audio, r.target.name);
    }
  }, [finished, activityId, groupItems, roundIdx, isQuizStage, findRounds]);

  // Auto-play prompt on stage/round change for Learn & Find/Review/Challenge
  useEffect(() => {
    if (finished || activityId === 'listen-match' || activityId === 'flip-memory') return;
    const t = window.setTimeout(() => {
      playCurrentPrompt();
    }, 240);
    return () => window.clearTimeout(t);
  }, [activityId, roundIdx, finished, playCurrentPrompt]);

  const finishActivity = useCallback(() => {
    const groupIds = groupItems.map((i) => i.id);
    if (activityId === 'listen-learn') {
      markItemsLearned(unit.id, groupIds);
      markGroupStageCompleted(unit.id, sessionIndex, 'listen-learn', groupIds);
    } else if (activityId === 'listen-find') {
      markGroupStageCompleted(unit.id, sessionIndex, 'listen-find', groupIds);
    } else if (activityId === 'listen-match') {
      markGroupStageCompleted(unit.id, sessionIndex, 'listen-match', groupIds);
    } else if (activityId === 'flip-memory') {
      markGroupStageCompleted(unit.id, sessionIndex, 'flip-memory', groupIds);
    } else if (activityId === 'group-review') {
      markReviewCompleted(unit.id, sessionIndex);
    } else if (activityId === 'unit-complete') {
      markActivityCompleted(unit.id, 'unit-complete');
    }
    audioManager.playFeedback('complete');
    setCelebrate(true);
    setFinished(true);
  }, [activityId, groupItems, unit.id, sessionIndex]);

  const goPrevLearn = useCallback(() => {
    setRoundIdx((prev) => Math.max(0, prev - 1));
  }, []);

  const advanceStep = useCallback(() => {
    setSuccessId(null);
    setWrongId(null);
    setRetriedRound(false);
    setCelebrate(false);
    if (activityId === 'listen-learn' && groupItems[roundIdx]) {
      recordGroupWordIntroduced(
        unit.id,
        sessionIndex,
        groupItems[roundIdx].id,
        Math.min(Math.max(0, groupItems.length - 1), roundIdx + 1)
      );
    }
    if (roundIdx + 1 >= totalSteps) {
      finishActivity();
    } else {
      setRoundIdx((prev) => prev + 1);
    }
  }, [activityId, groupItems, roundIdx, unit.id, sessionIndex, totalSteps, finishActivity]);

  // Keyboard navigation for Stage 1: Listen and Learn
  useEffect(() => {
    if (activityId !== 'listen-learn' || finished) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && roundIdx > 0) goPrevLearn();
      else if (e.key === 'ArrowRight') advanceStep();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activityId, finished, roundIdx, goPrevLearn, advanceStep]);

  // Multiple-choice answer handler (Stage 2, Stage 5 Review, Stage 6 Unit Finish)
  const handleQuizAnswer = (chosen: Level1VocabItem, expectedId: string) => {
    if (successId) return;
    if (chosen.id === expectedId) {
      recordAttempt(unit.id, expectedId, true, retriedRound);
      markItemsLearned(unit.id, [expectedId]);
      if (activityId === 'listen-find' || activityId === 'group-review' || activityId === 'unit-complete') {
        recordWordStageResult(unit.id, expectedId, 'listenFind', !retriedRound);
      }
      setSuccessId(chosen.id);
      setCelebrate(true);
      audioManager.playFeedback('correct');
      window.setTimeout(() => {
        advanceStep();
      }, 1050);
    } else {
      recordAttempt(unit.id, expectedId, false, true);
      setRetriedRound(true);
      setMissedIdsThisActivity((prev) => (prev.includes(expectedId) ? prev : [...prev, expectedId]));
      setWrongId(chosen.id);
      audioManager.playFeedback('wrong');
      window.setTimeout(() => {
        setWrongId((prev) => (prev === chosen.id ? null : prev));
      }, 650);
    }
  };

  // Stage 3: Listen and Match handler
  const handleMatchAttempt = (audioId: string, pictureItem: Level1VocabItem) => {
    if (matchedIds.includes(pictureItem.id)) return;
    if (audioId === pictureItem.id) {
      const clean = !missedIdsThisActivity.includes(pictureItem.id);
      recordAttempt(unit.id, pictureItem.id, true, !clean);
      recordWordStageResult(unit.id, pictureItem.id, 'listenMatch', clean);
      const nextMatched = [...matchedIds, pictureItem.id];
      setMatchedIds(nextMatched);
      setSelectedAudioId(null);
      setDragAudioId(null);
      setMatchFeedback('correct');
      audioManager.playFeedback('correct');
      window.setTimeout(() => setMatchFeedback((f) => (f === 'correct' ? null : f)), 950);

      const board = matchRounds[roundIdx];
      if (board && nextMatched.length >= board.pictureItems.length) {
        setCelebrate(true);
        window.setTimeout(() => {
          setMatchedIds([]);
          setSelectedAudioId(null);
          setMatchFeedback(null);
          setCelebrate(false);
          if (roundIdx + 1 >= matchRounds.length) {
            finishActivity();
          } else {
            setRoundIdx((r) => r + 1);
          }
        }, 950);
      }
    } else {
      recordAttempt(unit.id, audioId, false, true);
      setMissedIdsThisActivity((prev) => (prev.includes(audioId) ? prev : [...prev, audioId]));
      setMatchWrongPicId(pictureItem.id);
      setMatchFeedback('wrong');
      audioManager.playFeedback('wrong');
      window.setTimeout(() => {
        setMatchWrongPicId(null);
        setMatchFeedback((f) => (f === 'wrong' ? null : f));
      }, 750);
    }
  };

  // Stage 4: Flip Card Memory handler
  const handleFlipCard = (card: MemoryCard) => {
    if (memoryLocked) return;
    if (matchedItemIds.includes(card.itemId)) return;
    if (flippedUids.includes(card.uid)) {
      if (card.kind === 'audio') {
        audioManager.playWord(card.item.audio, card.item.name);
      }
      return;
    }

    if (card.kind === 'audio') {
      audioManager.playWord(card.item.audio, card.item.name);
    }

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMemoryLocked(true);
      const c1 = memoryDeck.find((c) => c.uid === nextFlipped[0]);
      const c2 = memoryDeck.find((c) => c.uid === nextFlipped[1]);
      if (c1 && c2 && c1.itemId === c2.itemId && c1.kind !== c2.kind) {
        const clean = !memoryMissedItemIds.includes(c1.itemId);
        recordAttempt(unit.id, c1.itemId, true, !clean);
        recordWordStageResult(unit.id, c1.itemId, 'flipMemory', clean);
        const nextMatched = [...matchedItemIds, c1.itemId];
        setMatchedItemIds(nextMatched);
        setCelebrate(true);
        audioManager.playFeedback('correct');
        window.setTimeout(() => {
          setFlippedUids([]);
          setMemoryLocked(false);
          setCelebrate(false);
          if (nextMatched.length >= groupItems.length) {
            finishActivity();
          }
        }, 750);
      } else {
        if (c1) setMemoryMissedItemIds((p) => (p.includes(c1.itemId) ? p : [...p, c1.itemId]));
        if (c2) setMemoryMissedItemIds((p) => (p.includes(c2.itemId) ? p : [...p, c2.itemId]));
        audioManager.playFeedback('wrong');
        window.setTimeout(() => {
          setFlippedUids([]);
          setMemoryLocked(false);
        }, 900);
      }
    }
  };

  // Next stage inside the 4-stage journey
  const nextCoreStage: CoreStageId | undefined = useMemo(() => {
    const i = CORE_GROUP_STAGES.findIndex((s) => s.id === activityId);
    return i >= 0 && i + 1 < CORE_GROUP_STAGES.length
      ? (CORE_GROUP_STAGES[i + 1].id as CoreStageId)
      : undefined;
  }, [activityId]);

  const meadowStyle = { backgroundImage: "url('/assets/vocabulary/bg-meadow.webp')" };

  // Completion Screen (including full Group Completion Celebration after Stage 4!)
  if (finished) {
    const prog = getUnitProgress(unit.id);
    const gp = prog.groupProgress[sessionIndex];
    const isGroupComplete = activityId === 'flip-memory';
    const weakInGroup = groupItems.filter((item) => {
      const m = prog.wordMastery[item.id];
      return (
        m?.listenFind === 'needs_review' ||
        m?.listenMatch === 'needs_review' ||
        m?.flipMemory === 'needs_review'
      );
    });
    const hasNextGroup = sessionIndex + 1 < totalGroups;
    const shouldOfferReview = isGroupComplete && (sessionIndex + 1) % 2 === 0;

    return (
      <div
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-cover bg-center bg-no-repeat px-4 py-10 text-center"
        style={meadowStyle}
      >
        <div className="storybook-shadow relative z-10 w-full max-w-lg rounded-[36px] border-[5px] border-[#FFC629] bg-[#FFFDF5] p-6 sm:p-8">
          <div className="mb-3 flex justify-center gap-2">
            {[0, 1, 2].map((s) => (
              <img
                key={s}
                src={
                  s < (gp?.completed && gp.stars > 0 ? gp.stars : 3)
                    ? '/assets/vocabulary/level2/ui/star-filled.png'
                    : '/assets/vocabulary/level2/ui/star-empty.png'
                }
                alt=""
                className="h-12 w-12 object-contain drop-shadow-sm"
              />
            ))}
          </div>

          <img
            src="/assets/vocabulary/level2/ui/badge-well-done.png"
            alt="Well Done!"
            className="mx-auto mb-2 h-20 w-auto object-contain drop-shadow-md"
          />

          <h2 className="font-display text-3xl font-extrabold text-[#092B67]">
            {isGroupComplete
              ? `Group ${sessionIndex + 1} Complete!`
              : activityId === 'group-review'
              ? 'Review Complete!'
              : activityId === 'unit-complete'
              ? 'Unit Champion!'
              : 'Well Done!'}
          </h2>
          <p className="mt-1 text-sm font-bold text-[#4A6082]">
            {unit.title} • Group {sessionIndex + 1}
          </p>

          {/* Show 5 words mastery summary on Group Completion */}
          {isGroupComplete && (
            <div className="mt-5 space-y-2 rounded-2xl border border-[#E2ECF9] bg-white p-3 text-left">
              <div className="flex justify-between px-1 text-[11px] font-extrabold tracking-wide text-[#4A6082] uppercase">
                <span>Word</span>
                <span>Find • Match • Memory</span>
              </div>
              {groupItems.map((item) => {
                const m = prog.wordMastery[item.id];
                const icon = (st?: string) =>
                  st === 'mastered' ? (
                    <span className="font-extrabold text-[#1D9E57]">✓</span>
                  ) : (
                    <span className="font-extrabold text-[#E07A00]">↺</span>
                  );
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-xl bg-[#F8FBFF] px-2.5 py-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <img src={item.image} alt="" className="h-8 w-8 object-contain" />
                      <span className="font-display text-sm font-bold text-[#092B67]">
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 pr-2 text-sm">
                      {icon(m?.listenFind)}
                      {icon(m?.listenMatch)}
                      {icon(m?.flipMemory)}
                    </div>
                  </div>
                );
              })}
              {weakInGroup.length > 0 && (
                <p className="px-1 pt-1 text-xs font-bold text-[#B86E00]">
                  We’ll practise again: {weakInGroup.map((w) => w.name).join(', ')}
                </p>
              )}
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3">
            {nextCoreStage && (
              <button
                type="button"
                onClick={() => onComplete(nextCoreStage)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <Sparkles className="h-5 w-5" />
                <span>
                  Next: {CORE_GROUP_STAGES.find((s) => s.id === nextCoreStage)?.title}
                </span>
                <ArrowRight className="h-5 w-5" />
              </button>
            )}

            {shouldOfferReview && (
              <button
                type="button"
                onClick={() => onComplete('group-review')}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <RotateCcw className="h-5 w-5" />
                <span>Start Group Review</span>
              </button>
            )}

            {isGroupComplete && !shouldOfferReview && hasNextGroup && (
              <button
                type="button"
                onClick={() => {
                  setUnitSessionIndex(unit.id, sessionIndex + 1);
                  onComplete('listen-learn', sessionIndex + 1);
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>Start Group {sessionIndex + 2}</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            )}

            {activityId === 'group-review' && hasNextGroup && (
              <button
                type="button"
                onClick={() => {
                  setUnitSessionIndex(unit.id, sessionIndex + 1);
                  onComplete('listen-learn', sessionIndex + 1);
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>Start Group {sessionIndex + 2}</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => onComplete(undefined)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#CFE0F7] bg-white px-6 py-3 font-display text-base font-bold text-[#092B67]"
            >
              <Check className="h-5 w-5 text-[#1D9E57]" />
              <span>Back to {unit.title}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Stage Title Badge
  const stageLabel =
    activityId === 'listen-learn'
      ? 'Listen and Learn'
      : activityId === 'listen-find'
      ? 'Listen and Find'
      : activityId === 'listen-match'
      ? 'Listen and Match'
      : activityId === 'flip-memory'
      ? 'Flip Card Memory'
      : activityId === 'group-review'
      ? 'Group Review'
      : 'Unit Challenge';

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-cover bg-center bg-no-repeat px-3 py-4 sm:px-6 sm:py-6"
      style={meadowStyle}
    >
      {/* Top Controls + Centered Circular Progress Dots & Counter */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-2 sm:gap-4">
        <button
          type="button"
          onClick={() => {
            audioManager.stop();
            onExit();
          }}
          aria-label="Back to unit"
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95"
        >
          <img
            src="/assets/vocabulary/level2/ui/btn-back.png"
            alt="Back"
            className="h-full w-full object-contain drop-shadow-md"
          />
        </button>

        <div
          className="flex flex-wrap items-center justify-center gap-2 rounded-full border-2 border-white/80 bg-white/90 px-3.5 py-1.5 shadow-md backdrop-blur-sm sm:gap-2.5 sm:px-5"
          aria-label={`${stageLabel} progress ${progressCurrent} of ${totalSteps}`}
        >
          <span className="hidden font-display text-xs font-extrabold text-[#1261C9] sm:inline">
            {stageLabel}
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <span
                key={i}
                className={`h-2.5 rounded-full transition-all duration-300 sm:h-3 ${
                  i < (activityId === 'flip-memory' ? matchedItemIds.length : roundIdx)
                    ? 'w-2.5 bg-[#3CC456] sm:w-3'
                    : i === (activityId === 'flip-memory' ? matchedItemIds.length : roundIdx)
                    ? 'w-7 bg-[#FF9800] ring-2 ring-[#FFC629]/60 sm:w-8'
                    : 'w-2.5 bg-[#CBD5E1] sm:w-3'
                }`}
              />
            ))}
          </div>
          <span className="ml-0.5 font-display text-xs font-extrabold text-[#092B67] sm:text-sm">
            {Math.min(progressCurrent, totalSteps)} / {totalSteps}
          </span>
        </div>

        <AudioControlsBar
          onReplay={playCurrentPrompt}
          showReplay={isQuizStage || activityId === 'listen-learn'}
        />
      </div>

      {/* Main Stage Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center py-4 sm:py-6">
        {/* STAGE 1: LISTEN AND LEARN (5 Words, Clean Illustration Card) */}
        {activityId === 'listen-learn' && groupItems[roundIdx] && (() => {
          const item = groupItems[roundIdx];
          const playWordOnly = () => audioManager.playWord(item.audio, item.name);
          return (
            <>
              <div className="flex w-full items-center justify-center gap-2 sm:gap-6">
                <button
                  type="button"
                  onClick={goPrevLearn}
                  disabled={roundIdx === 0}
                  aria-label="Previous word"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white text-[#092B67] shadow-lg transition-all hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-14 sm:w-14"
                >
                  <ArrowLeft className="h-5 w-5 sm:h-7 sm:w-7" />
                </button>

                <button
                  type="button"
                  onClick={playWordOnly}
                  aria-label={`Listen to ${item.name}`}
                  className="group flex aspect-square w-full max-w-[300px] cursor-pointer flex-col items-center justify-center rounded-[34px] border-[5px] border-[#FFC629] bg-white p-5 shadow-[0_20px_45px_-12px_rgba(9,43,103,0.32)] ring-4 ring-[#F59E0B]/25 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] sm:max-w-[380px] sm:rounded-[40px] sm:p-7"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="animate-gentle-float h-4/5 w-full object-contain mix-blend-multiply brightness-[1.05] contrast-[1.05]"
                  />
                  <span className="mt-2 font-display text-2xl font-extrabold text-[#092B67] sm:text-3xl">
                    {item.name}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={advanceStep}
                  aria-label={roundIdx + 1 >= totalSteps ? 'Go to Stage 2' : 'Next word'}
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white text-[#092B67] shadow-lg transition-all hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
                >
                  <ArrowRight className="h-5 w-5 sm:h-7 sm:w-7" />
                </button>
              </div>
            </>
          );
        })()}

        {/* STAGE 2, 5 & 6: LISTEN AND FIND / GROUP REVIEW / UNIT CHALLENGE (Always 3 Options!) */}
        {isQuizStage && findRounds[roundIdx] && (
          <div className="flex w-full flex-col items-center gap-6">
            <button
              type="button"
              onClick={playCurrentPrompt}
              className="inline-flex cursor-pointer items-center gap-3 rounded-full border-[3px] border-white bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3 font-display text-lg font-extrabold text-[#092B67] shadow-lg transition-transform hover:scale-105"
            >
              <Volume2 className="h-6 w-6" />
              <span>Hear Word</span>
            </button>

            <div className="mx-auto grid w-full max-w-4xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
              {findRounds[roundIdx].choices.map((item) => {
                const isSuccess = successId === item.id;
                const isWrong = wrongId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuizAnswer(item, findRounds[roundIdx].target.id)}
                    className={`relative storybook-card-shadow flex aspect-square w-full cursor-pointer flex-col items-center justify-center rounded-[28px] border-4 bg-[#FFFDF5] p-5 transition-all duration-200 hover:-translate-y-1 last:odd:col-span-2 last:odd:mx-auto last:odd:w-[calc(50%-0.5rem)] md:last:odd:col-span-1 md:last:odd:mx-0 md:last:odd:w-full ${
                      isSuccess
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                        : isWrong
                        ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2]'
                        : 'border-white hover:border-[#FFC629]'
                    }`}
                  >
                    <img src={item.image} alt="" className="h-4/5 w-full object-contain" />
                    <span className="mt-1 font-display text-sm font-extrabold text-[#092B67] sm:text-base">
                      {item.name}
                    </span>
                    {isSuccess && (
                      <>
                        <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-md">
                          <Check className="h-6 w-6 stroke-[3]" />
                        </span>
                        <span className="vocab-sparkle-star pointer-events-none absolute top-0 left-1/2 text-[#FFC629]">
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
        )}

        {/* STAGE 3: LISTEN AND MATCH (Custom Sprite UI — 4 Audio Cards ↔ 4 Borderless Fruits) */}
        {activityId === 'listen-match' && matchRounds[roundIdx] && (
          <div className="relative flex w-full max-w-5xl flex-col items-center gap-4 sm:gap-6">
            {/* Custom Instruction Banner with Headphones */}
            <div className="flex w-full max-w-2xl justify-center">
              <img
                src="/assets/vocabulary/level2/ui/instruction-banner.png"
                alt="Tap an audio card, then tap its matching picture!"
                className="h-auto w-full max-w-[600px] object-contain drop-shadow-md"
              />
            </div>

            {/* Floating Feedback Banner (Correct! / Try Again!) */}
            {matchFeedback && (
              <div className="vocab-badge-pop pointer-events-none fixed top-24 left-1/2 z-40 -translate-x-1/2">
                <img
                  src={
                    matchFeedback === 'correct'
                      ? '/assets/vocabulary/level2/ui/banner-correct.png'
                      : '/assets/vocabulary/level2/ui/banner-try-again.png'
                  }
                  alt={matchFeedback === 'correct' ? 'Correct!' : 'Try Again!'}
                  className="h-16 w-auto object-contain drop-shadow-lg sm:h-20"
                />
              </div>
            )}

            {/* Balanced Two-Column Desktop / Stacked Mobile Layout */}
            <div className="grid w-full grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-10">
              {/* Left Column: 4 Custom Audio Chip Sprites */}
              <div className="mx-auto flex w-full max-w-[360px] flex-col gap-3 sm:gap-4">
                {matchRounds[roundIdx].audioItems.map((item, i) => {
                  const isMatched = matchedIds.includes(item.id);
                  const isSelected = selectedAudioId === item.id;
                  const spriteIdx = Math.min(4, i + 1);
                  return (
                    <button
                      key={`aud-${item.id}`}
                      type="button"
                      draggable={!isMatched}
                      onDragStart={() => {
                        setDragAudioId(item.id);
                        setSelectedAudioId(item.id);
                        audioManager.playWord(item.audio, item.name);
                      }}
                      onClick={() => {
                        if (isMatched) return;
                        setSelectedAudioId(item.id);
                        audioManager.playWord(item.audio, item.name);
                      }}
                      aria-label={`Audio ${spriteIdx}`}
                      className={`relative flex w-full cursor-pointer items-center justify-center rounded-full transition-all duration-200 ${
                        isMatched
                          ? 'opacity-65 grayscale-[0.2]'
                          : isSelected
                          ? 'scale-[1.05] drop-shadow-[0_0_14px_rgba(255,198,41,0.9)]'
                          : 'hover:scale-[1.02] active:scale-[0.98]'
                      }`}
                    >
                      <img
                        src={`/assets/vocabulary/level2/ui/audio-card-${spriteIdx}.png`}
                        alt={`Audio ${spriteIdx}`}
                        className="h-auto w-full object-contain"
                      />
                      {isMatched && (
                        <img
                          src="/assets/vocabulary/level2/ui/icon-correct.png"
                          alt="Matched"
                          className="vocab-badge-pop absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 object-contain drop-shadow-sm sm:h-10 sm:w-10"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right Column: 4 Framed Picture Cards (Pink, Green, Blue, Orange ribbon frames!) */}
              <div className="mx-auto grid w-full max-w-[420px] grid-cols-2 place-items-center gap-4 sm:gap-6">
                {matchRounds[roundIdx].pictureItems.map((item, picIdx) => {
                  const isMatched = matchedIds.includes(item.id);
                  const isWrong = matchWrongPicId === item.id;
                  const normalFrames = ['pink', 'green', 'blue', 'orange'];
                  const frameName = isMatched
                    ? 'correct'
                    : isWrong
                    ? 'wrong'
                    : normalFrames[picIdx % normalFrames.length];
                  return (
                    <button
                      key={`pic-${item.id}`}
                      type="button"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const srcId = dragAudioId || selectedAudioId;
                        if (srcId) handleMatchAttempt(srcId, item);
                      }}
                      onClick={() => {
                        if (isMatched) return;
                        if (selectedAudioId) {
                          handleMatchAttempt(selectedAudioId, item);
                        } else {
                          audioManager.playWord(item.audio, item.name);
                        }
                      }}
                      aria-label={item.name}
                      className={`relative flex aspect-square w-full max-w-[186px] cursor-pointer items-center justify-center transition-all duration-200 ${
                        isMatched
                          ? 'scale-[1.03]'
                          : isWrong
                          ? 'vocab-card-wrong'
                          : selectedAudioId
                          ? 'hover:scale-105 active:scale-95'
                          : 'hover:scale-[1.03] active:scale-95'
                      }`}
                    >
                      <img
                        src={`/assets/vocabulary/level2/ui/frames/frame-${frameName}.png`}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full object-contain drop-shadow-md"
                      />
                      <img
                        src={item.image}
                        alt={item.name}
                        className="relative z-10 h-[62%] w-[62%] translate-y-[4%] object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STAGE 4: FLIP CARD MEMORY GAME (5 Audio + 5 Picture = 10 Face-Down Cards) */}
        {activityId === 'flip-memory' && (
          <div className="flex w-full max-w-4xl flex-col items-center gap-4">
            <div className="rounded-full border-2 border-white/80 bg-white/90 px-5 py-2 font-display text-sm font-extrabold text-[#092B67] shadow-sm sm:text-base">
              Find all 5 matching Audio + Picture pairs!
            </div>

            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
              {memoryDeck.map((card) => {
                const isMatched = matchedItemIds.includes(card.itemId);
                const isFlipped = isMatched || flippedUids.includes(card.uid);
                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleFlipCard(card)}
                    aria-label={
                      isFlipped
                        ? card.kind === 'audio'
                          ? `Audio ${card.item.name}`
                          : `Picture ${card.item.name}`
                        : 'Flip card'
                    }
                    className={`relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border-4 p-2 shadow-lg transition-all duration-200 ${
                      isMatched
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                        : isFlipped
                        ? 'scale-[1.03] border-[#FFC629] bg-[#FFFDF5]'
                        : 'border-white bg-gradient-to-b from-[#168FE5] to-[#0E4A9E] text-white hover:-translate-y-1'
                    }`}
                  >
                    {!isFlipped ? (
                      <div className="flex flex-col items-center justify-center gap-1">
                        <Star className="h-7 w-7 fill-[#FFC629] text-[#FFE066]" />
                        <span className="font-display text-xs font-extrabold tracking-wide uppercase">
                          {card.kind === 'audio' ? 'Audio' : 'Pic'}
                        </span>
                      </div>
                    ) : card.kind === 'audio' ? (
                      <div className="flex flex-col items-center gap-1.5 text-[#092B67]">
                        <Volume2 className="h-9 w-9 text-[#1261C9]" />
                        <span className="font-display text-xs font-extrabold">Tap to hear</span>
                      </div>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center">
                        <img
                          src={card.item.image}
                          alt={card.item.name}
                          className="h-4/5 w-full object-contain"
                        />
                        {isMatched && (
                          <span className="font-display text-[11px] font-extrabold text-[#1D7A4C]">
                            {card.item.name}
                          </span>
                        )}
                      </div>
                    )}
                    {isMatched && (
                      <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-sm">
                        <Check className="h-4 w-4 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
