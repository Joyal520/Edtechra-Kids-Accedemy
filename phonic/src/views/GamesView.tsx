import React, { useMemo, useState } from 'react';
import { Check, Volume2 } from 'lucide-react';
import { FeedbackPanel, InstructionPanel, LessonCard } from '../components/ui';
import { STAGES, TRICKY_WORDS, getStageBundle, getUnitByNumber } from '../curriculum';
import type { StageId } from '../curriculum/types';
import { audioEngine } from '../audio/audioEngine';
import { getSpacedRepetitionQueue } from '../adaptive/adaptiveEngine';
import { GameWorldEngine } from '../engines/GameWorldEngine';
import { DragDropEngine } from '../engines/DragDropEngine';
import { WordConstructionEngine } from '../engines/WordConstructionEngine';
import { MatchingEngine } from '../engines/MatchingEngine';
import type { ActivityCompletionPayload } from '../engines/types';
import { useApp } from '../store/AppContext';

type GameKind =
  | 'rocket'
  | 'sorter'
  | 'slide'
  | 'balloon'
  | 'monster'
  | 'memory'
  | 'boss'
  | 'tricky';

export const GamesView: React.FC = () => {
  const { activeProfile, toggleTrickyWordMastered, recordAdaptiveOutcome } = useApp();
  const currentUnit = getUnitByNumber(activeProfile?.currentUnit ?? 1);
  const [selectedStage, setSelectedStage] = useState<StageId>(currentUnit.stageId);
  const [activeGame, setActiveGame] = useState<GameKind>('rocket');
  const [rewardBanner, setRewardBanner] = useState<string | null>(null);

  const stageBundle = getStageBundle(selectedStage);

  const stageWords = useMemo(() => {
    const all = stageBundle.units.flatMap((u) => u.blendWords);
    return all.length ? all : getStageBundle(2).units[0].blendWords;
  }, [stageBundle]);

  const stageSounds = useMemo(() => {
    const cards = stageBundle.units.flatMap((u) => u.meetCards);
    return cards.slice(0, 8).map((c) => ({ label: c.grapheme, isPhoneme: selectedStage <= 3 }));
  }, [stageBundle, selectedStage]);

  const spacedBossItems = useMemo(() => {
    const weak = getSpacedRepetitionQueue(activeProfile?.phonemeMastery ?? {}, Date.now(), 6);
    if (weak.length >= 3) {
      return weak.map((w) => ({ label: w.grapheme, isPhoneme: w.grapheme.length <= 3 }));
    }
    return stageWords.slice(0, 6).map((w) => ({ label: w.word, isPhoneme: false }));
  }, [activeProfile?.phonemeMastery, stageWords]);

  const sorterConfig = useMemo(() => {
    const uWithPatterns = stageBundle.units.find((u) => u.wordPatterns.length >= 2);
    if (uWithPatterns) {
      const bins = uWithPatterns.wordPatterns.slice(0, 2).map((grp, i) => ({
        id: `b-${i}`,
        label: grp.title,
      }));
      const sortItems = uWithPatterns.wordPatterns.slice(0, 2).flatMap((grp, bi) =>
        grp.words.slice(0, 3).map((w, wi) => {
          const clean = w.split('->').pop()!.split('=').pop()!.split('(')[0].trim();
          return { id: `si-${bi}-${wi}`, label: clean || w, binId: `b-${bi}`, speakText: clean || w };
        })
      );
      if (sortItems.length >= 4) {
        return {
          mode: 'sort-bins' as const,
          title: `Stage ${selectedStage} Pattern Sorter`,
          learningObjective: `Sort words by spelling pattern for Stage ${selectedStage}.`,
          instruction: 'Drag or tap each word into the matching group.',
          bins,
          sortItems,
        };
      }
    }
    const wList = stageWords.slice(0, 6);
    return {
      mode: 'sort-bins' as const,
      title: `Stage ${selectedStage} Sound Sorter`,
      learningObjective: 'Distinguish 3-phoneme words from 4+ phoneme words.',
      instruction: 'Place short words (3 sounds) and longer words (4+ sounds) into the right basket.',
      bins: [
        { id: 'short', label: '3 Sounds' },
        { id: 'long', label: '4+ Sounds' },
      ],
      sortItems: wList.map((w, i) => ({
        id: `ws-${i}`,
        label: w.word,
        binId: w.phonemes.length <= 3 ? 'short' : 'long',
        speakText: w.word,
      })),
    };
  }, [stageBundle, selectedStage, stageWords]);

  const handleEngineDone = (
    payload: ActivityCompletionPayload,
    skill: 'listening' | 'sounds' | 'blending' | 'reading' | 'spelling' = 'blending'
  ) => {
    recordAdaptiveOutcome({
      activityType: payload.activityType,
      skillKey: skill,
      accuracy: payload.accuracy,
      avgResponseMs: payload.avgResponseMs,
      events: payload.events,
    });
    setRewardBanner(
      `Practice complete — ${payload.accuracy}% accuracy (avg ${(payload.avgResponseMs / 1000).toFixed(1)}s per item).`
    );
    audioEngine.playSfx('fanfare');
  };

  const games: { id: GameKind; title: string; desc: string }[] = [
    { id: 'rocket', title: 'Word Recognition', desc: 'Target sound & word check' },
    { id: 'sorter', title: 'Sound Sorter', desc: 'Pattern sorting practice' },
    { id: 'slide', title: 'Sound Slide', desc: 'Blend phonemes smoothly' },
    { id: 'balloon', title: 'Audio Tile Match', desc: 'Listen & select matches' },
    { id: 'monster', title: 'Word Decoding', desc: 'Targeted word selection' },
    { id: 'memory', title: 'Memory Pairs', desc: 'Visual word recall' },
    { id: 'boss', title: 'Adaptive Review', desc: 'Spaced-repetition mix' },
    { id: 'tricky', title: 'Tricky Words Wall', desc: 'Stage sight words' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#14213D]">Focused Practice Hub</h1>
          <p className="text-sm text-[#475569]">
            Structured Stage {selectedStage} activities linked directly to adaptive mastery tracking.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STAGES.map((s) => (
            <button
              key={s.theme.id}
              type="button"
              onClick={() => {
                setSelectedStage(s.theme.id);
                setRewardBanner(null);
              }}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                selectedStage === s.theme.id
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E2DDD5] bg-white text-[#475569] hover:border-[#0F766E]'
              }`}
            >
              Stage {s.theme.id}
            </button>
          ))}
        </div>
      </div>

      {/* Activity Picker */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {games.map((g) => {
          const active = activeGame === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setActiveGame(g.id);
                setRewardBanner(null);
                audioEngine.playSfx('tap');
              }}
              className={`btn-calm rounded-xl border p-3.5 text-left transition ${
                active
                  ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]'
                  : 'border-[#E2DDD5] bg-white text-[#14213D] hover:border-[#0F766E]/60'
              }`}
            >
              <div className="font-display text-sm font-bold leading-tight">{g.title}</div>
              <div className="text-[11px] text-[#475569] mt-0.5">{g.desc}</div>
            </button>
          );
        })}
      </div>

      {rewardBanner && <FeedbackPanel tone="success" message={rewardBanner} />}

      {activeGame === 'rocket' && (
        <GameWorldEngine
          key={`rk-${selectedStage}`}
          config={{
            kind: 'word-rocket',
            title: `Stage ${selectedStage} Word & Sound Recognition`,
            learningObjective: `Listen and select Stage ${selectedStage} targets accurately.`,
            items:
              selectedStage <= 3 && stageSounds.length >= 4
                ? stageSounds
                : stageWords.slice(0, 6).map((w) => ({ label: w.word, isPhoneme: false })),
          }}
          onComplete={(p) => handleEngineDone(p, 'blending')}
        />
      )}

      {activeGame === 'sorter' && (
        <DragDropEngine
          key={`sort-${selectedStage}`}
          config={sorterConfig}
          onComplete={(p) => handleEngineDone(p, 'spelling')}
        />
      )}

      {activeGame === 'slide' && (
        <WordConstructionEngine
          key={`sl-${selectedStage}`}
          config={{
            mode: 'sound-slide',
            items: stageWords.slice(0, 8),
          }}
          onComplete={(p) => handleEngineDone(p, 'blending')}
        />
      )}

      {activeGame === 'balloon' && (
        <GameWorldEngine
          key={`bl-${selectedStage}`}
          config={{
            kind: 'pop-balloon',
            title: `Stage ${selectedStage} Audio Tile Check`,
            items:
              selectedStage <= 3 && stageSounds.length >= 4
                ? stageSounds
                : stageWords.slice(0, 6).map((w) => ({ label: w.word })),
          }}
          onComplete={(p) => handleEngineDone(p, 'listening')}
        />
      )}

      {activeGame === 'monster' && (
        <GameWorldEngine
          key={`mn-${selectedStage}`}
          config={{
            kind: 'feed-monster',
            title: `Stage ${selectedStage} Word Decoding Check`,
            items: stageWords.slice(0, 6).map((w) => ({ label: w.word })),
          }}
          onComplete={(p) => handleEngineDone(p, 'blending')}
        />
      )}

      {activeGame === 'memory' && (
        <MatchingEngine
          key={`mm-${selectedStage}`}
          config={{
            mode: 'memory-flip',
            title: 'Memory Pairs',
            pairs: stageBundle.units
              .flatMap((u) => u.matchItWords)
              .slice(0, 4)
              .map((w, i) => ({ id: `gm-${i}`, leftLabel: w, rightLabel: w })),
          }}
          onComplete={(p) => handleEngineDone(p, 'blending')}
        />
      )}

      {activeGame === 'boss' && (
        <GameWorldEngine
          key={`boss-${selectedStage}`}
          config={{
            kind: 'mixed-boss',
            title: 'Adaptive Spaced-Repetition Review',
            learningObjective: 'Reinforce phonemes and words scheduled by adaptive review.',
            items: spacedBossItems,
          }}
          onComplete={(p) => handleEngineDone(p, 'sounds')}
        />
      )}

      {activeGame === 'tricky' && (
        <div className="space-y-4">
          <InstructionPanel
            objective="Read common irregular sight words automatically"
            instruction="Tap any Tricky Word to hear its pronunciation, then tick when read accurately on sight."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(TRICKY_WORDS).map(([stageName, list]) => (
              <LessonCard key={stageName} className="space-y-3">
                <h3 className="font-display text-base font-bold text-[#14213D]">{stageName}</h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((w) => {
                    const known = activeProfile?.trickyWordsMastered.includes(w);
                    return (
                      <div
                        key={w}
                        className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 ${
                          known ? 'border-[#BBF7D0] bg-[#F0FDF4]' : 'border-[#E2DDD5] bg-[#FAF8F5]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => audioEngine.speakWord(w)}
                          className="font-phonics text-base font-bold text-[#14213D] flex items-center gap-1"
                        >
                          <span>{w}</span>
                          <Volume2 className="h-3.5 w-3.5 text-[#0F766E]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleTrickyWordMastered(w)}
                          aria-label={`Mark ${w} known`}
                          className={`rounded-full p-1 ${
                            known ? 'bg-[#15803D] text-white' : 'bg-white border border-[#CBD5E1] text-[#64748B]'
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </LessonCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
