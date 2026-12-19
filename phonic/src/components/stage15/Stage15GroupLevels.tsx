import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, Trophy, Volume2 } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import { AnswerConfetti } from '../ui/AnswerFeedback';
import {
  buildGroupRememberQuestions,
  buildGroupTrickyPartQuestions,
  getStage15GroupData,
} from './stage15ActivitiesData';
import { shuffleOptions } from '../stage2/stage2WordPracticeConfig';

export const Stage15MeetTrickyGroup: React.FC<{
  groupId: number;
  levelNumber: number;
  onWordSeen: (word: string) => void;
  onComplete: () => void;
  onBack: () => void;
}> = ({ groupId, levelNumber, onWordSeen, onComplete, onBack }) => {
  const group = getStage15GroupData(groupId);
  const [idx, setIdx] = useState(0);
  const [doneScreen, setDoneScreen] = useState(false);

  const w = group.words[idx];
  const url = `https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/phonics/audio/phonics/words/${w.word.toLowerCase()}.mp3`;

  useEffect(() => {
    onWordSeen(w.word);
    audioEngine.speakWordAsset(url, w.word);
  }, [idx, groupId]);

  if (doneScreen) {
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white border border-slate-200/80 shadow-sm p-8 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <Trophy className="w-10 h-10" />
        </div>
        <h2 className="font-display text-3xl font-extrabold text-slate-900">
          You have learned 5 new words!
        </h2>
        <p className="text-slate-600 font-bold">
          Group {groupId}: {group.words.map((x) => x.word).join(', ')}
        </p>
        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-extrabold hover:bg-emerald-700 shadow-md"
        >
          <span>Start Group {groupId} Activities</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          Stage 15 · Level {levelNumber} · Word {idx + 1} / {group.words.length}
        </span>
      </div>

      {/* Image-free Meet My Words layout */}
      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-10 text-center space-y-6">
        <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-extrabold text-xs uppercase">
          {w.classification.replace(/-/g, ' ')}
        </span>

        <div className="flex items-center justify-center gap-3 flex-wrap">
          {w.parts.map((part, pIdx) => {
            const isTricky = w.trickyPart === part;
            return (
              <span
                key={pIdx}
                className={`min-w-[68px] px-5 py-4 rounded-3xl border-4 font-display text-4xl sm:text-5xl font-extrabold ${
                  isTricky
                    ? 'border-amber-400 bg-amber-100 text-slate-900 shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-900'
                }`}
              >
                {part}
              </span>
            );
          })}
        </div>

        <p className="text-sm sm:text-base font-bold text-slate-600 max-w-md mx-auto">
          {w.note}
        </p>

        <button
          type="button"
          onClick={() => audioEngine.speakWordAsset(url, w.word)}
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
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-rose-600 text-white font-extrabold text-sm hover:bg-rose-700"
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

export const Stage15GroupActivities: React.FC<{
  groupId: number;
  levelNumber: number;
  onWordOutcome: (word: string, correct: boolean) => void;
  onComplete: () => void;
  onBack: () => void;
}> = ({ groupId, levelNumber, onWordOutcome, onComplete, onBack }) => {
  const rememberQuestions = useMemo(() => buildGroupRememberQuestions(groupId), [groupId]);
  const trickyQuestions = useMemo(() => buildGroupTrickyPartQuestions(groupId), [groupId]);

  const [act, setAct] = useState<'remember' | 'tricky'>('remember');
  const [idx, setIdx] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<string | null>(null);

  const remQ = rememberQuestions[idx];
  const tpQ = trickyQuestions[idx];

  const randomizedRemOpts = useMemo(
    () => shuffleOptions([...remQ.options]),
    [remQ.id]
  );

  useEffect(() => {
    setHidden(false);
    setSolved(false);
    setWrong(null);
    if (act === 'remember') {
      audioEngine.speakWordAsset(remQ.audioUrl, remQ.targetWord);
      const t = setTimeout(() => setHidden(true), 1400);
      return () => clearTimeout(t);
    } else {
      audioEngine.speakWordAsset(tpQ.audioUrl, tpQ.word);
    }
  }, [act, idx, groupId]);

  const handleAnswer = (choice: string) => {
    if (solved) return;
    const isCorrect =
      act === 'remember' ? choice === remQ.targetWord : choice === tpQ.correctPart;
    const word = act === 'remember' ? remQ.targetWord : tpQ.word;

    if (isCorrect) {
      setSolved(true);
      setWrong(null);
      audioEngine.playSfx('correct');
      onWordOutcome(word, true);
      setTimeout(() => {
        if (idx + 1 < 5) {
          setIdx((n) => n + 1);
        } else if (act === 'remember') {
          setAct('tricky');
          setIdx(0);
        } else {
          onComplete();
        }
      }, 850);
    } else {
      setWrong(choice);
      audioEngine.playSfx('tryAgain');
      onWordOutcome(word, false);
      setTimeout(() => setWrong(null), 500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl bg-white/90 border border-slate-200/80 shadow-sm px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Roadmap</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setAct('remember');
              setIdx(0);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-extrabold ${
              act === 'remember'
                ? 'bg-sky-600 text-white'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
            }`}
          >
            {act === 'tricky' && <CheckCircle2 className="w-3 h-3 inline mr-1" />}
            1. Look, Listen &amp; Remember
          </button>
          <button
            type="button"
            onClick={() => {
              setAct('tricky');
              setIdx(0);
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-extrabold ${
              act === 'tricky' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            2. Find the Tricky Part
          </button>
        </div>

        <span className="text-xs font-extrabold text-slate-500">
          L{levelNumber} · {idx + 1}/5
        </span>
      </div>

      {act === 'remember' ? (
        <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-6 sm:p-8 text-center space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Look, Listen and Remember!
          </h2>

          <div className="flex items-center justify-center gap-3">
            <div className="px-6 py-3 rounded-2xl bg-sky-50 border-2 border-sky-200 font-display text-3xl font-extrabold text-sky-900 min-w-[140px]">
              {hidden && !solved ? '• • •' : remQ.targetWord}
            </div>
            <button
              type="button"
              onClick={() => setHidden((h) => !h)}
              aria-label="Toggle peek"
              className="p-3 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200"
            >
              {hidden ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </div>

          <button
            type="button"
            onClick={() => audioEngine.speakWordAsset(remQ.audioUrl, remQ.targetWord)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 text-white font-extrabold hover:bg-sky-700 shadow-md"
          >
            <Volume2 className="w-5 h-5" />
            <span>Play Word</span>
          </button>

          <div className="grid grid-cols-2 gap-3">
            {randomizedRemOpts.map((opt) => {
              const isCorrect = solved && opt === remQ.targetWord;
              const isWrong = wrong === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswer(opt)}
                  className={`relative py-4 px-4 rounded-3xl border-4 font-display text-2xl font-extrabold transition ${
                    isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105'
                      : isWrong
                        ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-sky-400'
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
            Which part is tricky in {tpQ.word}?
          </h2>
          <div className="flex items-center justify-center gap-2">
            {tpQ.parts.map((p, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-2xl bg-slate-100 border border-slate-200 font-display text-3xl font-extrabold text-slate-900"
              >
                {p}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
            {tpQ.options.map((opt) => {
              const isCorrect = solved && opt === tpQ.correctPart;
              const isWrong = wrong === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleAnswer(opt)}
                  className={`relative py-4 px-3 rounded-3xl border-4 font-display text-xl font-extrabold transition ${
                    isCorrect
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-800 scale-105'
                      : isWrong
                        ? 'border-rose-500 bg-rose-50 text-rose-800 animate-shake'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-rose-400'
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
