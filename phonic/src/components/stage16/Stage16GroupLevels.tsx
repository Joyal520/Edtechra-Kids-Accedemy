import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import { getStage16Group } from './stage16Config';
import {
  buildGroupFindSilent,
  buildGroupListenTap,
} from './stage16ActivitiesData';
import { shuffleOptions } from '../stage2/stage2WordPracticeConfig';

export const Stage16MeetSilentGroup: React.FC<{
  groupId: number;
  levelNumber: number;
  onComplete: () => void;
  onBack: () => void;
}> = ({ groupId, levelNumber, onComplete, onBack }) => {
  const group = getStage16Group(groupId);
  const [idx, setIdx] = useState(0);
  const [doneScreen, setDoneScreen] = useState(false);

  const w = group.words[idx];

  useEffect(() => {
    audioEngine.speakWordAsset(w.audioUrl, w.word);
  }, [idx, groupId]);

  if (doneScreen) {
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="font-display text-3xl font-extrabold text-slate-900">
          {group.title} Complete!
        </h2>
        <p className="text-slate-600 font-bold">{group.ruleNote}</p>
        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
        >
          <span>Start {group.silentLetterLabel} Activities</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 16 · Level {levelNumber} · Word {idx + 1} / {group.words.length}
        </span>
      </div>

      {/* Image-free Meet My Words layout */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-10 text-center space-y-6">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs uppercase">
          Silent Letter: {w.silentLetter}
        </span>

        <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
          {w.word.split('').map((ch, cIdx) => {
            const isSilent = cIdx === w.silentIndex;
            return (
              <span
                key={cIdx}
                className={`min-w-[44px] sm:min-w-[56px] px-3 py-3 rounded-2xl border-2 font-display text-3xl sm:text-5xl font-extrabold ${
                  isSilent
                    ? 'border-amber-400 bg-amber-100 text-amber-950 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-900'
                }`}
              >
                {ch}
              </span>
            );
          })}
        </div>

        <p className="text-sm sm:text-base font-bold text-slate-600 max-w-md mx-auto">
          {w.narration}
        </p>

        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(w.audioUrl, w.word)}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 text-white font-extrabold hover:bg-sky-700 shadow-md"
        >
          <Volume2 className="w-5 h-5" />
          <span>Play {w.word}</span>
        </button>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((n) => Math.max(0, n - 1))}
            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm disabled:opacity-40"
          >
            Previous
          </button>
          {idx + 1 < group.words.length ? (
            <button
              type="button"
              onClick={() => setIdx((n) => n + 1)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-teal-600 text-white font-extrabold text-sm hover:bg-teal-700"
            >
              <span>Next Word</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setDoneScreen(true)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-emerald-600 text-white font-extrabold text-sm hover:bg-emerald-700"
            >
              <span>Finish Group</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const Stage16GroupActivities: React.FC<{
  groupId: number;
  levelNumber: number;
  onComplete: () => void;
  onBack: () => void;
}> = ({ groupId, levelNumber, onComplete, onBack }) => {
  const ltQuestions = useMemo(() => buildGroupListenTap(groupId), [groupId]);
  const fsQuestions = useMemo(() => buildGroupFindSilent(groupId), [groupId]);

  const [act, setAct] = useState<'listen' | 'silent'>('listen');
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);

  const ltQ = ltQuestions[idx];
  const fsQ = fsQuestions[idx];

  const randomizedLt = useMemo(() => shuffleOptions([...ltQ.options]), [ltQ.id]);
  const randomizedFs = useMemo(() => shuffleOptions([...fsQ.options]), [fsQ.id]);

  useEffect(() => {
    setSolved(false);
    setWrong(null);
    if (act === 'listen') {
      audioEngine.speakWordAsset(ltQ.audioUrl, ltQ.targetWord);
    } else {
      audioEngine.speakWordAsset(fsQ.audioUrl, fsQ.word);
    }
  }, [act, idx, groupId]);

  const handlePick = (choice: string) => {
    if (solved) return;
    const isCorrect =
      act === 'listen' ? choice === ltQ.targetWord : choice === fsQ.silentLetter;
    if (isCorrect) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      setTimeout(() => {
        if (idx + 1 < 5) {
          setIdx((n) => n + 1);
        } else if (act === 'listen') {
          setAct('silent');
          setIdx(0);
        } else {
          onComplete();
        }
      }, 850);
    } else {
      setWrong(choice);
      audioEngine.playSfx('tryAgain');
      setTimeout(() => setWrong(null), 500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-slate-900">
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setAct('listen');
              setIdx(0);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-extrabold ${
              act === 'listen' ? 'bg-sky-600 text-white' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            }`}
          >
            {act === 'silent' && <CheckCircle2 className="w-3 h-3 inline mr-1" />}
            1. Listen &amp; Tap
          </button>
          <button
            type="button"
            onClick={() => {
              setAct('silent');
              setIdx(0);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-extrabold ${
              act === 'silent' ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            2. Find Silent Letter
          </button>
        </div>

        <span className="text-xs font-extrabold text-slate-500">
          L{levelNumber} · {idx + 1}/5
        </span>
      </div>

      {act === 'listen' ? (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Listen and Tap the Word
          </h2>
          <button type="button" onClick={() => audioEngine.speakWordAsset(ltQ.audioUrl, ltQ.targetWord)} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 text-white font-extrabold shadow-md">
            <Volume2 className="w-5 h-5" />
            <span>Play Word</span>
          </button>
          <div className="grid grid-cols-2 gap-3">
            {randomizedLt.map((opt) => {
              const isCorrect = solved && opt === ltQ.targetWord;
              const isWrong = wrong === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePick(opt)}
                  className={`relative py-4 px-3 rounded-3xl border-4 font-display text-xl sm:text-2xl font-extrabold transition ${
                    isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105' : isWrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400'
                  }`}
                >
                  <AnswerConfetti active={isCorrect} />
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Which letter is silent in {fsQ.word}?
          </h2>
          <button type="button" onClick={() => audioEngine.speakWordAsset(fsQ.audioUrl, fsQ.word)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-sky-600 text-white font-extrabold">
            <Volume2 className="w-5 h-5" />
            <span>Play {fsQ.word}</span>
          </button>
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {randomizedFs.map((opt) => {
              const isCorrect = solved && opt === fsQ.silentLetter;
              const isWrong = wrong === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePick(opt)}
                  className={`relative py-4 px-4 rounded-3xl border-4 font-display text-2xl font-extrabold transition ${
                    isCorrect ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105' : isWrong ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake' : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400'
                  }`}
                >
                  <AnswerConfetti active={isCorrect} />
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
