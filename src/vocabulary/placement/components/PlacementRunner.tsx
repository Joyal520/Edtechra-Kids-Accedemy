import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { level2AudioManager } from '../../level2/level2AudioManager';
import { AudioControlsBar } from '../../level1/components/AudioControlsBar';
import {
  createAttemptId,
  getPreviousAttemptSignature,
  loadPlacementStore,
  savePlacementAttempt,
  type PlacementAnswerRecord,
  type PlacementAttemptRecord,
} from '../placementStore';
import {
  computeQuestionTypeBreakdown,
  determinePlacementOutcome,
  generateLevel1PlacementQuestions,
  generateLevel2PlacementQuestions,
  getLevel1Interpretation,
  getLevel2Interpretation,
  LEVEL1_PASS_THRESHOLD,
  type PlacementQuestion,
} from '../questionEngine';

interface PlacementRunnerProps {
  studentId: string;
  onExit: () => void;
  onStartRecommendedLevel: (level: 1 | 2) => void;
}

type RunnerPhase = 'ready' | 'stage1' | 'stage1-passed' | 'stage2' | 'result';

const TYPE_INSTRUCTIONS: Record<PlacementQuestion['type'], string> = {
  listen: 'Listen carefully. Choose the correct picture.',
  word: 'Look at the picture. Choose the correct word.',
  spelling: 'Look at the picture. Choose the missing letter.',
};

const meadowStyle = { backgroundImage: "url('/assets/vocabulary/bg-meadow.webp')" };

