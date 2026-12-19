import React, { useState } from 'react';
import { Award, CheckCircle2, Printer, RotateCcw, Volume2 } from 'lucide-react';
import { InstructionPanel, LessonCard, PrimaryButton, SecondaryButton } from '../components/ui';
import { FINAL_ASSESSMENT } from '../curriculum';
import { audioEngine } from '../audio/audioEngine';
import { useApp } from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';

interface FinalAssessmentViewProps {
  onNavigate: (r: AppRoute) => void;
}

export const FinalAssessmentView: React.FC<FinalAssessmentViewProps> = ({ onNavigate }) => {
  const { activeProfile, saveFinalAssessment } = useApp();
  const [section, setSection] = useState<1 | 2 | 3 | 4 | 5 | 'report'>(1);

  const [codeChecked, setCodeChecked] = useState<string[]>([]);
  const [realChecked, setRealChecked] = useState<string[]>([]);
  const [nonsenseChecked, setNonsenseChecked] = useState<string[]>([]);
  const [spellingAnswers, setSpellingAnswers] = useState<Record<string, string>>({});
  const [compAnswers, setCompAnswers] = useState<Record<string, number>>({});

  if (!activeProfile) return null;

  const toggleItem = (
    _list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    val: string,
    speakPhoneme = false
  ) => {
    if (speakPhoneme) audioEngine.speakPhoneme(val);
    else audioEngine.speakWord(val);
    setList((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  const handleCompleteFinal = () => {
    const spellingCorrect = FINAL_ASSESSMENT.spellingDictation.filter((item) => {
      const user = (spellingAnswers[item.id] ?? '').trim().toLowerCase().replace(/[^a-z0-9'\s]/g, '');
      const target = item.answer.trim().toLowerCase().replace(/[^a-z0-9'\s]/g, '');
      return user === target;
    }).length;

    const compCorrect = FINAL_ASSESSMENT.fluencyPassage.questions.filter(
      (q) => compAnswers[q.id] === q.correctIndex
    ).length;

    const codePts = codeChecked.length;
    const realPts = realChecked.length;
    const nonsensePts = nonsenseChecked.length;
    const spellingPts = Math.round((spellingCorrect / 6) * 10);
    const compPts = Math.round((compCorrect / 3) * 10);
    const total = codePts + realPts + nonsensePts + spellingPts + compPts;

    saveFinalAssessment({
      completed: true,
      totalScore: total,
      maxScore: 64,
      sectionScores: {
        code: codePts,
        realWords: realPts,
        nonsenseWords: nonsensePts,
        spelling: spellingPts,
        comprehension: compPts,
      },
      completedAt: new Date().toISOString(),
    });
    audioEngine.playSfx('fanfare');
    setSection('report');
  };

  const totalStars = Object.values(activeProfile.unitProgress).reduce((s, u) => s + u.stars, 0);
  const completedStagesCount = Object.values(activeProfile.stageAssessments).filter(
    (a) => a?.completed
  ).length;

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#14213D] bg-[#14213D] p-5 text-white no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-lg bg-[#0F766E] px-3 py-1 text-xs font-bold uppercase tracking-wider">
            Capstone • Stages 1–6
          </span>
          {section !== 'report' && (
            <span className="text-xs font-semibold text-slate-300">Section {section} of 5</span>
          )}
        </div>
        <h1 className="mt-2 font-display text-2xl font-bold">{FINAL_ASSESSMENT.title}</h1>
        <p className="text-sm text-slate-300 mt-0.5">{FINAL_ASSESSMENT.subtitle}</p>
      </div>

      {section === 1 && (
        <div className="space-y-4">
          <InstructionPanel instruction="Section 1 (Sound-Spelling Code): Say each pure sound aloud, then tap to verify and check off." />
          <LessonCard className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="font-display font-bold text-[#14213D]">20 Mixed Graphemes</span>
              <span className="text-xs font-bold text-[#0F766E]">{codeChecked.length} / 20</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
              {FINAL_ASSESSMENT.soundSpellingCode.map((item) => {
                const ok = codeChecked.includes(item.grapheme);
                return (
                  <button
                    key={item.grapheme}
                    type="button"
                    onClick={() => toggleItem(codeChecked, setCodeChecked, item.grapheme, true)}
                    className={`btn-calm rounded-xl border p-3 text-left transition ${
                      ok ? 'border-[#15803D] bg-[#F0FDF4]' : 'border-[#CBD5E1] bg-white hover:border-[#0F766E]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-phonics text-xl font-bold text-[#14213D]">{item.grapheme}</span>
                      {ok && <CheckCircle2 className="h-4 w-4 text-[#15803D]" />}
                    </div>
                    <div className="text-[11px] font-medium text-[#475569]">as in {item.example}</div>
                  </button>
                );
              })}
            </div>
          </LessonCard>
          <div className="flex flex-wrap justify-between gap-2">
            <SecondaryButton onClick={() => setCodeChecked(FINAL_ASSESSMENT.soundSpellingCode.map((c) => c.grapheme))}>
              Mark All 20 Secure
            </SecondaryButton>
            <PrimaryButton onClick={() => setSection(2)}>Next: Real Words →</PrimaryButton>
          </div>
        </div>
      )}

      {section === 2 && (
        <div className="space-y-4">
          <InstructionPanel instruction="Section 2 (Real-Word Decoding): Read all 15 words aloud clearly." />
          <LessonCard>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {FINAL_ASSESSMENT.realWords.map((w) => {
                const ok = realChecked.includes(w);
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => toggleItem(realChecked, setRealChecked, w)}
                    className={`btn-calm rounded-xl border px-3 py-3 font-phonics text-lg font-bold transition ${
                      ok ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]' : 'border-[#CBD5E1] bg-white text-[#14213D]'
                    }`}
                  >
                    {w} {ok ? '✓' : ''}
                  </button>
                );
              })}
            </div>
          </LessonCard>
          <div className="flex flex-wrap justify-between gap-2">
            <SecondaryButton onClick={() => setRealChecked([...FINAL_ASSESSMENT.realWords])}>
              Mark All 15 Read
            </SecondaryButton>
            <PrimaryButton onClick={() => setSection(3)}>Next: Nonsense Words →</PrimaryButton>
          </div>
        </div>
      )}

      {section === 3 && (
        <div className="space-y-4">
          <InstructionPanel instruction="Section 3 (Alien / Nonsense Words — Phonics Screening Style): Decode each pure phonics word cleanly." />
          <LessonCard>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {FINAL_ASSESSMENT.nonsenseWords.map((w) => {
                const ok = nonsenseChecked.includes(w);
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => toggleItem(nonsenseChecked, setNonsenseChecked, w)}
                    className={`btn-calm rounded-xl border px-4 py-4 font-phonics text-xl font-bold transition ${
                      ok
                        ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                        : 'border-[#CBD5E1] bg-[#FAF8F5] text-[#14213D] hover:border-[#0F766E]'
                    }`}
                  >
                    {w} {ok ? '✓' : ''}
                  </button>
                );
              })}
            </div>
          </LessonCard>
          <div className="flex flex-wrap justify-between gap-2">
            <SecondaryButton onClick={() => setNonsenseChecked([...FINAL_ASSESSMENT.nonsenseWords])}>
              Mark All 9 Decoded
            </SecondaryButton>
            <PrimaryButton onClick={() => setSection(4)}>Next: Spelling &amp; Dictation →</PrimaryButton>
          </div>
        </div>
      )}

      {section === 4 && (
        <div className="space-y-4">
          <InstructionPanel instruction="Section 4 (Spelling & Dictation): Listen to each word or sentence, then type it accurately." />
          <LessonCard className="space-y-3">
            {FINAL_ASSESSMENT.spellingDictation.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#475569]">{item.prompt}</span>
                  <button
                    type="button"
                    onClick={() => audioEngine.speak(item.answer, { rate: 0.85 })}
                    className="flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1 text-xs font-semibold text-[#0F766E]"
                  >
                    <Volume2 className="h-3.5 w-3.5" /> Hear
                  </button>
                </div>
                <input
                  type="text"
                  value={spellingAnswers[item.id] ?? ''}
                  onChange={(e) => setSpellingAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))}
                  placeholder={item.isSentence ? 'Type the sentence...' : 'Type the word...'}
                  className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 font-phonics text-lg font-semibold text-[#14213D] focus:border-[#0F766E] focus:outline-none"
                />
              </div>
            ))}
          </LessonCard>
          <div className="flex justify-end">
            <PrimaryButton onClick={() => setSection(5)}>
              Next: Fluency &amp; Comprehension →
            </PrimaryButton>
          </div>
        </div>
      )}

      {section === 5 && (
        <div className="space-y-4">
          <LessonCard className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2DDD5] pb-3">
              <h2 className="font-display text-xl font-bold text-[#14213D]">
                {FINAL_ASSESSMENT.fluencyPassage.title}
              </h2>
              <SecondaryButton
                size="sm"
                onClick={() => audioEngine.speakStory(FINAL_ASSESSMENT.fluencyPassage.paragraphs)}
              >
                <Volume2 className="h-4 w-4" /> Listen
              </SecondaryButton>
            </div>
            <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-4 space-y-3">
              {FINAL_ASSESSMENT.fluencyPassage.paragraphs.map((p, idx) => (
                <p key={idx} className="font-phonics text-lg leading-relaxed text-[#14213D]">
                  {p}
                </p>
              ))}
            </div>
          </LessonCard>

          <div className="space-y-3">
            {FINAL_ASSESSMENT.fluencyPassage.questions.map((q) => (
              <LessonCard key={q.id} className="space-y-2.5">
                <div className="font-display text-base font-bold text-[#14213D]">{q.question}</div>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => setCompAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                      className={`w-full rounded-xl border p-3 text-left text-sm font-semibold transition ${
                        compAnswers[q.id] === oi
                          ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                          : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#0F766E]/60'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </LessonCard>
            ))}
          </div>

          <div className="flex justify-end">
            <PrimaryButton size="lg" onClick={handleCompleteFinal}>
              Finish &amp; Claim Certificate
            </PrimaryButton>
          </div>
        </div>
      )}

      {section === 'report' && activeProfile.finalAssessment && (
        <div className="space-y-6 animate-pop-in">
          <LessonCard className="text-center space-y-3 no-print">
            <h2 className="font-display text-2xl font-bold text-[#14213D]">
              Final Proficiency Assessment Complete
            </h2>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-4 py-2 text-sm font-bold text-[#0F766E]">
                Score: {activeProfile.finalAssessment.totalScore} /{' '}
                {activeProfile.finalAssessment.maxScore}
              </div>
              <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-4 py-2 text-sm font-bold text-[#14213D]">
                {totalStars} Stars
              </div>
              <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-4 py-2 text-sm font-bold text-[#2B5B84]">
                {completedStagesCount} Stages Completed
              </div>
            </div>
          </LessonCard>

          <div className="rounded-2xl border-4 border-double border-[#14213D] bg-white p-8 sm:p-10 text-center shadow-sm space-y-4">
            <div className="flex justify-center">
              <Award className="h-12 w-12 text-[#0F766E]" />
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F766E]">
              EdTechra Phonics Adventures • Curriculum 2.0
            </div>
            <h2 className="font-display text-3xl font-bold text-[#14213D]">
              Certificate of Phonics Mastery
            </h2>
            <p className="text-sm text-[#475569]">This certifies that</p>
            <div className="font-display text-4xl font-bold text-[#14213D] py-1">
              {activeProfile.name}
            </div>
            <p className="mx-auto max-w-xl text-sm text-[#475569]">
              completed the 6-stage curriculum proficiency check-up with{' '}
              <strong className="text-[#14213D]">
                {activeProfile.finalAssessment.totalScore} /{' '}
                {activeProfile.finalAssessment.maxScore}
              </strong>{' '}
              and earned <strong>{activeProfile.earnedBadges.length}</strong> badges.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-around gap-4 border-t border-[#E2DDD5] text-xs font-semibold text-[#475569]">
              <div>Date: {activeProfile.finalAssessment.completedAt.slice(0, 10)}</div>
              <div>Phonics Proficiency Certified</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-3 no-print">
            <SecondaryButton onClick={() => setSection(1)}>
              <RotateCcw className="h-4 w-4" /> Retake Assessment
            </SecondaryButton>
            <div className="flex gap-2">
              <SecondaryButton onClick={() => window.print()}>
                <Printer className="h-4 w-4" /> Print Certificate
              </SecondaryButton>
              <PrimaryButton onClick={() => onNavigate({ name: 'home' })}>Home</PrimaryButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
