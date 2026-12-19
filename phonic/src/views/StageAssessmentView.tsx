import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Volume2 } from 'lucide-react';
import { InstructionPanel, LessonCard, PrimaryButton, SecondaryButton } from '../components/ui';
import { STAGE_ASSESSMENTS } from '../curriculum';
import type { StageId } from '../curriculum/types';
import { audioEngine } from '../audio/audioEngine';
import { AudioChoiceEngine } from '../engines/AudioChoiceEngine';
import type { AudioChoiceConfig } from '../engines/types';
import { MasteryStatus, useApp } from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';

interface StageAssessmentViewProps {
  stageId: StageId;
  onNavigate: (r: AppRoute) => void;
}

export const StageAssessmentView: React.FC<StageAssessmentViewProps> = ({ stageId, onNavigate }) => {
  const { saveStageAssessment } = useApp();
  const assessment = STAGE_ASSESSMENTS[stageId];

  const [phase, setPhase] = useState<'revision' | 'words' | 'sentences' | 'dictation' | 'report'>('revision');
  const [checkedWords, setCheckedWords] = useState<string[]>([]);
  const [checkedSentences, setCheckedSentences] = useState<string[]>([]);
  const [dictationAccuracy, setDictationAccuracy] = useState(100);
  const [skillStatuses, setSkillStatuses] = useState<Record<string, MasteryStatus>>({});

  const dictationConfig: AudioChoiceConfig = useMemo(() => {
    const words = assessment.wordReadingCheck;
    return {
      title: `Stage ${stageId} Dictation Check`,
      learningObjective: 'Identify spoken Stage assessment words accurately',
      items: assessment.dictationItems.map((item, idx) => {
        const target = item.promptWord;
        const distractors = words.filter((w) => w.toLowerCase() !== target.toLowerCase()).slice(0, 3);
        const opts = [target, ...distractors];
        const shift = idx % opts.length;
        const rotated = [...opts.slice(shift), ...opts.slice(0, shift)];
        return {
          id: `sa-${stageId}-${idx}`,
          mode: 'vocab-listen' as const,
          prompt: `Part C Dictation (${item.label}): Listen and select "${target}".`,
          speakTarget: target,
          targetKey: target,
          options: rotated.map((w) => ({ label: w })),
          correctIndex: rotated.indexOf(target),
          hint: item.hint,
        };
      }),
    };
  }, [assessment, stageId]);

  const toggleWord = (w: string) => {
    audioEngine.speakWord(w);
    setCheckedWords((prev) => (prev.includes(w) ? prev.filter((x) => x !== w) : [...prev, w]));
  };

  const toggleSentence = (s: string) => {
    audioEngine.speakSentence(s);
    setCheckedSentences((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const finishAssessment = (dictAcc: number) => {
    setDictationAccuracy(dictAcc);
    const wordScore = assessment.wordReadingCheck.length
      ? (checkedWords.length / assessment.wordReadingCheck.length) * 100
      : 100;
    const sentScore = assessment.sentenceReadingCheck.length
      ? (checkedSentences.length / assessment.sentenceReadingCheck.length) * 100
      : 100;
    const avg = Math.round((wordScore + sentScore + dictAcc) / 3);

    const computedSkills: Record<string, MasteryStatus> = {};
    assessment.skills.forEach((sk, idx) => {
      const subScore = idx === 0 ? wordScore : idx === 1 ? sentScore : dictAcc;
      computedSkills[sk.id] = subScore >= 75 ? 'secure' : subScore >= 45 ? 'developing' : 'review';
    });
    setSkillStatuses(computedSkills);

    const totalCorrect =
      checkedWords.length +
      checkedSentences.length +
      Math.round((dictAcc / 100) * assessment.dictationItems.length);
    const maxTotal =
      assessment.wordReadingCheck.length +
      assessment.sentenceReadingCheck.length +
      assessment.dictationItems.length;

    saveStageAssessment({
      stageId,
      completed: true,
      score: totalCorrect,
      maxScore: maxTotal,
      skillStatuses: computedSkills,
      completedAt: new Date().toISOString(),
    });

    if (avg >= 70) audioEngine.playSfx('fanfare');
    setPhase('report');
  };

  const statusBadge = (st: MasteryStatus) => {
    if (st === 'secure') {
      return (
        <span className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#15803D]">
          Secure
        </span>
      );
    }
    if (st === 'developing') {
      return (
        <span className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1 text-xs font-bold text-[#B45309]">
          Developing
        </span>
      );
    }
    return (
      <span className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-1 text-xs font-bold text-[#B91C1C]">
        Needs Revision
      </span>
    );
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-2">
        <div className="flex items-center justify-between">
          <SecondaryButton size="sm" onClick={() => onNavigate({ name: 'journey', stageId })}>
            <ArrowLeft className="h-3.5 w-3.5" /> Map
          </SecondaryButton>
          <span className="rounded-lg border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#0F766E]">
            Stage {stageId} Assessment
          </span>
        </div>
        <h1 className="font-display text-2xl font-bold text-[#14213D] pt-1">{assessment.title}</h1>
        <p className="text-sm text-[#475569]">{assessment.subtitle}</p>
      </div>

      {phase === 'revision' && (
        <div className="space-y-4">
          <InstructionPanel
            instruction={`Warm up before your Stage ${stageId} Check-up by reviewing these cumulative skills.`}
          />
          <LessonCard className="space-y-3">
            <h2 className="font-display text-lg font-bold text-[#14213D]">Cumulative Revision</h2>
            <ul className="space-y-2">
              {assessment.revisionActivities.map((act, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3 text-sm text-[#14213D]"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#0F766E] shrink-0" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </LessonCard>
          <div className="flex justify-end">
            <PrimaryButton size="lg" onClick={() => setPhase('words')}>
              Start Part A: Word Check <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </div>
      )}

      {phase === 'words' && (
        <div className="space-y-4">
          <InstructionPanel instruction="Part A: Read each word aloud. Tap a word to hear and check it off when read accurately." />
          <LessonCard className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-display text-base font-bold text-[#14213D]">Word Reading Check</span>
              <span className="text-xs font-bold text-[#0F766E]">
                Checked: {checkedWords.length} / {assessment.wordReadingCheck.length}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {assessment.wordReadingCheck.map((w) => {
                const ok = checkedWords.includes(w);
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => toggleWord(w)}
                    className={`btn-calm flex items-center justify-between rounded-xl border px-4 py-3 font-phonics text-lg font-bold transition ${
                      ok
                        ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                        : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#0F766E]'
                    }`}
                  >
                    <span>{w}</span>
                    {ok ? (
                      <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                    ) : (
                      <Volume2 className="h-4 w-4 text-[#0F766E]" />
                    )}
                  </button>
                );
              })}
            </div>
          </LessonCard>
          <div className="flex flex-wrap justify-between gap-2">
            <SecondaryButton onClick={() => setCheckedWords([...assessment.wordReadingCheck])}>
              Mark All Read Smoothly
            </SecondaryButton>
            <PrimaryButton onClick={() => setPhase('sentences')}>
              Next: Part B Sentences <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </div>
      )}

      {phase === 'sentences' && (
        <div className="space-y-4">
          <InstructionPanel instruction="Part B: Read each sentence aloud clearly, then tap to mark it secure." />
          <LessonCard className="space-y-2.5">
            {assessment.sentenceReadingCheck.map((s) => {
              const ok = checkedSentences.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => toggleSentence(s)}
                  className={`w-full flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition ${
                    ok
                      ? 'border-[#15803D] bg-[#F0FDF4]'
                      : 'border-[#CBD5E1] bg-[#FAF8F5] hover:border-[#0F766E]'
                  }`}
                >
                  <span className="font-phonics text-lg text-[#14213D]">{s}</span>
                  {ok ? (
                    <CheckCircle2 className="h-5 w-5 text-[#15803D] shrink-0" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-[#0F766E] shrink-0" />
                  )}
                </button>
              );
            })}
          </LessonCard>
          <div className="flex flex-wrap justify-between gap-2">
            <SecondaryButton onClick={() => setCheckedSentences([...assessment.sentenceReadingCheck])}>
              Mark All Read Smoothly
            </SecondaryButton>
            <PrimaryButton onClick={() => setPhase('dictation')}>
              Next: Part C Dictation <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </div>
      )}

      {phase === 'dictation' && (
        <AudioChoiceEngine
          config={dictationConfig}
          onComplete={(payload) => finishAssessment(payload.accuracy)}
        />
      )}

      {phase === 'report' && (
        <LessonCard className="space-y-5 animate-pop-in">
          <div>
            <span className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#15803D]">
              Stage {stageId} Sign-Off Complete
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#14213D]">
              Stage {stageId} Assessment Summary
            </h2>
            <p className="text-sm text-[#475569]">
              Words: {checkedWords.length}/{assessment.wordReadingCheck.length} • Sentences:{' '}
              {checkedSentences.length}/{assessment.sentenceReadingCheck.length} • Dictation:{' '}
              {dictationAccuracy}%
            </p>
          </div>

          <div className="space-y-2.5">
            {assessment.skills.map((sk) => {
              const st = skillStatuses[sk.id] ?? 'secure';
              return (
                <div
                  key={sk.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3.5"
                >
                  <span className="font-semibold text-sm text-[#14213D]">{sk.label}</span>
                  <div className="flex items-center gap-2">
                    {statusBadge(st)}
                    {st !== 'secure' && (
                      <button
                        type="button"
                        onClick={() => onNavigate({ name: 'unit', unitNumber: sk.recommendedUnit })}
                        className="text-xs font-semibold text-[#0F766E] underline"
                      >
                        Practise Unit {sk.recommendedUnit}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end">
            <PrimaryButton
              onClick={() => onNavigate({ name: 'journey', stageId: Math.min(6, stageId + 1) })}
            >
              {stageId < 6 ? `Explore Stage ${stageId + 1}` : 'Go to Final Check-up'}
            </PrimaryButton>
          </div>
        </LessonCard>
      )}
    </div>
  );
};
