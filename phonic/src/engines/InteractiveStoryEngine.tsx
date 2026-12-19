import React, { useRef, useState } from 'react';
import { Check, Mic, MicOff, Play, Sparkles, Turtle, Volume2, X } from 'lucide-react';
import { ActivityCard, PrimaryButton, SecondaryButton } from '../components/ui';
import { audioEngine } from '../audio/audioEngine';
import { splitWordToPhonemes } from '../audio/phonemeMap';
import { DragDropEngine } from './DragDropEngine';
import type { InteractiveStoryConfig } from './types';

interface InteractiveStoryEngineProps {
  config: InteractiveStoryConfig;
  trickyWordsMastered: string[];
  onToggleTrickyWord: (w: string) => void;
  onWordMastered?: (w: string) => void;
}

export const InteractiveStoryEngine: React.FC<InteractiveStoryEngineProps> = ({
  config,
  trickyWordsMastered,
  onToggleTrickyWord,
  onWordMastered,
}) => {
  const [slowRead, setSlowRead] = useState(false);
  const [activeParaIdx, setActiveParaIdx] = useState<number | null>(null);
  const [tappedWord, setTappedWord] = useState<string | null>(null);
  const [readsCompleted, setReadsCompleted] = useState(0);

  const [recording, setRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [recorderMsg, setRecorderMsg] = useState<string | null>(null);
  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);

  const [compAnswers, setCompAnswers] = useState<Record<string, number>>({});
  const [seqDone, setSeqDone] = useState(false);

  const trickySet = new Set(config.trickyWords.map((w) => w.toLowerCase()));

  const handleTapWord = (rawWord: string) => {
    const clean = rawWord.replace(/[^a-zA-Z']/g, '');
    if (!clean) return;
    setTappedWord(clean);
    audioEngine.speakWord(clean, slowRead);
    onWordMastered?.(clean);
  };

  const handleReadAlong = () => {
    let idx = 0;
    const paras = config.paragraphs;
    if (!paras.length) return;
    const stepNext = () => {
      if (idx >= paras.length) {
        setActiveParaIdx(null);
        setReadsCompleted((r) => Math.min(3, r + 1));
        return;
      }
      setActiveParaIdx(idx);
      const text = paras[idx];
      idx += 1;
      audioEngine.speak(text, {
        rate: slowRead ? 0.72 : 0.9,
        interrupt: idx === 1,
        onEnd: () => setTimeout(stepNext, 220),
      });
    };
    stepNext();
  };

  const handleToggleVoiceRecord = async () => {
    if (recording && mediaRecRef.current) {
      mediaRecRef.current.stop();
      setRecording(false);
      return;
    }
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setRecorderMsg('Voice recording is unavailable in this browser; use Read Along to listen.');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecRef.current = rec;
      rec.start();
      setRecording(true);
      setRecorderMsg('Recording active — read aloud clearly, then tap Stop.');
    } catch {
      setRecorderMsg('Microphone access was declined; you can still use Read Along.');
    }
  };

  const renderClickableTokens = (text: string) => {
    return text.split(/(\s+)/).map((tok, i) => {
      if (/^\s+$/.test(tok)) return <span key={i}>{tok}</span>;
      const bare = tok.replace(/[^a-zA-Z']/g, '').toLowerCase();
      const isTricky = bare && trickySet.has(bare);
      const isActiveWord = bare && tappedWord?.toLowerCase() === bare;
      return (
        <button
          key={i}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleTapWord(tok);
          }}
          className={`inline rounded-md px-0.5 transition hover:bg-[#F0FDFA] ${
            isTricky
              ? 'underline decoration-[#B91C1C]/70 decoration-2 underline-offset-4 text-[#B91C1C] font-bold'
              : ''
          } ${isActiveWord ? 'bg-[#CCFBF1] text-[#14213D]' : ''}`}
        >
          {tok}
        </button>
      );
    });
  };

  const tappedPhonemes = tappedWord ? splitWordToPhonemes(tappedWord) : [];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#475569]">
          Tap any word in a sentence or story to break it into pure phoneme buttons.
        </span>
        <button
          type="button"
          onClick={() => setSlowRead((s) => !s)}
          className={`flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
            slowRead
              ? 'border-[#B45309] bg-[#FFFBEB] text-[#B45309]'
              : 'border-[#CBD5E1] bg-white text-[#475569]'
          }`}
        >
          <Turtle className="h-3.5 w-3.5" /> Slow Audio: {slowRead ? 'ON' : 'OFF'}
        </button>
      </div>

      {/* Fixed Bottom Accessible Tap-a-Word Sound-Out Bar */}
      {tappedWord && (
        <div className="fixed bottom-20 md:bottom-6 left-4 right-4 z-40 mx-auto max-w-xl rounded-2xl border-2 border-[#0F766E] bg-white p-4 shadow-xl animate-pop-in flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              Sound Out Word: &ldquo;{tappedWord}&rdquo;
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {tappedPhonemes.map((ph, i) => (
                <button
                  key={`${ph}-${i}`}
                  type="button"
                  onClick={() => audioEngine.speakPhoneme(ph, slowRead)}
                  className="btn-calm min-h-[38px] rounded-lg border border-[#CBD5E1] bg-[#FAF8F5] px-3 py-1 font-phonics text-lg font-bold text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA]"
                >
                  {ph}
                </button>
              ))}
              <span className="font-bold text-[#94A3B8] mx-1">→</span>
              <PrimaryButton
                size="sm"
                onClick={() => audioEngine.speakSequence(tappedPhonemes, tappedWord)}
              >
                <Sparkles className="h-3.5 w-3.5" /> Blend: {tappedWord}
              </PrimaryButton>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setTappedWord(null)}
            className="rounded-lg border border-[#E2DDD5] p-2 text-[#475569] hover:bg-[#FAF8F5]"
            aria-label="Close word sound-out"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Tricky Words Chips */}
      {config.trickyWords.length > 0 && (
        <ActivityCard className="space-y-2.5">
          <h3 className="font-display text-base font-bold text-[#14213D]">
            Tricky Sight Words (Tap to hear and tick when known)
          </h3>
          <div className="flex flex-wrap gap-2">
            {config.trickyWords.map((tw) => {
              const known = trickyWordsMastered.includes(tw);
              return (
                <div
                  key={tw}
                  className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 ${
                    known ? 'border-[#BBF7D0] bg-[#F0FDF4]' : 'border-[#E2DDD5] bg-[#FAF8F5]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => audioEngine.speakWord(tw, slowRead)}
                    className="font-phonics text-base font-bold text-[#14213D]"
                  >
                    {tw}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleTrickyWord(tw)}
                    aria-label={`Mark ${tw} as known`}
                    className={`rounded-full p-1 text-xs ${
                      known ? 'bg-[#15803D] text-white' : 'bg-white border border-[#CBD5E1] text-[#64748B]'
                    }`}
                  >
                    <Check className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </ActivityCard>
      )}

      {/* Decodable Sentences */}
      {config.sentences.length > 0 && (
        <ActivityCard className="space-y-3">
          <h3 className="font-display text-base font-bold text-[#14213D]">Decodable Sentences</h3>
          <div className="space-y-2">
            {config.sentences.map((sent, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3.5"
              >
                <p className="font-phonics text-lg sm:text-xl text-[#14213D] leading-relaxed">
                  {renderClickableTokens(sent)}
                </p>
                <button
                  type="button"
                  onClick={() => audioEngine.speakSentence(sent, slowRead)}
                  className="shrink-0 rounded-xl border border-[#CBD5E1] bg-white p-2.5 text-[#0F766E] hover:bg-[#F0FDFA]"
                  aria-label="Read sentence aloud"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </ActivityCard>
      )}

      {/* Book Page Story Surface */}
      <ActivityCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DDD5] pb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              Decodable Story
            </span>
            <h3 className="font-display text-xl font-bold text-[#14213D]">{config.title}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <PrimaryButton size="sm" onClick={handleReadAlong}>
              <Play className="h-3.5 w-3.5 fill-white" /> Read Along
            </PrimaryButton>
            {config.unitNumber && config.unitNumber <= 6 && (
              <SecondaryButton
                size="sm"
                onClick={() =>
                  audioEngine.speakStory(config.paragraphs, slowRead, undefined, config.unitNumber)
                }
              >
                <Volume2 className="h-3.5 w-3.5" /> Listen All
              </SecondaryButton>
            )}
            <SecondaryButton size="sm" onClick={handleToggleVoiceRecord}>
              {recording ? <MicOff className="h-3.5 w-3.5 text-[#B91C1C]" /> : <Mic className="h-3.5 w-3.5" />}
              <span>{recording ? 'Stop' : 'Record Voice'}</span>
            </SecondaryButton>
          </div>
        </div>

        {recorderMsg && <p className="text-xs font-semibold text-[#475569]">{recorderMsg}</p>}
        {recordedUrl && (
          <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3 flex items-center gap-3">
            <span className="text-xs font-bold text-[#0F766E]">Your Reading:</span>
            <audio controls src={recordedUrl} className="h-8 flex-1" />
          </div>
        )}

        <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5]/60 p-4 sm:p-5 space-y-2.5">
          {config.paragraphs.map((para, pIdx) => (
            <div
              key={pIdx}
              className={`rounded-xl p-2.5 transition ${
                activeParaIdx === pIdx ? 'bg-[#F0FDFA] ring-1 ring-[#0F766E]' : ''
              }`}
            >
              <p className="font-phonics text-lg sm:text-xl leading-loose text-[#14213D]">
                {renderClickableTokens(para)}
              </p>
            </div>
          ))}
        </div>

        {config.secondaryStory && (
          <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-base font-bold text-[#14213D]">
                Non-Fiction Companion: {config.secondaryStory.title}
              </h4>
              <SecondaryButton
                size="sm"
                onClick={() => audioEngine.speakStory(config.secondaryStory!.paragraphs, slowRead)}
              >
                <Volume2 className="h-3.5 w-3.5" /> Listen
              </SecondaryButton>
            </div>
            {config.secondaryStory.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="font-phonics text-base sm:text-lg leading-relaxed text-[#14213D]">
                {renderClickableTokens(para)}
              </p>
            ))}
          </div>
        )}

        {config.isFluencyMode && (
          <div className="flex items-center justify-between rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3">
            <span className="text-xs font-semibold text-[#475569]">
              Repeated Reading Goal (3 smooth reads)
            </span>
            <PrimaryButton size="sm" onClick={() => setReadsCompleted((c) => Math.min(3, c + 1))}>
              Reads: {readsCompleted} / 3
            </PrimaryButton>
          </div>
        )}
      </ActivityCard>

      {/* Story Sequencing or Sentence Order Check */}
      {(config.paragraphs.length >= 3 || config.sentences.length > 0) && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#14213D]">
              {config.paragraphs.length >= 3 ? 'Story Sequencing Check' : 'Sentence Order Builder'}
            </h3>
            {seqDone && (
              <span className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-3 py-1 text-xs font-bold text-[#15803D]">
                Completed
              </span>
            )}
          </div>
          <DragDropEngine
            config={
              config.paragraphs.length >= 3
                ? {
                    mode: 'story-sequence',
                    title: 'Order the Story Events',
                    instruction: 'Arrange the story events from beginning to end.',
                    orderedItems: config.paragraphs.slice(0, 3).map((p, i) => ({
                      id: `seq-${i}`,
                      text: p.length > 78 ? `${p.slice(0, 75)}...` : p,
                    })),
                  }
                : {
                    mode: 'sentence-order',
                    title: 'Build the Story Sentence',
                    instruction: 'Arrange the words in order to form the sentence.',
                    orderedItems: (config.sentences[0] ?? 'Pat sat.')
                      .split(/\s+/)
                      .filter(Boolean)
                      .map((w, i) => ({ id: `sw-${i}`, text: w })),
                  }
            }
            onComplete={() => setSeqDone(true)}
          />
        </div>
      )}

      {/* Comprehension Q&A */}
      {config.comprehensionQuestions && config.comprehensionQuestions.length > 0 && (
        <ActivityCard className="space-y-4">
          <h3 className="font-display text-base font-bold text-[#14213D]">Comprehension Check</h3>
          {config.comprehensionQuestions.map((q) => {
            const chosen = compAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-4 space-y-2"
              >
                <div className="font-display text-sm sm:text-base font-bold text-[#14213D]">
                  {q.question}
                </div>
                <div className="space-y-1.5">
                  {q.options.map((opt, oi) => (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => {
                        setCompAnswers((prev) => ({ ...prev, [q.id]: oi }));
                        audioEngine.playSfx(oi === q.correctIndex ? 'correct' : 'tryAgain');
                      }}
                      className={`w-full rounded-xl border p-2.5 text-left text-sm font-semibold transition ${
                        chosen === oi
                          ? oi === q.correctIndex
                            ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                            : 'border-[#B45309] bg-[#FFFBEB] text-[#B45309]'
                          : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#0F766E]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {chosen !== undefined && !isCorrect && (
                  <p className="text-xs font-semibold text-[#B45309]">Hint: {q.hint}</p>
                )}
              </div>
            );
          })}
        </ActivityCard>
      )}
    </div>
  );
};
