import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ImageOff, Play, RotateCcw, Sparkles, Star, Volume2 } from 'lucide-react';
import type { Level2Unit, Level2VocabItem } from '../../../data/level2Vocabulary';
import { LEVEL2_ALL_ITEMS } from '../../../data/level2Vocabulary';
import { audioManager } from '../../level1/audioManager';
import { AudioControlsBar } from '../../level1/components/AudioControlsBar';
import { ConfettiBurst } from '../../level1/components/ConfettiBurst';
import {
  addLevel2TimeSpent,
  LEVEL2_ACTIVITIES,
  markLevel2ActivityCompleted,
  markLevel2ItemsIntroduced,
  recordLevel2Attempt,
  type Level2ActivityId,
} from '../progressStore';
import {
  buildChallengeQuestions,
  buildDifferenceQuestions,
  buildIdentifyQuestions,
  buildMatchWordPictureRounds,
  buildMeaningsQuestions,
  buildSentenceQuestions,
  buildThinkQuestions,
  getL2SessionItems,
  shuffle,
  type L2Question,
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
        <span className="text-[11px] font-bold">Image awaiting upload</span>
      </div>
    );
  }
  return <img src={image} alt={alt} className={className} />;
}

export function Level2ActivityRunner({
  unit,
  activityId,
  sessionIndex,
  onExit,
  onComplete,
}: Level2ActivityRunnerProps) {
  const [idx, setIdx] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  // Challenge results tracking
  const [correctTotal, setCorrectTotal] = useState(0);
  const [wrongTotal, setWrongTotal] = useState(0);
  const [masteredNames, setMasteredNames] = useState<string[]>([]);
  const [reviseNames, setReviseNames] = useState<string[]>([]);

  // Match Words & Pictures (Activity 03)
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);

  const startRef = useRef(Date.now());

  useEffect(() => {
    startRef.current = Date.now();
    return () => {
      audioManager.stop();
      addLevel2TimeSpent(unit.id, Math.round((Date.now() - startRef.current) / 1000));
    };
  }, [unit.id, activityId]);

  useEffect(() => {
    setIdx(0);
    setCelebrate(false);
    setSelectedId(null);
    setWrongId(null);
    setFinished(false);
    setCorrectTotal(0);
    setWrongTotal(0);
    setMasteredNames([]);
    setReviseNames([]);
    setSelectedWordId(null);
    setMatchedIds([]);
  }, [activityId, sessionIndex, unit.id]);

  const exploreItems = useMemo(() => getL2SessionItems(unit, sessionIndex), [unit, sessionIndex]);

  const matchRounds = useMemo(
    () => (activityId === 'match-words-pictures' ? buildMatchWordPictureRounds(unit, sessionIndex, 5) : []),
    [activityId, unit, sessionIndex]
  );

  const questions: L2Question[] = useMemo(() => {
    switch (activityId) {
      case 'listen-identify':
        return buildIdentifyQuestions(unit, sessionIndex, 5);
      case 'match-words-meanings':
        return buildMeaningsQuestions(unit, sessionIndex, 5);
      case 'find-difference':
        return buildDifferenceQuestions(unit, sessionIndex, LEVEL2_ALL_ITEMS, 5);
      case 'complete-sentence':
        return buildSentenceQuestions(unit, sessionIndex, 5);
      case 'listen-think-answer':
        return buildThinkQuestions(unit, sessionIndex, 5);
      case 'vocabulary-challenge':
        return buildChallengeQuestions(unit, sessionIndex, LEVEL2_ALL_ITEMS);
      default:
        return [];
    }
  }, [activityId, unit, sessionIndex]);

  const shuffledMatchWords = useMemo(() => {
    const r = matchRounds[idx];
    return r ? shuffle(r.items) : [];
  }, [matchRounds, idx]);

  const totalSteps =
    activityId === 'explore-discover'
      ? exploreItems.length
      : activityId === 'match-words-pictures'
      ? matchRounds.length
      : questions.length;

  const speakWordOrItem = useCallback((item: Level2VocabItem) => {
    if (item.audio) {
      audioManager.playWord(item.audio, item.name);
    } else {
      audioManager.playClue(item.name);
    }
  }, []);

  const replayPrompt = useCallback(() => {
    if (activityId === 'explore-discover') {
      const item = exploreItems[idx];
      if (item) audioManager.playClue(`${item.name}. ${item.meaning} ${item.example}`);
    } else if (questions[idx]) {
      audioManager.playClue(questions[idx].spokenText);
    }
  }, [activityId, exploreItems, idx, questions]);

  useEffect(() => {
    if (finished) return;
    const t = window.setTimeout(() => {
      if (activityId === 'explore-discover' && exploreItems[idx]) {
        speakWordOrItem(exploreItems[idx]);
      } else if (questions[idx] && (activityId === 'listen-identify' || activityId === 'find-difference' || activityId === 'listen-think-answer')) {
        audioManager.playClue(questions[idx].spokenText);
      }
    }, 220);
    return () => window.clearTimeout(t);
  }, [activityId, idx, finished, exploreItems, questions, speakWordOrItem]);

  const completeActivity = useCallback(
    (finalCorrect?: number, finalWrong?: number) => {
      const c = finalCorrect ?? correctTotal;
      const w = finalWrong ?? wrongTotal;
      const total = Math.max(1, c + w);
      const pct = Math.round((c / total) * 100);
      markLevel2ActivityCompleted(
        unit.id,
        activityId,
        activityId === 'vocabulary-challenge' ? pct : undefined
      );
      if (activityId === 'explore-discover') {
        markLevel2ItemsIntroduced(
          unit.id,
          exploreItems.map((i) => i.id)
        );
      }
      audioManager.playFeedback('complete');
      setCelebrate(true);
      setFinished(true);
    },
    [unit.id, activityId, exploreItems, correctTotal, wrongTotal]
  );

  const handleNextStep = useCallback(
    (finalCorrect?: number, finalWrong?: number) => {
      setSelectedId(null);
      setWrongId(null);
      setSelectedWordId(null);
      setMatchedIds([]);
      setCelebrate(false);
      if (idx + 1 >= totalSteps) {
        completeActivity(finalCorrect, finalWrong);
      } else {
        setIdx((p) => p + 1);
      }
    },
    [idx, totalSteps, completeActivity]
  );

  const handleSelectOption = (q: L2Question, optId: string) => {
    if (selectedId) return;
    const isCorrect = optId === q.correctId;
    recordLevel2Attempt(unit.id, q.target.id, isCorrect);

    if (isCorrect) {
      const nextCorrect = correctTotal + 1;
      setCorrectTotal(nextCorrect);
      setMasteredNames((prev) => [...new Set([...prev, q.target.name])]);
      setSelectedId(optId);
      setCelebrate(true);
      audioManager.playFeedback('correct');
      window.setTimeout(() => {
        handleNextStep(nextCorrect, wrongTotal);
      }, 950);
    } else {
      const nextWrong = wrongTotal + 1;
      setWrongTotal(nextWrong);
      setReviseNames((prev) => [...new Set([...prev, q.target.name])]);
      setWrongId(optId);
      audioManager.playFeedback('wrong');
      if (activityId === 'vocabulary-challenge') {
        window.setTimeout(() => {
          handleNextStep(correctTotal, nextWrong);
        }, 750);
      } else {
        window.setTimeout(() => {
          setWrongId((prev) => (prev === optId ? null : prev));
        }, 650);
      }
    }
  };

  const handleMatchAttempt = (wordId: string, imageItem: Level2VocabItem) => {
    if (matchedIds.includes(imageItem.id)) return;
    const isCorrect = wordId === imageItem.id;
    recordLevel2Attempt(unit.id, imageItem.id, isCorrect);

    if (isCorrect) {
      const nextMatched = [...matchedIds, imageItem.id];
      setMatchedIds(nextMatched);
      setSelectedWordId(null);
      setCorrectTotal((c) => c + 1);
      audioManager.playFeedback('correct');
      const roundItems = matchRounds[idx]?.items || [];
      if (nextMatched.length >= roundItems.length) {
        setCelebrate(true);
        window.setTimeout(() => handleNextStep(), 900);
      }
    } else {
      setWrongTotal((w) => w + 1);
      setWrongId(imageItem.id);
      audioManager.playFeedback('wrong');
      window.setTimeout(() => setWrongId(null), 600);
    }
  };

  const nextMeta = useMemo(() => {
    const i = LEVEL2_ACTIVITIES.findIndex((a) => a.id === activityId);
    return i >= 0 && i + 1 < LEVEL2_ACTIVITIES.length ? LEVEL2_ACTIVITIES[i + 1] : undefined;
  }, [activityId]);

  if (finished) {
    const totalAttempts = Math.max(1, correctTotal + wrongTotal);
    const pct = Math.round((correctTotal / totalAttempts) * 100);
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : 1;
    const isChallenge = activityId === 'vocabulary-challenge';

    return (
      <div className="relative mx-auto flex min-h-[75vh] max-w-xl flex-col items-center justify-center px-4 py-10 text-center">
        <ConfettiBurst active={true} />
        <div className="storybook-shadow w-full rounded-[32px] border-2 border-[#FFD978] bg-[#FFF4DB] p-8">
          <div className="mb-3 flex justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`h-10 w-10 ${
                  s <= stars ? 'fill-[#FFD978] text-[#D49B22]' : 'text-[#EADBC8]'
                }`}
              />
            ))}
          </div>
          <h2 className="font-display text-3xl font-bold text-[#3B2F2F]">
            {isChallenge ? 'Vocabulary Challenge Complete!' : 'Activity Complete!'}
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#6E5D57]">{unit.title}</p>

          {isChallenge && (
            <div className="mt-6 space-y-4 text-left">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl bg-white p-3 text-center">
                  <div className="font-display text-2xl font-bold text-[#3B2F2F]">{totalSteps}</div>
                  <div className="text-[11px] font-bold text-[#6E5D57]">Questions</div>
                </div>
                <div className="rounded-2xl bg-white p-3 text-center">
                  <div className="font-display text-2xl font-bold text-[#4A8254]">{correctTotal}</div>
                  <div className="text-[11px] font-bold text-[#6E5D57]">Correct</div>
                </div>
                <div className="rounded-2xl bg-white p-3 text-center">
                  <div className="font-display text-2xl font-bold text-[#E98779]">{wrongTotal}</div>
                  <div className="text-[11px] font-bold text-[#6E5D57]">Incorrect</div>
                </div>
                <div className="rounded-2xl bg-white p-3 text-center">
                  <div className="font-display text-2xl font-bold text-[#4F988F]">{pct}%</div>
                  <div className="text-[11px] font-bold text-[#6E5D57]">Score</div>
                </div>
              </div>

              {masteredNames.length > 0 && (
                <div className="rounded-2xl bg-[#EEF8F4] p-3">
                  <p className="text-xs font-extrabold text-[#265147] uppercase">Words Mastered</p>
                  <p className="mt-1 text-sm font-semibold text-[#3B2F2F]">{masteredNames.join(', ')}</p>
                </div>
              )}

              {reviseNames.length > 0 && (
                <div className="rounded-2xl bg-[#FDF1EF] p-3">
                  <p className="text-xs font-extrabold text-[#8A3B31] uppercase">Revise Soon</p>
                  <p className="mt-1 text-sm font-semibold text-[#3B2F2F]">{reviseNames.join(', ')}</p>
                </div>
              )}
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3">
            {nextMeta && (
              <button
                type="button"
                onClick={() => onComplete(nextMeta.id)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] px-7 py-3.5 font-display text-lg font-semibold text-white shadow-md hover:bg-[#E98779]"
              >
                <span>Next: {nextMeta.title}</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onComplete(undefined)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#EADBC8] bg-[#FFF9EF] px-6 py-3 font-display text-base font-semibold text-[#3B2F2F]"
            >
              <Check className="h-5 w-5 text-[#76BDB5]" />
              <span>Back to {unit.title}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentMeta = LEVEL2_ACTIVITIES.find((a) => a.id === activityId);
  const currentExplore = exploreItems[idx];
  const currentQ = questions[idx];

  const handlePrevStep = useCallback(() => {
    setSelectedId(null);
    setWrongId(null);
    setSelectedWordId(null);
    setMatchedIds([]);
    setIdx((prev) => Math.max(0, prev - 1));
  }, []);

  if (activityId === 'explore-discover' && currentExplore) {
    const playWord = () => speakWordOrItem(currentExplore);
    const repeatWord = () => {
      audioManager.stop();
      speakWordOrItem(currentExplore);
    };
    const playFull = () =>
      audioManager.playClue(`${currentExplore.name}. ${currentExplore.meaning} ${currentExplore.example}`);

    return (
      <div
        className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-cover bg-center bg-no-repeat px-3 py-4 sm:px-6 sm:py-6"
        style={{ backgroundImage: "url('/assets/vocabulary/bg-meadow.webp')" }}
      >
        <ConfettiBurst active={celebrate} />

        {/* Top bar + centered circular progress dots & counter */}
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
            aria-label={`Progress ${idx + 1} of ${totalSteps}`}
          >
            <div className="flex items-center gap-1.5 sm:gap-2">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 rounded-full transition-all duration-300 sm:h-3 ${
                    i < idx
                      ? 'w-2.5 bg-[#3CC456] sm:w-3'
                      : i === idx
                      ? 'w-7 bg-[#FF9800] ring-2 ring-[#FFC629]/60 sm:w-8'
                      : 'w-2.5 bg-[#CBD5E1] sm:w-3'
                  }`}
                />
              ))}
            </div>
            <span className="ml-1 font-display text-xs font-extrabold text-[#092B67] sm:text-sm">
              {idx + 1} / {totalSteps}
            </span>
          </div>

          <AudioControlsBar onReplay={playFull} showReplay={false} />
        </div>

        {/* Centered Card with Side Prev / Next Circular Buttons */}
        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center py-4 sm:py-6">
          <div className="flex w-full items-center justify-center gap-2 sm:gap-6">
            <button
              type="button"
              onClick={handlePrevStep}
              disabled={idx === 0}
              aria-label="Previous word"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white text-[#092B67] shadow-lg transition-all hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-14 sm:w-14"
            >
              <ArrowLeft className="h-5 w-5 sm:h-7 sm:w-7" />
            </button>

            <div className="flex w-full max-w-[320px] flex-col items-center rounded-[34px] border-[5px] border-[#FFC629] bg-[#FFFDF5] p-5 text-center shadow-[0_20px_45px_-12px_rgba(9,43,103,0.32)] ring-4 ring-[#F59E0B]/25 sm:max-w-[460px] sm:rounded-[40px] sm:p-7">
              <button
                type="button"
                onClick={playWord}
                aria-label={`Hear ${currentExplore.name}`}
                className="flex aspect-square w-full max-w-[200px] cursor-pointer items-center justify-center rounded-3xl transition-transform hover:scale-[1.03] sm:max-w-[240px]"
              >
                <ItemVisual image={currentExplore.image} alt={currentExplore.name} />
              </button>

              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#092B67] sm:text-4xl">
                {currentExplore.name}
              </h2>

              <p className="mt-1.5 rounded-2xl bg-[#EEF8F4] px-3.5 py-1.5 text-xs font-bold text-[#265147] sm:text-sm">
                {currentExplore.meaning}
              </p>
              <p className="mt-1 text-xs font-semibold italic text-[#4A6082] sm:text-sm">
                “{currentExplore.example}”
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleNextStep()}
              aria-label={idx + 1 >= totalSteps ? 'Finish words' : 'Next word'}
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-white text-[#092B67] shadow-lg transition-all hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
            >
              <ArrowRight className="h-5 w-5 sm:h-7 sm:w-7" />
            </button>
          </div>

          {/* Audio Controls: Listen • Play (Prominent Orange/Yellow) • Repeat */}
          <div className="mt-6 flex items-center justify-center gap-3 sm:mt-8 sm:gap-5">
            <button
              type="button"
              onClick={playWord}
              aria-label="Listen to pronunciation"
              className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-white bg-white/95 px-4 py-2.5 text-[#092B67] shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95 sm:flex-row sm:gap-2 sm:rounded-full sm:px-6 sm:py-3"
            >
              <Volume2 className="h-5 w-5 text-[#1261C9] sm:h-6 sm:w-6" />
              <span className="font-display text-xs font-bold sm:text-base">Listen</span>
            </button>

            <button
              type="button"
              onClick={playFull}
              aria-label="Play word meaning and example"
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
    <div className="mx-auto max-w-4xl px-4 py-5 pb-16 sm:px-6">
      <ConfettiBurst active={celebrate} />

      {/* Top Bar */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            audioManager.stop();
            onExit();
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-4 py-2 text-sm font-bold text-[#3B2F2F]"
        >
          <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
          <span className="hidden sm:inline">{unit.title}</span>
        </button>

        <div className="text-center">
          <div className="font-display text-base font-bold text-[#3B2F2F] sm:text-lg">
            {currentMeta?.title}
          </div>
          <div className="mt-1 flex justify-center gap-1.5">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <span
                key={i}
                className={`h-2.5 rounded-full transition-all ${
                  i < idx ? 'w-2.5 bg-[#76BDB5]' : i === idx ? 'w-7 bg-[#F28B55]' : 'w-2.5 bg-[#EADBC8]'
                }`}
              />
            ))}
          </div>
        </div>

        <AudioControlsBar
          onReplay={replayPrompt}
          showReplay={activityId !== 'match-words-pictures'}
        />
      </div>

      {/* ACTIVITY 01: EXPLORE AND DISCOVER */}
      {activityId === 'explore-discover' && currentExplore && (
        <div className="storybook-shadow mx-auto grid max-w-3xl items-center gap-6 rounded-[32px] border-2 border-[#FFD978] bg-white p-6 md:grid-cols-2 sm:p-8">
          <button
            type="button"
            onClick={() => speakWordOrItem(currentExplore)}
            className="flex aspect-square w-full cursor-pointer items-center justify-center rounded-[28px] border-2 border-[#EADBC8] bg-[#FFF9EF] p-5 transition-transform hover:scale-[1.02]"
          >
            <ItemVisual image={currentExplore.image} alt={currentExplore.name} />
          </button>

          <div className="flex flex-col gap-4 text-left">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-3xl font-bold text-[#3B2F2F] sm:text-4xl">
                {currentExplore.name}
              </h2>
              <button
                type="button"
                onClick={() => speakWordOrItem(currentExplore)}
                aria-label="Hear pronunciation"
                className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#FFD978] bg-[#FFF4DB] text-[#F28B55]"
              >
                <Volume2 className="h-6 w-6" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#B9DED1] bg-[#EEF8F4] p-4">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[11px] font-extrabold tracking-wider text-[#265147] uppercase">
                  Meaning
                </span>
                <button
                  type="button"
                  onClick={() => audioManager.playClue(currentExplore.meaning)}
                  className="cursor-pointer text-[#4F988F] hover:text-[#265147]"
                  aria-label="Hear meaning"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <p className="text-base font-semibold text-[#3B2F2F]">{currentExplore.meaning}</p>
            </div>

            <div className="rounded-2xl border border-[#B9DDF0] bg-[#EEF7FC] p-4">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[11px] font-extrabold tracking-wider text-[#2C4E63] uppercase">
                  Example
                </span>
                <button
                  type="button"
                  onClick={() => audioManager.playClue(currentExplore.example)}
                  className="cursor-pointer text-[#437596] hover:text-[#2C4E63]"
                  aria-label="Hear example sentence"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              <p className="text-base font-semibold italic text-[#3B2F2F]">
                “{currentExplore.example}”
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleNextStep()}
              className="mt-2 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] px-8 py-3.5 font-display text-lg font-bold text-white shadow-sm hover:bg-[#E98779]"
            >
              <span>{idx + 1 >= totalSteps ? 'Finish' : 'Next Word'}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}

      {/* ACTIVITY 03: MATCH WORDS & PICTURES */}
      {activityId === 'match-words-pictures' && matchRounds[idx] && (
        <div className="storybook-shadow mx-auto max-w-3xl rounded-[32px] border-[3px] border-white bg-gradient-to-b from-[#EAF5FF] to-[#D6ECFF] p-6 sm:p-8">
          <p className="mb-5 text-center text-sm font-bold text-[#092B67]">
            Tap a word (or drag it) to match it with the right picture!
          </p>

          <div className="mb-6 flex flex-wrap justify-center gap-3">
            {shuffledMatchWords.map((w) => {
              const done = matchedIds.includes(w.id);
              const sel = selectedWordId === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  draggable={!done}
                  disabled={done}
                  onDragStart={() => setSelectedWordId(w.id)}
                  onClick={() => setSelectedWordId(w.id)}
                  className={`cursor-pointer rounded-full border-2 px-5 py-2.5 font-display text-lg font-bold transition-all ${
                    done
                      ? 'border-[#1D9E57] bg-[#E5F7EC] text-[#147A42] opacity-80'
                      : sel
                      ? 'border-white bg-[#1261C9] text-white scale-105 shadow-md'
                      : 'border-[#FFC629] bg-[#FFF8D9] text-[#092B67] shadow-xs hover:border-[#168FE5]'
                  }`}
                >
                  {w.name}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {matchRounds[idx].items.map((item) => {
              const done = matchedIds.includes(item.id);
              const isWrong = wrongId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (selectedWordId) handleMatchAttempt(selectedWordId, item);
                  }}
                  onClick={() => {
                    if (selectedWordId) handleMatchAttempt(selectedWordId, item);
                  }}
                  className={`flex flex-col items-center gap-2 rounded-[24px] border-3 bg-[#FFF9EF] p-3 transition-all ${
                    done
                      ? 'border-[#76BDB5] bg-[#EEF8F4]'
                      : isWrong
                      ? 'animate-[wobble_0.4s_ease] border-[#E98779] bg-[#FDF1EF]'
                      : 'cursor-pointer border-[#EADBC8] hover:border-[#FFD978]'
                  }`}
                >
                  <div className="h-28 w-full p-1">
                    <ItemVisual image={item.image} alt={done ? item.name : 'Match picture'} />
                  </div>
                  <span className="min-h-[20px] font-display text-sm font-bold text-[#265147]">
                    {done ? item.name : 'Tap match'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVITIES 02, 04, 05, 06, 07, 08 */}
      {currentQ && activityId !== 'explore-discover' && activityId !== 'match-words-pictures' && (
        <div className="storybook-shadow mx-auto max-w-3xl rounded-[30px] border-2 border-[#EADBC8] bg-white p-6 sm:p-8">
          <div className="mb-5 flex flex-col items-center gap-3 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4DB] px-3.5 py-1 text-xs font-extrabold text-[#5D4622] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#F28B55]" />
              <span>
                Question {idx + 1} of {totalSteps}
              </span>
            </span>

            {currentQ.showImageInPrompt && (
              <div className="mx-auto h-40 w-40 rounded-2xl border-2 border-[#EADBC8] bg-[#FFF9EF] p-3">
                <ItemVisual image={currentQ.target.image} alt="Sentence hint" />
              </div>
            )}

            <h2 className="font-display text-2xl font-bold text-[#3B2F2F] sm:text-3xl">
              {currentQ.sentenceWithBlank ? currentQ.sentenceWithBlank : currentQ.prompt}
            </h2>

            {currentQ.sentenceWithBlank && (
              <p className="text-sm font-semibold text-[#6E5D57]">{currentQ.prompt}</p>
            )}
          </div>

          <div
            className={`grid gap-4 ${
              currentQ.kind === 'meanings' || currentQ.kind === 'sentence'
                ? 'grid-cols-1'
                : 'grid-cols-2 sm:grid-cols-2'
            }`}
          >
            {currentQ.options.map((opt) => {
              const isSelected = selectedId === opt.id;
              const isWrong = wrongId === opt.id;
              const hasImage = opt.image !== null || (currentQ.kind !== 'meanings' && currentQ.kind !== 'sentence');

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(currentQ, opt.id)}
                  className={`flex cursor-pointer items-center gap-4 rounded-[24px] border-3 p-4 text-left transition-all hover:-translate-y-0.5 ${
                    isSelected
                      ? 'border-[#76BDB5] bg-[#EEF8F4]'
                      : isWrong
                      ? 'animate-[wobble_0.4s_ease] border-[#E98779] bg-[#FDF1EF]'
                      : 'border-[#EADBC8] bg-[#FFF9EF] hover:border-[#FFD978]'
                  } ${hasImage ? 'flex-col text-center' : 'justify-between'}`}
                >
                  {hasImage && (
                    <div className="flex h-36 w-full items-center justify-center rounded-2xl bg-white p-3">
                      <ItemVisual image={opt.image} alt={opt.label} />
                    </div>
                  )}
                  <span className="font-display text-base font-bold text-[#3B2F2F] sm:text-lg">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
