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
import { audioManager } from '../../level1/audioManager';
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
    return () => {
      audioManager.stop();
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
    if (item.audio) {
      return audioManager.playWord(item.audio, item.name);
    }
    return audioManager.playClue(item.name);
  }, []);

  const playCurrentPrompt = useCallback(() => {
    if (finished) return;
    if (activeId === 'listen-learn' && groupItems[stepIdx]) {
      const item = groupItems[stepIdx];
      const article = /^[aeiou]/i.test(item.name) ? 'an' : 'a';
      audioManager.playClue(`This is ${article} ${item.name}.`);
    } else if (activeId === 'listen-find' && findRounds[stepIdx]) {
      const t = findRounds[stepIdx].target;
      if (t.audio) {
        audioManager.playPromptAndWord('where_is', t.audio, t.name);
      } else {
        audioManager.playClue(`Where is the ${t.name}?`);
      }
    } else if (activeId === 'missing-letter' && spellingRounds[stepIdx]) {
      playWord(spellingRounds[stepIdx].item);
    } else if (activeId === 'group-review' && revisionQuestions[stepIdx]) {
      const q = revisionQuestions[stepIdx];
      if (q.kind === 'find') {
        if (q.round.target.audio) {
          audioManager.playPromptAndWord('where_is', q.round.target.audio, q.round.target.name);
        } else {
          audioManager.playClue(`Where is the ${q.round.target.name}?`);
        }
      } else {
        playWord(q.round.item);
      }
    }
  }, [finished, activeId, groupItems, stepIdx, findRounds, spellingRounds, revisionQuestions, playWord]);

  // Auto-play audio prompt on word/question transition
  useEffect(() => {
    if (finished || activeId === 'word-picture-match' || activeId === 'memory-match') return;
    const t = window.setTimeout(() => {
      playCurrentPrompt();
    }, 240);
    return () => window.clearTimeout(t);
  }, [activeId, stepIdx, finished, playCurrentPrompt]);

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
    audioManager.playFeedback('complete');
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
      audioManager.playFeedback('correct');
      window.setTimeout(() => advance(), 1000);
    } else {
      recordLevel2Attempt(unit.id, target.id, false, stage, true);
      setRetried(true);
      setWrongId(chosen.id);
      audioManager.playFeedback('wrong');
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
      audioManager.playFeedback('correct');
      if (matchBoard && Object.keys(next).length >= matchBoard.pictures.length) {
        setCelebrate(true);
        window.setTimeout(() => finishActivity(), 850);
      }
    } else {
      recordLevel2Attempt(unit.id, pictureItem.id, false, 'word-picture-match', true);
      setWrongId(pictureItem.id);
      audioManager.playFeedback('wrong');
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
        audioManager.playFeedback('correct');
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
        audioManager.playFeedback('wrong');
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
      audioManager.playFeedback('correct');
      window.setTimeout(() => advance(), 1000);
    } else {
      recordLevel2Attempt(unit.id, item.id, false, 'missing-letter', true);
      setRetried(true);
      setWrongId(letter);
      audioManager.playFeedback('wrong');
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
      <div className="relative mx-auto flex min-h-[75vh] max-w-lg flex-col items-center justify-center px-4 py-10 text-center">
        <div className="storybook-shadow w-full rounded-[32px] border-2 border-[#B9DDF0] bg-white p-8">
          <div className="mb-3 flex justify-center gap-2">
            {[0, 1, 2].map((s) => (
              <Star
                key={s}
                style={{ animationDelay: `${s * 140}ms` }}
                className={`vocab-badge-pop h-11 w-11 ${
                  s < earnedStars
                    ? 'fill-[#FFC629] text-[#E0A800]'
                    : 'fill-[#F1F5F9] text-[#CBD5E1]'
                }`}
              />
            ))}
          </div>
          <h2 className="font-display text-3xl font-extrabold text-[#092B67]">
            {activeId === 'missing-letter'
              ? `Group ${sessionIndex + 1} Complete!`
              : activeId === 'group-review'
              ? 'Revision Complete!'
              : 'Well Done!'}
          </h2>
          <p className="mt-1 text-sm font-bold text-[#1D7A4C]">{starMsg}</p>
          <p className="mt-0.5 text-xs font-semibold text-[#4A6082]">
            {unit.title} • {currentMeta.title} • Score: {scorePct}%
          </p>

          <div className="mt-6 flex flex-col gap-3">
            {nextAct && (
              <button
                type="button"
                onClick={() => onComplete(nextAct.id)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] px-7 py-3.5 font-display text-lg font-bold text-white shadow-md hover:bg-[#E0743D]"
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
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#76BDB5] px-7 py-3.5 font-display text-lg font-bold text-white shadow-md hover:bg-[#5FA8A0]"
              >
                <RotateCcw className="h-5 w-5" />
                <span>Start Cumulative Revision</span>
              </button>
            )}
            {showGroupUnlocked && !showRevisionPrompt && (
              <button
                type="button"
                onClick={() => onComplete(undefined)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1261C9] px-7 py-3.5 font-display text-lg font-bold text-white shadow-md hover:bg-[#0E4A9E]"
              >
                <span>Group {sessionIndex + 2} Unlocked!</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onComplete(undefined)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#CFE0F7] bg-[#F1F7FF] px-6 py-3 font-display text-base font-bold text-[#092B67]"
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
    <div className="mx-auto flex min-h-[calc(100vh-76px)] max-w-5xl flex-col px-4 py-5 pb-16 sm:px-6">
      {/* Consistent Pastel Top Bar */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            audioManager.stop();
            onExit();
          }}
          aria-label="Back to unit"
          className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#CFE0F7] bg-white text-[#092B67] shadow-xs"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center">
          <span className="font-display text-sm font-extrabold text-[#092B67] sm:text-base">
            {currentMeta.title}
          </span>
          <div className="mt-1 flex items-center gap-1.5">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <span
                key={i}
                className={`h-2.5 rounded-full transition-all ${
                  i <
                  (activeId === 'word-picture-match'
                    ? Object.keys(matchedMap).length
                    : activeId === 'memory-match'
                    ? memMatchedIds.length
                    : stepIdx)
                    ? 'w-2.5 bg-[#76BDB5]'
                    : i ===
                      (activeId === 'word-picture-match'
                        ? Object.keys(matchedMap).length
                        : activeId === 'memory-match'
                        ? memMatchedIds.length
                        : stepIdx)
                    ? 'w-7 bg-[#F28B55]'
                    : 'w-2.5 bg-[#DCEBF4]'
                }`}
              />
            ))}
            <span className="ml-1 text-xs font-extrabold text-[#4A6082]">
              {Math.min(progressCurrent, totalSteps)} / {totalSteps}
            </span>
          </div>
        </div>

        <AudioControlsBar
          onReplay={playCurrentPrompt}
          showReplay={activeId !== 'word-picture-match' && activeId !== 'memory-match'}
        />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">
        {/* ACTIVITY 1: LISTEN AND LEARN (Picture + Audio ONLY — NO written word/meaning/sentence!) */}
        {activeId === 'listen-learn' && groupItems[stepIdx] && (
          <div className="flex w-full max-w-md flex-col items-center gap-6">
            <div className="flex w-full items-center justify-center gap-4 sm:gap-8">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
                aria-label="Previous"
                className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#CFE0F7] bg-white text-[#092B67] shadow-md transition-transform hover:scale-105 disabled:opacity-40 sm:h-14 sm:w-14"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>

              <button
                type="button"
                onClick={playCurrentPrompt}
                aria-label="Listen to picture"
                className="storybook-shadow flex aspect-square w-full max-w-[340px] cursor-pointer items-center justify-center rounded-[36px] border-4 border-[#FFD978] bg-white p-7 transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <ItemVisual image={groupItems[stepIdx].image} alt="Vocabulary illustration" />
              </button>

              <button
                type="button"
                onClick={advance}
                aria-label={stepIdx + 1 >= totalSteps ? 'Finish Activity 1' : 'Next'}
                className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#CFE0F7] bg-white text-[#092B67] shadow-md transition-transform hover:scale-105 sm:h-14 sm:w-14"
              >
                <ArrowRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        )}

        {/* ACTIVITY 2: LISTEN AND FIND (4 randomized picture options) */}
        {activeId === 'listen-find' && findRounds[stepIdx] && (
          <div className="flex w-full max-w-3xl flex-col items-center gap-5">
            <button
              type="button"
              onClick={playCurrentPrompt}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border-2 border-[#76BDB5] bg-[#EEF8F4] px-6 py-2.5 font-display text-base font-bold text-[#265147] shadow-xs"
            >
              <Volume2 className="h-5 w-5 text-[#4F988F]" />
              <span>Where is the {findRounds[stepIdx].target.name.toLowerCase()}?</span>
            </button>

            <div className="grid w-full grid-cols-2 gap-4 sm:gap-5">
              {findRounds[stepIdx].choices.map((item) => {
                const isOk = successId === item.id;
                const isNo = wrongId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleFindAnswer(item, findRounds[stepIdx].target, 'listen-find')}
                    className={`relative storybook-card-shadow flex aspect-square cursor-pointer items-center justify-center rounded-[28px] border-4 bg-white p-5 transition-all hover:-translate-y-1 ${
                      isOk
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                        : isNo
                        ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2]'
                        : 'border-[#DCEBF4] hover:border-[#FFD978]'
                    }`}
                  >
                    <ItemVisual image={item.image} alt="" />
                    {isOk && (
                      <>
                        <span className="vocab-badge-pop absolute -top-2.5 -right-2.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#2DC66E] text-white shadow-md">
                          <Check className="h-5 w-5 stroke-[3]" />
                        </span>
                        <span className="vocab-sparkle-star pointer-events-none absolute -top-3 left-1/3 text-[#FFC629]">
                          <Star className="h-5 w-5 fill-[#FFC629]" />
                        </span>
                        <span className="vocab-sparkle-star pointer-events-none absolute top-1 left-2/3 text-[#FFE066]">
                          <Star className="h-4 w-4 fill-[#FFE066]" />
                        </span>
                      </>
                    )}
                    {isNo && (
                      <span className="vocab-badge-pop absolute -top-2.5 -right-2.5 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#EF4444] text-white">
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
            <p className="rounded-full bg-[#EEF7FC] px-5 py-2 text-center text-sm font-bold text-[#092B67]">
              Drag each word (or tap a word, then tap a picture block) to match all 5!
            </p>

            {/* 5 Pictures with Empty Matching Block Underneath */}
            <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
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
                    className={`flex cursor-pointer flex-col items-center gap-2.5 rounded-[24px] border-2 bg-white p-3 shadow-sm transition-all ${
                      matchedWord
                        ? 'border-[#2DC66E] bg-[#EEF8F4]'
                        : isNo
                        ? 'vocab-card-wrong border-[#F87171]'
                        : selectedWordId
                        ? 'border-[#FFB703] ring-2 ring-[#FFD978]/50'
                        : 'border-[#DCEBF4]'
                    }`}
                  >
                    <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-[#F8FBFF] p-2">
                      <ItemVisual image={pic.image} alt="" />
                    </div>
                    <div
                      className={`flex min-h-[42px] w-full items-center justify-center rounded-xl border-2 px-2 text-center font-display text-sm font-bold ${
                        matchedWord
                          ? 'border-[#2DC66E] bg-white text-[#1D7A4C]'
                          : 'border-dashed border-[#94A3B8] bg-[#F8FAFC] text-[#94A3B8]'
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
                    className={`cursor-pointer rounded-2xl border-2 px-5 py-3 font-display text-base font-extrabold shadow-sm transition-all ${
                      selected
                        ? 'scale-105 border-[#1261C9] bg-[#E6F1FF] text-[#092B67] ring-2 ring-[#168FE5]/40'
                        : 'border-[#FFD978] bg-[#FFF4DB] text-[#092B67] hover:-translate-y-0.5'
                    }`}
                  >
                    {w.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ACTIVITY 4: MEMORY CARD MATCHING (4 pairs = 8 cards: 4 pictures + 4 words) */}
        {activeId === 'memory-match' && (
          <div className="flex w-full max-w-3xl flex-col items-center gap-5">
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-extrabold">
              <span className="rounded-full bg-[#EEF8F4] px-4 py-1.5 text-[#1D7A4C]">
                Matched: {memMatchedIds.length}
              </span>
              <span className="rounded-full bg-[#EEF7FC] px-4 py-1.5 text-[#092B67]">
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
                    className={`flex aspect-square cursor-pointer items-center justify-center rounded-2xl border-4 p-3 shadow-md transition-all duration-200 ${
                      isMatched
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                        : isFlipped
                        ? 'border-[#FFD978] bg-white'
                        : 'border-white bg-gradient-to-b from-[#60A5FA] to-[#1261C9] text-white hover:-translate-y-1'
                    }`}
                  >
                    {!isFlipped ? (
                      <Star className="h-8 w-8 fill-[#FFE066] text-[#FFC629]" />
                    ) : card.kind === 'picture' ? (
                      <ItemVisual image={card.item.image} alt={card.item.name} />
                    ) : (
                      <span className="font-display text-center text-base font-extrabold text-[#092B67] sm:text-lg">
                        {card.item.name}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ACTIVITY 5: MISSING LETTER CHALLENGE */}
        {activeId === 'missing-letter' && spellingRounds[stepIdx] && (() => {
          const r = spellingRounds[stepIdx];
          return (
            <div className="flex w-full max-w-xl flex-col items-center gap-6">
              <div className="flex h-44 w-44 items-center justify-center rounded-[28px] border-2 border-[#DCEBF4] bg-white p-4 shadow-sm sm:h-52 sm:w-52">
                <ItemVisual image={r.item.image} alt="" />
              </div>

              <div className="text-center">
                <p className="mb-3 text-sm font-bold text-[#4A6082]">Complete the word</p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {r.displayChars.map((ch, i) => (
                    <span
                      key={i}
                      className={`inline-flex h-11 w-9 items-center justify-center rounded-xl font-display text-xl font-extrabold sm:h-12 sm:w-10 sm:text-2xl ${
                        ch.char === ' '
                          ? 'w-4'
                          : ch.isBlank
                          ? filledLetter
                            ? 'border-2 border-[#2DC66E] bg-[#EEF8F4] text-[#1D7A4C]'
                            : 'border-2 border-dashed border-[#F28B55] bg-[#FFF4DB] text-[#F28B55]'
                          : 'border border-[#DCEBF4] bg-white text-[#092B67]'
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
                      className={`cursor-pointer rounded-2xl border-4 py-4 font-display text-2xl font-extrabold shadow-md transition-all sm:text-3xl ${
                        isOk
                          ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4] text-[#1D7A4C]'
                          : isNo
                          ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2] text-[#B91C1C]'
                          : 'border-[#DCEBF4] bg-white text-[#092B67] hover:-translate-y-1 hover:border-[#FFD978]'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* CUMULATIVE REVISION (Mixed Listen & Find + Missing Letter) */}
        {activeId === 'group-review' && revisionQuestions[stepIdx] && (() => {
          const q = revisionQuestions[stepIdx];
          if (q.kind === 'find') {
            return (
              <div className="flex w-full max-w-3xl flex-col items-center gap-5">
                <button
                  type="button"
                  onClick={playCurrentPrompt}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#76BDB5] bg-[#EEF8F4] px-6 py-2.5 font-display text-base font-bold text-[#265147]"
                >
                  <Volume2 className="h-5 w-5" />
                  <span>Where is the {q.round.target.name.toLowerCase()}?</span>
                </button>
                <div className="grid w-full grid-cols-2 gap-4">
                  {q.round.choices.map((item) => {
                    const isOk = successId === item.id;
                    const isNo = wrongId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleFindAnswer(item, q.round.target, 'listen-find')}
                        className={`flex aspect-square cursor-pointer items-center justify-center rounded-[28px] border-4 bg-white p-5 shadow-sm transition-all ${
                          isOk
                            ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4]'
                            : isNo
                            ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2]'
                            : 'border-[#DCEBF4] hover:border-[#FFD978]'
                        }`}
                      >
                        <ItemVisual image={item.image} alt="" />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          }
          const r = q.round;
          return (
            <div className="flex w-full max-w-xl flex-col items-center gap-6">
              <div className="flex h-44 w-44 items-center justify-center rounded-[28px] border-2 border-[#DCEBF4] bg-white p-4 shadow-sm">
                <ItemVisual image={r.item.image} alt="" />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {r.displayChars.map((ch, i) => (
                  <span
                    key={i}
                    className={`inline-flex h-11 w-9 items-center justify-center rounded-xl font-display text-xl font-extrabold ${
                      ch.char === ' '
                        ? 'w-4'
                        : ch.isBlank
                        ? filledLetter
                          ? 'border-2 border-[#2DC66E] bg-[#EEF8F4] text-[#1D7A4C]'
                          : 'border-2 border-dashed border-[#F28B55] bg-[#FFF4DB] text-[#F28B55]'
                        : 'border border-[#DCEBF4] bg-white text-[#092B67]'
                    }`}
                  >
                    {ch.isBlank ? filledLetter ?? '_' : ch.char}
                  </span>
                ))}
              </div>
              <div className="grid w-full grid-cols-3 gap-3">
                {r.options.map((letter) => (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => handleLetterPick(letter, r.missingLetter, r.item)}
                    className={`cursor-pointer rounded-2xl border-4 py-4 font-display text-2xl font-extrabold shadow-md transition-all ${
                      successId === letter
                        ? 'vocab-card-correct border-[#2DC66E] bg-[#EEF8F4] text-[#1D7A4C]'
                        : wrongId === letter
                        ? 'vocab-card-wrong border-[#F87171] bg-[#FEF2F2] text-[#B91C1C]'
                        : 'border-[#DCEBF4] bg-white text-[#092B67] hover:border-[#FFD978]'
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