export function PlacementRunner({
  studentId,
  onExit,
  onStartRecommendedLevel,
}: PlacementRunnerProps) {
  const [phase, setPhase] = useState<RunnerPhase>('ready');
  const [stage1Questions, setStage1Questions] = useState<PlacementQuestion[]>([]);
  const [stage2Questions, setStage2Questions] = useState<PlacementQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<PlacementAnswerRecord[]>([]);
  const [locked, setLocked] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [completedAttempt, setCompletedAttempt] = useState<PlacementAttemptRecord | null>(null);
  const [audioUnavailable, setAudioUnavailable] = useState<string | null>(null);
  const [attemptCount] = useState(() => loadPlacementStore(studentId).attempts.length);
  const prevSigRef = useRef<string | null>(getPreviousAttemptSignature(studentId));

  useEffect(() => {
    const unsub = level2AudioManager.subscribeUnavailable(setAudioUnavailable);
    return () => {
      unsub();
      level2AudioManager.stop();
    };
  }, []);

  const currentQuestion: PlacementQuestion | null =
    phase === 'stage1'
      ? stage1Questions[qIndex] ?? null
      : phase === 'stage2'
      ? stage2Questions[qIndex] ?? null
      : null;

  const activeTotal =
    phase === 'stage1' ? stage1Questions.length : stage2Questions.length;

  const playCurrentAudio = useCallback(() => {
    if (!currentQuestion || currentQuestion.type !== 'listen') return;
    level2AudioManager.playWord(currentQuestion.target.audio, currentQuestion.target.name);
  }, [currentQuestion]);

  // Preload & auto-play audio for listening questions without restarting on unrelated renders
  const playAudioRef = useRef(playCurrentAudio);
  playAudioRef.current = playCurrentAudio;

  useEffect(() => {
    if (!currentQuestion) return;
    if (currentQuestion.type === 'listen') {
      level2AudioManager.preload([currentQuestion.target.audio]);
      const t = window.setTimeout(() => playAudioRef.current(), 240);
      return () => window.clearTimeout(t);
    }
    level2AudioManager.stop();
  }, [currentQuestion?.questionId, currentQuestion?.type]);

  const startFreshAssessment = () => {
    const q1 = generateLevel1PlacementQuestions(prevSigRef.current, attemptCount);
    setStage1Questions(q1);
    setStage2Questions([]);
    setAnswers([]);
    setQIndex(0);
    setLocked(false);
    setSelectedChoice(null);
    setCompletedAttempt(null);
    setPhase('stage1');
  };

  const finalizeAndSave = (
    allAnswers: PlacementAnswerRecord[],
    l1Total: number,
    l2Total: number | null,
    allQuestionIds: string[]
  ) => {
    const l1Answers = allAnswers.filter((a) => a.level === 1);
    const l2Answers = allAnswers.filter((a) => a.level === 2);
    const l1Score = l1Answers.filter((a) => a.isCorrect).length;
    const l2Score = l2Total !== null ? l2Answers.filter((a) => a.isCorrect).length : null;
    const totalScore = l1Score + (l2Score ?? 0);
    const maxScore = l1Total + (l2Total ?? 0);
    const correctCount = totalScore;
    const incorrectCount = Math.max(0, maxScore - correctCount);
    const breakdown = computeQuestionTypeBreakdown(allAnswers);
    const { recommendedLevel, resultTier } = determinePlacementOutcome(l1Score, l2Score);

    const record: PlacementAttemptRecord = {
      attemptId: createAttemptId(),
      studentId,
      assessmentDate: new Date().toISOString(),
      levelAssessed: l2Total !== null ? 'both' : 1,
      level1Score: l1Score,
      level1Total: l1Total,
      level2Score: l2Score,
      level2Total: l2Total,
      totalScore,
      maxScore,
      correctCount,
      incorrectCount,
      byQuestionType: breakdown,
      recommendedLevel,
      resultTier,
      completionStatus: 'completed',
      answers: allAnswers,
      questionIdsSignature: allQuestionIds.join('|'),
    };

    savePlacementAttempt(studentId, record);
    prevSigRef.current = record.questionIdsSignature;
    setCompletedAttempt(record);
    setPhase('result');
    level2AudioManager.stop();
  };

  const handleProceedToStage2 = () => {
    const q2 = generateLevel2PlacementQuestions(prevSigRef.current, attemptCount);
    setStage2Questions(q2);
    setQIndex(0);
    setLocked(false);
    setSelectedChoice(null);
    setPhase('stage2');
  };

  const handleSelectAnswer = (choiceValue: string) => {
    if (!currentQuestion || locked) return;
    setLocked(true);
    setSelectedChoice(choiceValue);

    const isCorrect = choiceValue === currentQuestion.correctAnswer;
    const newAnswer: PlacementAnswerRecord = {
      questionId: currentQuestion.questionId,
      vocabItemId: currentQuestion.target.id,
      unitId: currentQuestion.unitId,
      level: currentQuestion.level,
      questionType: currentQuestion.type,
      selectedAnswer: choiceValue,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect,
    };
    const nextAnswers = [...answers, newAnswer];
    setAnswers(nextAnswers);

    // Do NOT reveal the correct answer during the assessment — just brief visual selection feedback
    window.setTimeout(() => {
      if (phase === 'stage1') {
        if (qIndex + 1 < stage1Questions.length) {
          setQIndex((prev) => prev + 1);
          setSelectedChoice(null);
          setLocked(false);
        } else {
          const l1Score = nextAnswers
            .filter((a) => a.level === 1 && a.isCorrect)
            .length;
          if (l1Score >= LEVEL1_PASS_THRESHOLD) {
            level2AudioManager.stop();
            setLocked(false);
            setSelectedChoice(null);
            setPhase('stage1-passed');
          } else {
            finalizeAndSave(
              nextAnswers,
              stage1Questions.length,
              null,
              stage1Questions.map((q) => q.questionId)
            );
          }
        }
      } else if (phase === 'stage2') {
        if (qIndex + 1 < stage2Questions.length) {
          setQIndex((prev) => prev + 1);
          setSelectedChoice(null);
          setLocked(false);
        } else {
          finalizeAndSave(
            nextAnswers,
            stage1Questions.length,
            stage2Questions.length,
            [...stage1Questions, ...stage2Questions].map((q) => q.questionId)
          );
        }
      }
    }, 420);
  };

  // Pre-assessment welcome screen
  if (phase === 'ready') {
    return (
      <div
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-cover bg-center bg-no-repeat px-4 py-10 text-center"
        style={meadowStyle}
      >
        <div className="storybook-shadow relative z-10 w-full max-w-lg rounded-[36px] border-[5px] border-[#FFC629] bg-[#FFFDF5] p-6 sm:p-9">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#FFD978] bg-[#FFF4DB]">
            <Compass className="h-9 w-9 text-[#F28B55]" />
          </div>
          <h1 className="font-display text-3xl font-extrabold text-[#092B67]">
            Let&apos;s find your vocabulary level!
          </h1>
          <p className="mt-3 text-sm font-medium leading-relaxed text-[#4A6082] sm:text-base">
            Listen carefully, look at the pictures and choose your answers. Do your best!
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-[#CFE0F7] bg-white p-3 text-center">
            <div>
              <div className="font-display text-lg font-extrabold text-[#1261C9]">22</div>
              <div className="text-[11px] font-bold text-[#4A6082]">Stage 1 Units</div>
            </div>
            <div>
              <div className="font-display text-lg font-extrabold text-[#1D7A4C]">3</div>
              <div className="text-[11px] font-bold text-[#4A6082]">Question Types</div>
            </div>
            <div>
              <div className="font-display text-lg font-extrabold text-[#F28B55]">No</div>
              <div className="text-[11px] font-bold text-[#4A6082]">Timer Pressure</div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={startFreshAssessment}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
            >
              <Sparkles className="h-5 w-5" />
              <span>Start Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => {
                level2AudioManager.stop();
                onExit();
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border-2 border-[#CFE0F7] bg-white px-6 py-2.5 font-display text-sm font-bold text-[#4A6082] hover:text-[#092B67]"
            >
              Back to Vocabulary
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Stage 1 Passed → Transition to Stage 2
  if (phase === 'stage1-passed') {
    const l1Score = answers.filter((a) => a.level === 1 && a.isCorrect).length;
    return (
      <div
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-cover bg-center bg-no-repeat px-4 py-10 text-center"
        style={meadowStyle}
      >
        <div className="storybook-shadow relative z-10 w-full max-w-lg rounded-[36px] border-[5px] border-[#FFC629] bg-[#FFFDF5] p-6 sm:p-9">
          <img
            src="/assets/vocabulary/level2/ui/badge-well-done.png"
            alt="Well Done!"
            className="mx-auto mb-3 h-20 w-auto object-contain drop-shadow-md"
          />
          <h2 className="font-display text-3xl font-extrabold text-[#092B67]">
            Great Job on Stage 1!
          </h2>
          <p className="mt-2 text-sm font-bold text-[#1D7A4C]">
            You scored {l1Score} / {stage1Questions.length} — Strong Level 1 vocabulary!
          </p>
          <p className="mt-2 text-sm font-medium text-[#4A6082]">
            Let&apos;s try Stage 2 (Level 2) to find your exact best starting level.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleProceedToStage2}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
            >
              <span>Continue to Stage 2</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() =>
                finalizeAndSave(
                  answers,
                  stage1Questions.length,
                  null,
                  stage1Questions.map((q) => q.questionId)
                )
              }
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border-2 border-[#CFE0F7] bg-white px-6 py-2.5 font-display text-sm font-bold text-[#4A6082]"
            >
              Finish &amp; See My Result
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Final Placement Result Screen
  if (phase === 'result' && completedAttempt) {
    const r = completedAttempt;
    const isStrongL2 = r.resultTier === 'strong_level2';
    const isL2 = r.resultTier === 'level2';

    const heading = isStrongL2
      ? 'Excellent Vocabulary Skills!'
      : isL2
      ? "You're Ready for Level 2!"
      : 'Your Vocabulary Journey Starts Here!';

    const message = isStrongL2
      ? 'You have demonstrated strong vocabulary recognition and spelling skills across Levels 1 and 2.'
      : isL2
      ? 'Great work! You have demonstrated a strong understanding of Level 1 vocabulary. You are ready to explore Level 2.'
      : 'You are building your English vocabulary. Start with Level 1 and develop your vocabulary step by step.';

    const ctaLabel = isStrongL2
      ? 'Explore Level 2'
      : isL2
      ? 'Start Level 2'
      : 'Start Level 1';

    const starCount = isStrongL2 ? 3 : isL2 ? 2 : 1;

    return (
      <div
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-cover bg-center bg-no-repeat px-4 py-10 text-center"
        style={meadowStyle}
      >
        <div className="storybook-shadow relative z-10 w-full max-w-xl rounded-[36px] border-[5px] border-[#FFC629] bg-[#FFFDF5] p-6 sm:p-8">
          <div className="mb-3 flex justify-center gap-2">
            {[0, 1, 2].map((s) => (
              <img
                key={s}
                src={
                  s < starCount
                    ? '/assets/vocabulary/level2/ui/star-filled.png'
                    : '/assets/vocabulary/level2/ui/star-empty.png'
                }
                alt=""
                style={{ animationDelay: `${s * 140}ms` }}
                className="vocab-badge-pop h-12 w-12 object-contain drop-shadow-sm"
              />
            ))}
          </div>

          <h2 className="font-display text-2xl font-extrabold text-[#092B67] sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-2 text-sm font-medium leading-relaxed text-[#4A6082] sm:text-base">
            {message}
          </p>

          {/* Total Score & Recommended Level Summary */}
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl border border-[#CFE0F7] bg-white p-3">
              <div className="font-display text-2xl font-extrabold text-[#092B67]">
                {r.totalScore}/{r.maxScore}
              </div>
              <div className="text-[11px] font-bold text-[#4A6082]">Total Score</div>
            </div>
            <div className="rounded-2xl border border-[#2DC66E]/40 bg-[#EEF8F4] p-3">
              <div className="inline-flex items-center gap-1 font-display text-2xl font-extrabold text-[#1D7A4C]">
                <CheckCircle2 className="h-5 w-5" />
                {r.correctCount}
              </div>
              <div className="text-[11px] font-bold text-[#1D7A4C]">Correct</div>
            </div>
            <div className="rounded-2xl border border-[#F87171]/40 bg-[#FEF2F2] p-3">
              <div className="inline-flex items-center gap-1 font-display text-2xl font-extrabold text-[#B91C1C]">
                <XCircle className="h-5 w-5" />
                {r.incorrectCount}
              </div>
              <div className="text-[11px] font-bold text-[#B91C1C]">Incorrect</div>
            </div>
          </div>

          {/* Stage Interpretations */}
          <div className="mt-4 space-y-2 rounded-2xl border border-[#CFE0F7] bg-white p-4 text-left text-xs font-bold text-[#092B67] sm:text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[#4A6082]">
                <Award className="h-4 w-4 text-[#1261C9]" />
                Stage 1 (Level 1)
              </span>
              <span>
                {r.level1Score}/{r.level1Total} — {getLevel1Interpretation(r.level1Score)}
              </span>
            </div>
            {r.level2Score !== null && r.level2Total !== null && (
              <div className="flex items-center justify-between gap-2 border-t border-[#E2ECF9] pt-2">
                <span className="inline-flex items-center gap-1.5 text-[#4A6082]">
                  <Award className="h-4 w-4 text-[#F28B55]" />
                  Stage 2 (Level 2)
                </span>
                <span>
                  {r.level2Score}/{r.level2Total} — {getLevel2Interpretation(r.level2Score)}
                </span>
              </div>
            )}
          </div>

          {/* Performance by Question Type */}
          <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-[#E2ECF9] bg-[#F8FBFF] p-3 text-center">
            <div>
              <div className="font-display text-base font-extrabold text-[#092B67]">
                {r.byQuestionType.listen.correct}/{r.byQuestionType.listen.total}
              </div>
              <div className="text-[11px] font-bold text-[#4A6082]">Listening</div>
            </div>
            <div>
              <div className="font-display text-base font-extrabold text-[#092B67]">
                {r.byQuestionType.word.correct}/{r.byQuestionType.word.total}
              </div>
              <div className="text-[11px] font-bold text-[#4A6082]">Picture to Word</div>
            </div>
            <div>
              <div className="font-display text-base font-extrabold text-[#092B67]">
                {r.byQuestionType.spelling.correct}/{r.byQuestionType.spelling.total}
              </div>
              <div className="text-[11px] font-bold text-[#4A6082]">Spelling</div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onStartRecommendedLevel(r.recommendedLevel)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3.5 font-display text-lg font-extrabold text-[#092B67] shadow-md transition-transform hover:-translate-y-0.5"
            >
              <Sparkles className="h-5 w-5" />
              <span>{ctaLabel}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={startFreshAssessment}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#CFE0F7] bg-white px-5 py-2.5 font-display text-sm font-bold text-[#092B67]"
              >
                <RotateCcw className="h-4 w-4 text-[#1261C9]" />
                <span>Retake Quiz</span>
              </button>
              <button
                type="button"
                onClick={onExit}
                className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-full border-2 border-[#CFE0F7] bg-white px-5 py-2.5 font-display text-sm font-bold text-[#4A6082]"
              >
                Back to Vocabulary
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Active Assessment Question View
  if (!currentQuestion) return null;
  const progressPct = Math.round(((qIndex + 1) / Math.max(1, activeTotal)) * 100);

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-cover bg-center bg-no-repeat px-3 py-4 sm:px-6 sm:py-6"
      style={meadowStyle}
    >
      {/* Top Bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-2 sm:gap-4">
        <button
          type="button"
          onClick={() => {
            level2AudioManager.stop();
            onExit();
          }}
          aria-label="Exit placement quiz"
          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95"
        >
          <img
            src="/assets/vocabulary/level2/ui/btn-back.png"
            alt="Back"
            className="h-full w-full object-contain drop-shadow-md"
          />
        </button>

        <div className="flex flex-1 flex-col items-center gap-1.5 sm:max-w-md">
          <div className="flex items-center gap-2 rounded-full border-2 border-white/80 bg-white/95 px-4 py-1 text-xs font-extrabold text-[#092B67] shadow-sm sm:text-sm">
            <span className="text-[#1261C9]">
              Stage {phase === 'stage1' ? 1 : 2}
            </span>
            <span>•</span>
            <span>
              Question {qIndex + 1} of {activeTotal}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/80 shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#3CC456] to-[#FFB703] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <AudioControlsBar
          onReplay={playCurrentAudio}
          showReplay={currentQuestion.type === 'listen'}
          controller={level2AudioManager}
        />
      </div>

      {audioUnavailable && currentQuestion.type === 'listen' && (
        <div
          role="status"
          className="relative z-10 mx-auto mt-3 inline-flex items-center gap-2 rounded-full border-2 border-[#FFC629] bg-[#FFFDF5]/95 px-4 py-1.5 text-xs font-bold text-[#8A5200] shadow-sm"
        >
          <span>Audio temporarily unavailable for this word.</span>
        </div>
      )}

      {/* Main Question Body */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center gap-5 py-4 sm:py-6">
        <div className="rounded-full border-2 border-white/80 bg-white/95 px-5 py-2 text-center font-display text-sm font-extrabold text-[#092B67] shadow-sm sm:text-base">
          {TYPE_INSTRUCTIONS[currentQuestion.type]}
        </div>

        {/* TYPE 1: LISTEN AND RECOGNISE THE PICTURE (4 pictures, no written word) */}
        {currentQuestion.type === 'listen' && (
          <>
            <button
              type="button"
              onClick={playCurrentAudio}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border-[3px] border-white bg-gradient-to-b from-[#FFE066] via-[#FFB703] to-[#F57C00] px-7 py-3 font-display text-base font-extrabold text-[#092B67] shadow-lg transition-transform hover:scale-105 sm:text-lg"
            >
              <Volume2 className="h-6 w-6" />
              <span>Play Audio</span>
            </button>

            <div className="mx-auto grid w-full max-w-2xl grid-cols-2 gap-4 sm:gap-5">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={locked}
                    onClick={() => handleSelectAnswer(opt.id)}
                    className={`storybook-card-shadow flex aspect-square cursor-pointer items-center justify-center rounded-[28px] border-4 bg-[#FFFDF5] p-4 transition-all duration-150 sm:p-5 ${
                      isSelected
                        ? 'scale-[1.03] border-[#1261C9] bg-[#E6F1FF] ring-4 ring-[#168FE5]/30'
                        : 'border-white hover:-translate-y-1 hover:border-[#FFC629]'
                    } disabled:cursor-default`}
                  >
                    <img
                      src={opt.image}
                      alt="Option illustration"
                      className="h-full w-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* TYPE 2: LOOK AND CHOOSE THE WORD (1 picture + 4 written word buttons) */}
        {currentQuestion.type === 'word' && (
          <>
            <div className="flex h-48 w-48 items-center justify-center rounded-[34px] border-[5px] border-[#FFC629] bg-white p-5 shadow-[0_18px_40px_-10px_rgba(9,43,103,0.3)] sm:h-60 sm:w-60 sm:p-6">
              <img
                src={currentQuestion.target.image}
                alt="Target illustration"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={locked}
                    onClick={() => handleSelectAnswer(opt.id)}
                    className={`storybook-card-shadow cursor-pointer rounded-2xl border-4 px-5 py-4 font-display text-lg font-extrabold transition-all duration-150 sm:text-xl ${
                      isSelected
                        ? 'scale-[1.02] border-[#1261C9] bg-[#E6F1FF] text-[#092B67] ring-4 ring-[#168FE5]/30'
                        : 'border-white bg-[#FFFDF5] text-[#092B67] hover:-translate-y-0.5 hover:border-[#FFC629]'
                    } disabled:cursor-default`}
                  >
                    {opt.name}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* TYPE 3: SPELLING CHALLENGE (1 picture + incomplete word + 3 letter options) */}
        {currentQuestion.type === 'spelling' && currentQuestion.displayChars && currentQuestion.letterOptions && (
          <>
            <div className="flex h-44 w-44 items-center justify-center rounded-[32px] border-[5px] border-[#FFC629] bg-white p-5 shadow-[0_18px_40px_-10px_rgba(9,43,103,0.3)] sm:h-52 sm:w-52">
              <img
                src={currentQuestion.target.image}
                alt="Word illustration"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-white/90 bg-white/90 px-4 py-3 shadow-md backdrop-blur-xs">
              {currentQuestion.displayChars.map((ch, idx) => (
                <span
                  key={idx}
                  className={`inline-flex h-11 w-9 items-center justify-center rounded-xl font-display text-xl font-extrabold sm:h-12 sm:w-10 sm:text-2xl ${
                    ch.char === ' '
                      ? 'w-4'
                      : ch.isBlank
                      ? selectedChoice
                        ? 'border-2 border-[#1261C9] bg-[#E6F1FF] text-[#1261C9]'
                        : 'border-2 border-dashed border-[#FF9800] bg-[#FFF4DB] text-[#F57C00]'
                      : 'border border-[#CFE0F7] bg-white text-[#092B67]'
                  }`}
                >
                  {ch.isBlank ? selectedChoice ?? '_' : ch.char}
                </span>
              ))}
            </div>

            <div className="grid w-full max-w-md grid-cols-3 gap-3 sm:gap-5">
              {currentQuestion.letterOptions.map((letter) => {
                const isSelected = selectedChoice === letter;
                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={locked}
                    onClick={() => handleSelectAnswer(letter)}
                    className={`storybook-card-shadow cursor-pointer rounded-[24px] border-4 py-4 font-display text-2xl font-extrabold transition-all duration-150 sm:text-3xl ${
                      isSelected
                        ? 'scale-[1.03] border-[#1261C9] bg-[#E6F1FF] text-[#092B67] ring-4 ring-[#168FE5]/30'
                        : 'border-white bg-[#FFFDF5] text-[#092B67] hover:-translate-y-1 hover:border-[#FFC629]'
                    } disabled:cursor-default`}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
