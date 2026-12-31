import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ImageOff,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import type { Level2Unit, Level2VocabItem } from '../../../data/level2Vocabulary';
import { level2AudioManager } from '../level2AudioManager';
import { AudioControlsBar } from '../../level1/components/AudioControlsBar';
import {
  addLevel2TimeSpent,
  getLevel2UnitProgress,
  LEVEL2_CORE_ACTIVITIES,
  markLevel2GroupActivityCompleted,
  markLevel2ItemsIntroduced,
  markLevel2ReviewCompleted,
  recordLevel2Attempt,
  recordLevel2GroupQuestion,
  type Level2ActivityId,
  type Level2CoreActivityId,
} from '../progressStore';
import {
  generateL2FindRounds,
  generateL2MemoryDeck,
  generateL2MissingLetterRounds,
  generateL2RevisionQuestions,
  generateL2WordMatchBoard,
  getL2SessionItems,
  getL2TotalSessions,
  type L2MemoryCard,
} from '../questionEngine';

interface Level2ActivityRunnerProps {
  unit: Level2Unit;
  activityId: Level2ActivityId;
  sessionIndex: number;
  onExit: () => void;
  onComplete: (nextActivityId?: Level2ActivityId) => void;
}

function ItemVisual({
  image,
  alt,
  className = 'h-full w-full object-contain',
}: {
  image: string | null;
  alt: string;
  className?: string;
}) {
  if (!image) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#DEC8AF] bg-[#FFF9EF] p-3 text-center text-[#8B776D]">
        <ImageOff className="mb-1 h-7 w-7 opacity-60" />
        <span className="text-[11px] font-bold">{alt}</span>
      </div>
    );
  }
  return (
    <img
      src={image}
      alt={alt}
      className={`${className} mix-blend-multiply brightness-[1.05] contrast-[1.05]`}
    />
  );
}

export function Level2ActivityRunner({
  unit,
  activityId,
  sessionIndex,
  onExit,
  onComplete,
}: Level2ActivityRunnerProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [retried, setRetried] = useState(false);
  const [finished, setFinished] = useState(false);

  // Activity 3: Word & Picture Matching (5 pictures ↔ 5 shuffled words)
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [dragWordId, setDragWordId] = useState<string | null>(null);
  const [matchedMap, setMatchedMap] = useState<Record<string, string>>({}); // picId -> wordId

  // Activity 4: Memory Card Matching (4 pairs = 8 cards)
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [memMatchedIds, setMemMatchedIds] = useState<string[]>([]);
  const [memLocked, setMemLocked] = useState(false);

  // Activity 5: Missing Letter
  const [filledLetter, setFilledLetter] = useState<string | null>(null);
  const [audioUnavailable, setAudioUnavailable] = useState<string | null>(null);

  const startRef = useRef(Date.now());
  const totalGroups = getL2TotalSessions(unit);

  // Normalize legacy activity IDs cleanly to the new 5-step flow
  const activeId: Level2CoreActivityId | 'group-review' =
    activityId === 'group-review'
      ? 'group-review'
      : LEVEL2_CORE_ACTIVITIES.some((a) => a.id === activityId)
      ? (activityId as Level2CoreActivityId)
      : 'listen-learn';

  useEffect(() => {
    startRef.current = Date.now();
    const unsubUnavailable = level2AudioManager.subscribeUnavailable(setAudioUnavailable);
    return () => {
      unsubUnavailable();
      level2AudioManager.stop();
      addLevel2TimeSpent(unit.id, Math.round((Date.now() - startRef.current) / 1000));
    };
  }, [unit.id, activeId, sessionIndex]);

  useEffect(() => {
    setStepIdx(0);
    setCelebrate(false);
    setSuccessId(null);
    setWrongId(null);
    setRetried(false);
    setFinished(false);
    setSelectedWordId(null);
    setDragWordId(null);
    setMatchedMap({});
    setFlippedUids([]);
    setMemMatchedIds([]);
    setMemLocked(false);
    setFilledLetter(null);
  }, [activeId, sessionIndex, unit.id]);

  const groupItems = useMemo(() => getL2SessionItems(unit, sessionIndex), [unit, sessionIndex]);

  useEffect(() => {
    level2AudioManager.preload(groupItems.map((i) => i.audio));
  }, [groupItems]);
  const memoryRotation = useMemo(
    () => getLevel2UnitProgress(unit.id).groupProgress[sessionIndex]?.memoryRotation ?? 0,
    [unit.id, sessionIndex]
  );

  const findRounds = useMemo(
    () => (activeId === 'listen-find' ? generateL2FindRounds(unit, sessionIndex) : []),
    [activeId, unit, sessionIndex]
  );
  const matchBoard = useMemo(
    () => (activeId === 'word-picture-match' ? generateL2WordMatchBoard(unit, sessionIndex) : null),
    [activeId, unit, sessionIndex]
  );
  const memoryDeck = useMemo(
    () => (activeId === 'memory-match' ? generateL2MemoryDeck(unit, sessionIndex, memoryRotation) : []),
    [activeId, unit, sessionIndex, memoryRotation]
  );
  const spellingRounds = useMemo(
    () => (activeId === 'missing-letter' ? generateL2MissingLetterRounds(unit, sessionIndex) : []),
    [activeId, unit, sessionIndex]
  );
  const revisionQuestions = useMemo(
    () => (activeId === 'group-review' ? generateL2RevisionQuestions(unit, sessionIndex, 6) : []),
    [activeId, unit, sessionIndex]
  );

  const totalSteps =
    activeId === 'listen-learn'
      ? groupItems.length
      : activeId === 'listen-find'
      ? findRounds.length
      : activeId === 'word-picture-match'
      ? matchBoard?.pictures.length ?? 5
      : activeId === 'memory-match'
      ? Math.max(1, Math.floor(memoryDeck.length / 2))
      : activeId === 'missing-letter'
      ? spellingRounds.length
      : revisionQuestions.length;

  const progressCurrent =
    activeId === 'word-picture-match'
      ? Object.keys(matchedMap).length
      : activeId === 'memory-match'
      ? memMatchedIds.length
      : stepIdx + 1;

  const playWord = useCallback((item: Level2VocabItem) => {
    return level2AudioManager.playWord(item.audio, item.name);
  }, []);

  const playCurrentPrompt = useCallback(() => {
    if (finished) return;
    if (activeId === 'listen-learn' && groupItems[stepIdx]) {
      level2AudioManager.playIntroduceWord(groupItems[stepIdx]);
    } else if (activeId === 'listen-find' && findRounds[stepIdx]) {
      level2AudioManager.playWhereIsWord(findRounds[stepIdx].target);
    } else if (activeId === 'word-picture-match') {
      level2AudioManager.playInstruction('match_word_picture');
    } else if (activeId === 'memory-match') {
      level2AudioManager.playInstruction('find_matching_pair');
    } else if (activeId === 'missing-letter' && spellingRounds[stepIdx]) {
      level2AudioManager.playCompleteWord(spellingRounds[stepIdx].item, stepIdx === 0);
    } else if (activeId === 'group-review' && revisionQuestions[stepIdx]) {
      const q = revisionQuestions[stepIdx];
      if (q.kind === 'find') {
        level2AudioManager.playWhereIsWord(q.round.target);
      } else {
        level2AudioManager.playCompleteWord(q.round.item, false);
      }
    }
  }, [finished, activeId, groupItems, stepIdx, findRounds, spellingRounds, revisionQuestions]);

  // Auto-play ElevenLabs audio prompt on activity/step transition (without restarting on unrelated re-renders)
  const playCurrentPromptRef = useRef(playCurrentPrompt);
  playCurrentPromptRef.current = playCurrentPrompt;

  useEffect(() => {
    if (finished) return;
    const t = window.setTimeout(() => {
      playCurrentPromptRef.current();
    }, 240);
    return () => window.clearTimeout(t);
  }, [activeId, stepIdx, finished, unit.id, sessionIndex]);

  const finishActivity = useCallback(() => {
    if (activeId === 'group-review') {
      markLevel2ReviewCompleted(unit.id, sessionIndex);
    } else {
      if (activeId === 'listen-learn') {
        markLevel2ItemsIntroduced(
          unit.id,
          groupItems.map((i) => i.id)
        );
      }
      markLevel2GroupActivityCompleted(unit.id, sessionIndex, activeId, totalGroups);
    }
    level2AudioManager.playFeedback('complete');
    window.setTimeout(() => {
      level2AudioManager.playFeedbackVoice(
        activeId === 'memory-match' || activeId === 'missing-letter'
          ? 'excellent_work'
          : 'well_done'
      );
    }, 450);
    setCelebrate(true);
    setFinished(true);
  }, [activeId, unit.id, sessionIndex, groupItems, totalGroups]);

  const advance = useCallback(() => {
    setSuccessId(null);
    setWrongId(null);
    setRetried(false);
    setCelebrate(false);
    setFilledLetter(null);
    if (stepIdx + 1 >= totalSteps) {
      finishActivity();
    } else {
      setStepIdx((p) => p + 1);
    }
  }, [stepIdx, totalSteps, finishActivity]);

  // Activity 2: Listen and Find answer handler
  const handleFindAnswer = (
    chosen: Level2VocabItem,
    target: Level2VocabItem,
    stage: Level2CoreActivityId = 'listen-find'
  ) => {
    if (successId) return;
    if (chosen.id === target.id) {
      recordLevel2Attempt(unit.id, target.id, true, stage, retried);
      recordLevel2GroupQuestion(unit.id, sessionIndex, true);
      setSuccessId(chosen.id);
      setCelebrate(true);
      level2AudioManager.playFeedback('correct');
      window.setTimeout(() => advance(), 1000);
    } else {
      recordLevel2Attempt(unit.id, target.id, false, stage, true);
      setRetried(true);
      setWrongId(chosen.id);
      level2AudioManager.playFeedback('wrong');
      window.setTimeout(() => setWrongId(null), 600);
    }
  };

  // Activity 3: Word & Picture Matching handler
  const handlePlaceWord = (wordId: string, pictureItem: Level2VocabItem) => {
    if (matchedMap[pictureItem.id]) return; // already filled
    if (Object.values(matchedMap).includes(wordId)) return; // prevent duplicate matching
    if (wordId === pictureItem.id) {
      recordLevel2Attempt(unit.id, pictureItem.id, true, 'word-picture-match', false);
      recordLevel2GroupQuestion(unit.id, sessionIndex, true);
      const next = { ...matchedMap, [pictureItem.id]: wordId };
      setMatchedMap(next);
      setSelectedWordId(null);
      setDragWordId(null);
      level2AudioManager.playFeedback('correct');
      if (matchBoard && Object.keys(next).length >= matchBoard.pictures.length) {
        setCelebrate(true);
        window.setTimeout(() => finishActivity(), 850);
      }
    } else {
      recordLevel2Attempt(unit.id, pictureItem.id, false, 'word-picture-match', true);
      setWrongId(pictureItem.id);
      level2AudioManager.playFeedback('wrong');
      window.setTimeout(() => setWrongId(null), 550);
    }
  };

  // Activity 4: Memory Card Matching handler
  const handleFlip = (card: L2MemoryCard) => {
    if (memLocked) return;
    if (memMatchedIds.includes(card.itemId)) return;
    if (flippedUids.includes(card.uid)) return;

    if (card.kind === 'word') playWord(card.item);

    const next = [...flippedUids, card.uid];
    setFlippedUids(next);

    if (next.length === 2) {
      setMemLocked(true);
      const c1 = memoryDeck.find((c) => c.uid === next[0]);
      const c2 = memoryDeck.find((c) => c.uid === next[1]);
      if (c1 && c2 && c1.itemId === c2.itemId && c1.kind !== c2.kind) {
        recordLevel2Attempt(unit.id, c1.itemId, true, 'memory-match', false);
        recordLevel2GroupQuestion(unit.id, sessionIndex, true);
        const nextMatched = [...memMatchedIds, c1.itemId];
        setMemMatchedIds(nextMatched);
        setCelebrate(true);
        level2AudioManager.playFeedback('correct');
        window.setTimeout(() => {
          setFlippedUids([]);
          setMemLocked(false);
          setCelebrate(false);
          if (nextMatched.length >= Math.floor(memoryDeck.length / 2)) {
            finishActivity();
          }
        }, 700);
      } else {
        if (c1) recordLevel2Attempt(unit.id, c1.itemId, false, 'memory-match', true);
        level2AudioManager.playFeedback('wrong');
        window.setTimeout(() => {
          setFlippedUids([]);
          setMemLocked(false);
        }, 850);
      }
    }
  };

  // Activity 5: Missing Letter answer handler
  const handleLetterPick = (letter: string, expected: string, item: Level2VocabItem) => {
    if (successId) return;
    if (letter === expected) {
      recordLevel2Attempt(unit.id, item.id, true, 'missing-letter', retried);
      recordLevel2GroupQuestion(unit.id, sessionIndex, true);
      setFilledLetter(letter);
      setSuccessId(letter);
      setCelebrate(true);
      level2AudioManager.playFeedback('correct');
      window.setTimeout(() => advance(), 1000);
    } else {
      recordLevel2Attempt(unit.id, item.id, false, 'missing-letter', true);
      setRetried(true);
      setWrongId(letter);
      level2AudioManager.playFeedback('wrong');
      window.setTimeout(() => setWrongId(null), 550);
    }
  };

  const nextAct = useMemo(() => {
    const i = LEVEL2_CORE_ACTIVITIES.findIndex((a) => a.id === activeId);
    return i >= 0 && i + 1 < LEVEL2_CORE_ACTIVITIES.length
      ? LEVEL2_CORE_ACTIVITIES[i + 1]
      : undefined;
  }, [activeId]);

  const currentMeta =
    LEVEL2_CORE_ACTIVITIES.find((a) => a.id === activeId) ?? {
      title: 'Cumulative Revision',
    };

  const meadowStyle = { backgroundImage: "url('/assets/vocabulary/bg-meadow.webp')" };

  if (finished) {
    const showGroupUnlocked = activeId === 'missing-letter' && sessionIndex + 1 < totalGroups;
    const showRevisionPrompt =
      activeId === 'missing-letter' && ((sessionIndex + 1) % 2 === 0 || sessionIndex === totalGroups - 1);
    const gp = getLevel2UnitProgress(unit.id).groupProgress[sessionIndex];
    const earnedStars = gp?.completed ? Math.max(1, Math.min(3, gp.stars || 3)) : 3;
    const scorePct = gp?.totalQuestions ? gp.scorePct : 100;
    const starMsg =
      earnedStars === 3
        ? 'Amazing! Perfect work!'
        : earnedStars === 2
        ? 'Great job! Keep practising!'
        : "Well done! Let's practise again!";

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
                  s < earnedStars
                    ? '/assets/vocabulary/level2/ui/star-filled.png'
                    : '/assets/vocabulary/level2/ui/star-empty.png'
                }
                alt=""
                style={{ animationDelay: `${s * 140}ms` }}
                className="vocab-badge-pop h-12 w-12 object-contain drop-shadow-sm"
              />
            ))}
          </div>

          <img
            src="/assets/vocabulary/level2/ui/badge-well-done.png"
            alt="Well Done!"
            className="mx-auto mb-2 h-20 w-auto object-contain drop-shadow-md"
          />

          <h2 className="font-display text-3xl font-extrabold text-[#092B67]">
            {activeId === 'missing-letter'
              ? `Group ${sessionIndex + 1} Complete!`
              : activeId === 'group-review'
              ? 'Revision Complete!'
              : 'Well Done!'}
          </h2>
          <p className="mt-1 text-sm font-bold text-[#1D7A4C]">{starMsg}</p>
          <p className="mt-0.5 text-sm font-bold text-[#4A6082]">
            {unit.title} • Group {sessionIndex + 1} • {currentMeta.title} • Score: {scorePct}%
          </p>

          <div className="mt-6 flex flex-col gap-3">
            {nextAct && (
              <button
                type="button"
                onClick={() => onComplete(nextAct.id)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <Sparkles className="h-5 w-5" />
                <span>Next: {nextAct.title}</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            )}
            {showRevisionPrompt && (
              <button
                type="button"
                onClick={() => onComplete('group-review')}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <RotateCcw className="h-5 w-5" />
                <span>Start Cumulative Revision</span>
              </button>
            )}
            {showGroupUnlocked && !showRevisionPrompt && (
              <button
                type="button"
                onClick={() => onComplete(undefined)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
              >
                <span>Group {sessionIndex + 2} Unlocked!</span>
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

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-cover bg-center bg-no-repeat px-3 py-4 sm:px-6 sm:py-6"
      style={meadowStyle}
    >
      {/* Top Controls + Centered Circular Progress Dots & Counter (matches Level 1) */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-2 sm:gap-4">
        <button
          type="button"
          onClick={() => {
            level2AudioManager.stop();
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
          aria-label={`${currentMeta.title} progress ${Math.min(progressCurrent, totalSteps)} of ${totalSteps}`}
        >
          <span className="hidden font-display text-xs font-extrabold text-[#1261C9] sm:inline">
            {currentMeta.title}
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => {
              const cur =
                activeId === 'word-picture-match'
                  ? Object.keys(matchedMap).length
                  : activeId === 'memory-match'
                  ? memMatchedIds.length
                  : stepIdx;
              return (
                <span
                  key={i}
                  className={`h-2.5 rounded-full transition-all duration-300 sm:h-3 ${
                    i < cur
                      ? 'w-2.5 bg-[#3CC456] sm:w-3'
                      : i === cur
                      ? 'w-7 bg-[#FF9800] ring-2 ring-[#FFC629]/60 sm:w-8'
                      : 'w-2.5 bg-[#CBD5E1] sm:w-3'
                  }`}
                />
              );
            })}
          </div>
          <span className="ml-0.5 font-display text-xs font-extrabold text-[#092B67] sm:text-sm">
            {Math.min(progressCurrent, totalSteps)} / {totalSteps}
          </span>
        </div>

        <AudioControlsBar
          onReplay={playCurrentPrompt}
          showReplay
          controller={level2AudioManager}
        />
      </div>

      {audioUnavailable && (
        <div
          role="status"
          className="relative z-10 mx-auto mt-3 inline-flex items-center gap-2 rounded-full border-2 border-[#FFC629] bg-[#FFFDF5]/95 px-4 py-1.5 text-xs font-bold text-[#8A5200] shadow-sm"
        >
          <span>Audio temporarily unavailable for &ldquo;{audioUnavailable}&rdquo;.</span>
        </div>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center py-4 sm:py-6">
        {/* ACTIVITY 1: LISTEN AND LEARN (Picture + Audio ONLY — NO written word/meaning/sentence!) */}
        {activeId === 'listen-learn' && groupItems[stepIdx] && (
          <div className="flex w-full items-center justify-center gap-2 sm:gap-6">
            <button
              type="button"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
              aria-label="Previous word"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white text-[#092B67] shadow-lg transition-all hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-14 sm:w-14"
            >
              <ArrowLeft className="h-5 w-5 sm:h-7 sm:w-7" />
            </button>

            <button
              type="button"
              onClick={playCurrentPrompt}
              aria-label="Listen to picture"
              className="group flex aspect-square w-full max-w-[300px] cursor-pointer items-center justify-center rounded-[34px] border-[5px] border-[#FFC629] bg-white p-6 shadow-[0_20px_45px_-12px_rgba(9,43,103,0.32)] ring-4 ring-[#F59E0B]/25 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] sm:max-w-[380px] sm:rounded-[40px] sm:p-8"
            >
              <ItemVisual
                image={groupItems[stepIdx].image}
                alt="Vocabulary illustration"
                className="animate-gentle-float h-full w-full object-contain"
              />
            </button>

            <button
              type="button"
              onClick={advance}
              aria-label={stepIdx + 1 >= totalSteps ? 'Finish Activity 1' : 'Next word'}
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white text-[#092B67] shadow-lg transition-all hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
            >
              <ArrowRight className="h-5 w-5 sm:h-7 sm:w-7" />
            </button>
          </div>
        )}

        {/* ACTIVITY 2: LISTEN AND FIND (4 randomized picture options — Level 1 card & prompt styling) */}
        {activeId === 'listen-find' && findRounds[stepIdx] && (
          <div className="flex w-full max-w-3xl flex-col items-center gap-6">
            <button
              type="button"
              onClick={playCurrentPrompt}
              className="inline-flex cursor-pointer items-center gap-3 rounded-full border-[3px] border-white bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3 font-display text-base font-extrabold text-[#092B67] shadow-lg transition-transform hover:scale-105 sm:text-lg"
            >
              <Volume2 className="h-6 w-6" />
              <span>Where is the {findRounds[stepIdx].target.name.toLowerCase()}?</span>
            </button>

            <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-4 sm:gap-6">
              {findRounds[stepIdx].choices.map((item) => {
                const isOk = successId === item.id;
                const isNo = wrongId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleFindAnswer(item, findRounds[stepIdx].target, 'listen-find')}
                    className={`relative storybook-card-shadow flex aspect-square cursor-pointer items-center justify-center rounded-[28px] border-4 bg-[#FFFDF5] p-5 transition-all duration-200 hover:-translate-y-1 ${
                      isOk
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                        : isNo
                        ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2]'
                        : 'border-white hover:border-[#FFC629]'
                    }`}
                  >
                    <ItemVisual image={item.image} alt="" />
                    {isOk && (
                      <>
                        <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-md">
                          <Check className="h-6 w-6 stroke-[3]" />
                        </span>
                        <span className="vocab-sparkle-star pointer-events-none absolute top-0 left-1/2 text-[#FFC629]">
                          <Star className="h-8 w-8 fill-[#FFC629]" />
                        </span>
                      </>
                    )}
                    {isNo && (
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

        {/* ACTIVITY 3: WORD AND PICTURE MATCHING (5 pictures with empty slots ↔ 5 shuffled words) */}
        {activeId === 'word-picture-match' && matchBoard && (
          <div className="flex w-full max-w-5xl flex-col items-center gap-6">
            <div className="rounded-full border-2 border-white/80 bg-white/90 px-5 py-2 text-center font-display text-sm font-extrabold text-[#092B67] shadow-sm backdrop-blur-xs sm:text-base">
              Drag each word (or tap a word, then tap a picture block) to match all 5!
            </div>

            {/* 5 Pictures with Empty Matching Block Underneath */}
            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {matchBoard.pictures.map((pic) => {
                const matchedWordId = matchedMap[pic.id];
                const matchedWord = matchedWordId
                  ? matchBoard.words.find((w) => w.id === matchedWordId)
                  : null;
                const isNo = wrongId === pic.id;
                return (
                  <div
                    key={pic.id}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      const wid = dragWordId || selectedWordId;
                      if (wid) handlePlaceWord(wid, pic);
                    }}
                    onClick={() => {
                      if (!matchedWord && selectedWordId) {
                        handlePlaceWord(selectedWordId, pic);
                      }
                    }}
                    className={`storybook-card-shadow relative flex cursor-pointer flex-col items-center gap-2.5 rounded-[28px] border-4 bg-[#FFFDF5] p-3 transition-all duration-200 ${
                      matchedWord
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                        : isNo
                        ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2]'
                        : selectedWordId
                        ? 'border-[#FFC629] ring-4 ring-[#F59E0B]/25'
                        : 'border-white hover:border-[#FFC629]'
                    }`}
                  >
                    <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-white p-2">
                      <ItemVisual image={pic.image} alt="" />
                    </div>
                    <div
                      className={`flex min-h-[42px] w-full items-center justify-center rounded-xl border-2 px-2 text-center font-display text-sm font-extrabold ${
                        matchedWord
                          ? 'border-[#2DC66E] bg-white text-[#1D7A4C]'
                          : 'border-dashed border-[#CBD5E1] bg-white/80 text-[#64748B]'
                      }`}
                    >
                      {matchedWord ? (
                        <span className="inline-flex items-center gap-1">
                          <Check className="h-4 w-4" />
                          {matchedWord.name}
                        </span>
                      ) : (
                        'Drop word'
                      )}
                    </div>
                    {matchedWord && (
                      <span className="vocab-badge-pop pointer-events-none absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-sm">
                        <Check className="h-4 w-4 stroke-[3]" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 5 Shuffled Vocabulary Word Chips */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              {matchBoard.words.map((w) => {
                const used = Object.values(matchedMap).includes(w.id);
                const selected = selectedWordId === w.id;
                if (used) return null;
                return (
                  <button
                    key={w.id}
                    type="button"
                    draggable
                    onDragStart={() => {
                      setDragWordId(w.id);
                      setSelectedWordId(w.id);
                      playWord(w);
                    }}
                    onClick={() => {
                      setSelectedWordId(w.id);
                      playWord(w);
                    }}
                    className={`cursor-pointer rounded-full border-[3px] px-6 py-3 font-display text-base font-extrabold shadow-lg transition-all ${
                      selected
                        ? 'scale-105 border-white bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] text-[#092B67] ring-4 ring-[#FFC629]/50'
                        : 'border-[#FFC629] bg-[#FFFDF5] text-[#092B67] hover:-translate-y-0.5 hover:border-[#F57C00]'
                    }`}
                  >
                    {w.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ACTIVITY 4: MEMORY CARD MATCHING (4 pairs = 8 cards: 4 pictures + 4 words — Level 1 styling) */}
        {activeId === 'memory-match' && (
          <div className="flex w-full max-w-3xl flex-col items-center gap-5">
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-extrabold">
              <span className="rounded-full border-2 border-white/80 bg-white/90 px-4 py-1.5 font-display text-[#1D7A4C] shadow-sm">
                Matched: {memMatchedIds.length}
              </span>
              <span className="rounded-full border-2 border-white/80 bg-white/90 px-4 py-1.5 font-display text-[#092B67] shadow-sm">
                Remaining: {Math.max(0, Math.floor(memoryDeck.length / 2) - memMatchedIds.length)}
              </span>
            </div>

            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {memoryDeck.map((card) => {
                const isMatched = memMatchedIds.includes(card.itemId);
                const isFlipped = isMatched || flippedUids.includes(card.uid);
                return (
                  <button
                    key={card.uid}
                    type="button"
                    onClick={() => handleFlip(card)}
                    className={`relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border-4 p-3 shadow-lg transition-all duration-200 ${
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
                          {card.kind === 'picture' ? 'Pic' : 'Word'}
                        </span>
                      </div>
                    ) : card.kind === 'picture' ? (
                      <ItemVisual image={card.item.image} alt={card.item.name} />
                    ) : (
                      <span className="font-display text-center text-base font-extrabold text-[#092B67] sm:text-lg">
                        {card.item.name}
                      </span>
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

        {/* ACTIVITY 5: MISSING LETTER CHALLENGE (Level 1 card & tile styling) */}
        {activeId === 'missing-letter' && spellingRounds[stepIdx] && (() => {
          const r = spellingRounds[stepIdx];
          return (
            <div className="flex w-full max-w-xl flex-col items-center gap-5">
              <button
                type="button"
                onClick={() => playWord(r.item)}
                aria-label="Hear word"
                className="flex h-44 w-44 cursor-pointer items-center justify-center rounded-[32px] border-[5px] border-[#FFC629] bg-white p-5 shadow-[0_16px_36px_-10px_rgba(9,43,103,0.28)] ring-4 ring-[#F59E0B]/20 transition-transform hover:scale-[1.02] sm:h-52 sm:w-52"
              >
                <ItemVisual image={r.item.image} alt="" />
              </button>

              <div className="flex flex-col items-center gap-3 text-center">
                <span className="rounded-full border-2 border-white/80 bg-white/90 px-5 py-1.5 font-display text-sm font-extrabold text-[#092B67] shadow-sm">
                  Complete the word
                </span>
                <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-white/90 bg-white/85 px-4 py-3 shadow-md backdrop-blur-xs">
                  {r.displayChars.map((ch, i) => (
                    <span
                      key={i}
                      className={`inline-flex h-11 w-9 items-center justify-center rounded-xl font-display text-xl font-extrabold sm:h-12 sm:w-10 sm:text-2xl ${
                        ch.char === ' '
                          ? 'w-4'
                          : ch.isBlank
                          ? filledLetter
                            ? 'border-2 border-[#2DC66E] bg-[#EEF8F4] text-[#1D7A4C]'
                            : 'border-2 border-dashed border-[#FF9800] bg-[#FFF4DB] text-[#F57C00]'
                          : 'border border-[#CFE0F7] bg-white text-[#092B67]'
                      }`}
                    >
                      {ch.isBlank ? filledLetter ?? '_' : ch.char}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid w-full grid-cols-3 gap-3 sm:gap-5">
                {r.options.map((letter) => {
                  const isOk = successId === letter;
                  const isNo = wrongId === letter;
                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => handleLetterPick(letter, r.missingLetter, r.item)}
                      className={`relative storybook-card-shadow cursor-pointer rounded-[24px] border-4 py-4 font-display text-2xl font-extrabold transition-all sm:text-3xl ${
                        isOk
                          ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4] text-[#1D7A4C]'
                          : isNo
                          ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2] text-[#B91C1C]'
                          : 'border-white bg-[#FFFDF5] text-[#092B67] hover:-translate-y-1 hover:border-[#FFC629]'
                      }`}
                    >
                      {letter}
                      {isOk && (
                        <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-md">
                          <Check className="h-5 w-5 stroke-[3]" />
                        </span>
                      )}
                      {isNo && (
                        <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#EF4444] text-white shadow-md">
                          <X className="h-4 w-4 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* CUMULATIVE REVISION (Mixed Listen & Find + Missing Letter — Level 1 styling) */}
        {activeId === 'group-review' && revisionQuestions[stepIdx] && (() => {
          const q = revisionQuestions[stepIdx];
          if (q.kind === 'find') {
            return (
              <div className="flex w-full max-w-3xl flex-col items-center gap-6">
                <button
                  type="button"
                  onClick={playCurrentPrompt}
                  className="inline-flex cursor-pointer items-center gap-3 rounded-full border-[3px] border-white bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3 font-display text-base font-extrabold text-[#092B67] shadow-lg transition-transform hover:scale-105 sm:text-lg"
                >
                  <Volume2 className="h-6 w-6" />
                  <span>Where is the {q.round.target.name.toLowerCase()}?</span>
                </button>
                <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-4 sm:gap-6">
                  {q.round.choices.map((item) => {
                    const isOk = successId === item.id;
                    const isNo = wrongId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleFindAnswer(item, q.round.target, 'listen-find')}
                        className={`relative storybook-card-shadow flex aspect-square cursor-pointer items-center justify-center rounded-[28px] border-4 bg-[#FFFDF5] p-5 transition-all duration-200 hover:-translate-y-1 ${
                          isOk
                            ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                            : isNo
                            ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2]'
                            : 'border-white hover:border-[#FFC629]'
                        }`}
                      >
                        <ItemVisual image={item.image} alt="" />
                        {isOk && (
                          <span className="vocab-badge-pop pointer-events-none absolute -top-2.5 -right-2.5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-md">
                            <Check className="h-6 w-6 stroke-[3]" />
                          </span>
                        )}
                        {isNo && (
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
          }
          const r = q.round;
          return (
            <div className="flex w-full max-w-xl flex-col items-center gap-5">
              <button
                type="button"
                onClick={() => playWord(r.item)}
                aria-label="Hear word"
                className="flex h-44 w-44 cursor-pointer items-center justify-center rounded-[32px] border-[5px] border-[#FFC629] bg-white p-5 shadow-[0_16px_36px_-10px_rgba(9,43,103,0.28)] ring-4 ring-[#F59E0B]/20"
              >
                <ItemVisual image={r.item.image} alt="" />
              </button>
              <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-white/90 bg-white/85 px-4 py-3 shadow-md backdrop-blur-xs">
                {r.displayChars.map((ch, i) => (
                  <span
                    key={i}
                    className={`inline-flex h-11 w-9 items-center justify-center rounded-xl font-display text-xl font-extrabold ${
                      ch.char === ' '
                        ? 'w-4'
                        : ch.isBlank
                        ? filledLetter
                          ? 'border-2 border-[#2DC66E] bg-[#EEF8F4] text-[#1D7A4C]'
                          : 'border-2 border-dashed border-[#FF9800] bg-[#FFF4DB] text-[#F57C00]'
                        : 'border border-[#CFE0F7] bg-white text-[#092B67]'
                    }`}
                  >
                    {ch.isBlank ? filledLetter ?? '_' : ch.char}
                  </span>
                ))}
              </div>
              <div className="grid w-full grid-cols-3 gap-3 sm:gap-5">
                {r.options.map((letter) => (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => handleLetterPick(letter, r.missingLetter, r.item)}
                    className={`storybook-card-shadow cursor-pointer rounded-[24px] border-4 py-4 font-display text-2xl font-extrabold transition-all sm:text-3xl ${
                      successId === letter
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4] text-[#1D7A4C]'
                        : wrongId === letter
                        ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2] text-[#B91C1C]'
                        : 'border-white bg-[#FFFDF5] text-[#092B67] hover:-translate-y-1 hover:border-[#FFC629]'
                    }`}
                  >
                    {letter}
                  </button>
                ))}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
