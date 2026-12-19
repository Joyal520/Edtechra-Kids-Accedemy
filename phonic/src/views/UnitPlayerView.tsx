import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Volume2 } from 'lucide-react';
import {
  AudioButton,
  CompletionScreen,
  InstructionPanel,
  LessonCard,
  PrimaryButton,
  SecondaryButton,
} from '../components/ui';
import { getStageBundle, getUnitByNumber } from '../curriculum';
import { audioEngine } from '../audio/audioEngine';
import { isSingleLetter } from '../audio/phonemeMap';
import { getWordVisual } from '../assets/wordVisuals';
import { AudioChoiceEngine } from '../engines/AudioChoiceEngine';
import { DragDropEngine } from '../engines/DragDropEngine';
import { MatchingEngine } from '../engines/MatchingEngine';
import { TracingEngine } from '../engines/TracingEngine';
import { WordConstructionEngine } from '../engines/WordConstructionEngine';
import { InteractiveStoryEngine } from '../engines/InteractiveStoryEngine';
import { GameWorldEngine } from '../engines/GameWorldEngine';
import { buildUnitLessonPlan } from '../engines/LessonOrchestrator';
import type { ActivityCompletionPayload } from '../engines/types';
import { BADGES } from '../gamification/rewards';
import { UnitStepId, useApp } from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';

interface UnitPlayerViewProps {
  unitNumber: number;
  onNavigate: (r: AppRoute) => void;
}

const STEPS: { id: UnitStepId; label: string }[] = [
  { id: 'meet', label: '1. Learn' },
  { id: 'write', label: '2. Write' },
  { id: 'blend', label: '3. Blend' },
  { id: 'read', label: '4. Read' },
  { id: 'play', label: '5. Play' },
  { id: 'challenge', label: '6. Quiz' },
];

export const UnitPlayerView: React.FC<UnitPlayerViewProps> = ({ unitNumber, onNavigate }) => {
  const {
    activeProfile,
    completeUnitStep,
    completeUnitMastery,
    recordAdaptiveOutcome,
    toggleTrickyWordMastered,
  } = useApp();

  const unit = getUnitByNumber(unitNumber);
  const stage = getStageBundle(unit.stageId);
  const lessonPlan = useMemo(() => buildUnitLessonPlan(unit, activeProfile), [unit, activeProfile]);

  const [stepIdx, setStepIdx] = useState(0);
  const [celebration, setCelebration] = useState<{
    starsEarned: number;
    xpEarned: number;
    coinsEarned: number;
    newBadges: string[];
    accuracy: number;
  } | null>(null);

  const currentStep = STEPS[stepIdx];
  const progressRec = activeProfile?.unitProgress[unit.unitNumber];

  const goNextStep = (payload?: ActivityCompletionPayload) => {
    if (payload) {
      recordAdaptiveOutcome({
        activityType: payload.activityType,
        unitNumber: unit.unitNumber,
        skillKey: unit.stageId === 1 ? 'listening' : currentStep.id === 'write' ? 'spelling' : 'blending',
        accuracy: payload.accuracy,
        avgResponseMs: payload.avgResponseMs,
        events: payload.events,
      });
    }
    completeUnitStep(unit.unitNumber, currentStep.id);
    audioEngine.playSfx('tap');
    if (stepIdx + 1 < STEPS.length) {
      setStepIdx((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFinishChallenge = (payload: ActivityCompletionPayload) => {
    const skillMap =
      unit.stageId === 1
        ? 'listening'
        : unit.mode === 'fluency' || unit.mode === 'comprehension' || unit.mode === 'capstone'
          ? 'reading'
          : 'blending';

    recordAdaptiveOutcome({
      activityType: payload.activityType,
      unitNumber: unit.unitNumber,
      skillKey: skillMap,
      accuracy: payload.accuracy,
      avgResponseMs: payload.avgResponseMs,
      events: payload.events,
    });

    const result = completeUnitMastery(unit.unitNumber, payload.accuracy, skillMap);
    audioEngine.playSfx('fanfare');
    setCelebration({ ...result, accuracy: payload.accuracy });
  };

  const unit1SyllableConfig = useMemo(
    () => ({
      learningObjective: 'Count syllables / beats accurately in spoken words',
      items: [
        {
          id: 'u1-w1',
          mode: 'syllable-count' as const,
          prompt: 'Clap the beats in "cat". How many claps?',
          speakTarget: 'cat',
          targetKey: 'syllable-cat',
          options: [{ label: '1 beat' }, { label: '2 beats' }, { label: '3 beats' }],
          correctIndex: 0,
          hint: 'cat is 1 beat.',
        },
        {
          id: 'u1-w2',
          mode: 'syllable-count' as const,
          prompt: 'Clap the beats in "apple". How many claps?',
          speakTarget: 'ap ple',
          targetKey: 'syllable-apple',
          options: [{ label: '1 beat' }, { label: '2 beats' }, { label: '3 beats' }],
          correctIndex: 1,
          hint: 'ap - ple has 2 beats.',
        },
        {
          id: 'u1-w3',
          mode: 'syllable-count' as const,
          prompt: 'Clap the beats in "elephant". How many claps?',
          speakTarget: 'el e phant',
          targetKey: 'syllable-elephant',
          options: [{ label: '1 beat' }, { label: '2 beats' }, { label: '3 beats' }],
          correctIndex: 2,
          hint: 'el - e - phant has 3 beats.',
        },
      ],
    }),
    []
  );

  const unit1PlayConfig = useMemo(
    () => ({
      learningObjective: 'Hear opening phonemes cleanly before linking to letters',
      items: [
        {
          id: 'u1-p1',
          mode: 'beginning-sound' as const,
          prompt: 'Which picture begins with the pure sound /s/?',
          speakTarget: 's',
          isPhoneme: true,
          targetKey: 's',
          options: [
            { label: 'socks', showPicture: true },
            { label: 'ball', showPicture: true },
            { label: 'moon', showPicture: true },
            { label: 'fish', showPicture: true },
          ],
          correctIndex: 0,
          hint: 'Say sss-socks aloud.',
        },
        {
          id: 'u1-p2',
          mode: 'beginning-sound' as const,
          prompt: 'Which picture begins with the pure sound /m/?',
          speakTarget: 'm',
          isPhoneme: true,
          targetKey: 'm',
          options: [
            { label: 'fish', showPicture: true },
            { label: 'mouse', showPicture: true },
            { label: 'sun', showPicture: true },
            { label: 'cat', showPicture: true },
          ],
          correctIndex: 1,
          hint: 'Say mmm-mouse aloud.',
        },
        {
          id: 'u1-p3',
          mode: 'odd-one-out' as const,
          prompt: 'Odd One Out: Which word does NOT begin with the same sound: sun, sock, ball?',
          speakTarget: 'sun, sock, ball',
          targetKey: 'odd-ball',
          options: [
            { label: 'sun', showPicture: true },
            { label: 'sock', showPicture: true },
            { label: 'ball', showPicture: true },
          ],
          correctIndex: 2,
          hint: 'sun and sock begin with /s/; ball begins with /b/.',
        },
      ],
    }),
    []
  );

  return (
    <div className="space-y-5">
      {/* Calm Unit Header & Instructional Step Rail */}
      <div className="rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'journey', stageId: unit.stageId })}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#14213D] hover:border-[#0F766E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Map
          </button>
          <span className="rounded-lg border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#0F766E]">
            Stage {unit.stageId}: {stage.theme.levelName} • Unit {unit.unitNumber} of 41
          </span>
        </div>

        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">{unit.title}</h1>
          <p className="text-sm text-[#475569] mt-0.5">{unit.subtitle}</p>
        </div>

        {/* 6-Step Instructional Progress Bar */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
          {STEPS.map((st, idx) => {
            const done = progressRec?.completedSteps.includes(st.id);
            const active = idx === stepIdx;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`min-h-[42px] rounded-xl border px-2 py-2 text-center text-xs font-semibold transition flex items-center justify-center gap-1 ${
                  active
                    ? 'border-[#0F766E] bg-[#0F766E] text-white'
                    : done
                      ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                      : 'border-[#E2DDD5] bg-[#FAF8F5] text-[#475569] hover:border-[#0F766E]/50'
                }`}
              >
                {done && !active && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                <span className="truncate">{st.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 1: LEARN */}
      {currentStep.id === 'meet' && (
        <div className="space-y-4">
          <InstructionPanel
            objective={unit.title}
            instruction={
              unit.mode === 'listening'
                ? 'Listen carefully to each sound game and clap or repeat aloud.'
                : unit.mode === 'phonics-meet'
                  ? 'Tap Pure Sound for the phoneme sound (never adding "uh"), or Letter Name for the letter name.'
                  : unit.bigIdea
            }
            speechText={unit.bigIdea}
          />

          {unit.objectives && unit.objectives.length > 0 && (
            <LessonCard className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                What We Are Learning
              </div>
              <ul className="space-y-1.5">
                {unit.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-[#14213D]">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#0F766E] shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </LessonCard>
          )}

          {/* Crisp Orthography-First Sound Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {unit.meetCards.map((card) => {
              const vis = getWordVisual(card.keyword);
              const single = isSingleLetter(card.grapheme);
              const longLabel = card.grapheme.length > 6;
              return (
                <LessonCard key={card.id} className="flex flex-col justify-between gap-3.5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => audioEngine.speakPhoneme(card.grapheme)}
                          className="btn-calm shrink-0 flex flex-col items-center justify-center rounded-xl border border-[#CBD5E1] bg-[#FAF8F5] min-w-[68px] px-3 py-2.5 hover:border-[#0F766E] hover:bg-[#F0FDFA]"
                          aria-label={`Hear pure sound for ${card.grapheme}`}
                        >
                          <span
                            className={`font-phonics font-bold text-[#14213D] leading-none ${
                              longLabel ? 'text-base' : 'text-3xl sm:text-4xl'
                            }`}
                          >
                            {card.grapheme}
                          </span>
                          {!longLabel && (
                            <span
                              aria-hidden="true"
                              className={`mt-2 bg-[#14213D] ${
                                card.grapheme.length > 1 ? 'h-1.5 w-8 rounded-full' : 'h-2.5 w-2.5 rounded-full'
                              }`}
                            />
                          )}
                        </button>

                        <div className="min-w-0 flex-1">
                          {card.upperLower && card.upperLower !== card.grapheme && (
                            <div className="font-phonics text-xs font-bold text-[#475569]">
                              {card.upperLower}
                            </div>
                          )}
                          <div className="font-phonics text-lg font-bold text-[#14213D] truncate">
                            {card.keyword}
                          </div>
                          <button
                            type="button"
                            onClick={() => audioEngine.speakWord(card.keyword)}
                            className="mt-0.5 text-xs font-semibold text-[#0F766E] hover:underline flex items-center gap-1"
                          >
                            <Volume2 className="h-3.5 w-3.5 shrink-0" /> Hear word
                          </button>
                        </div>
                      </div>

                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] text-2xl"
                        aria-hidden="true"
                      >
                        {vis.emoji}
                      </div>
                    </div>

                    {unit.unitNumber > 1 && (
                      <div className="flex flex-wrap gap-2">
                        <AudioButton
                          variant="phoneme"
                          label="Pure Sound"
                          onClick={() => audioEngine.speakPhoneme(card.grapheme)}
                        />
                        {single && (
                          <AudioButton
                            variant="letter-name"
                            label="Letter Name"
                            onClick={() => audioEngine.speakLetterName(card.grapheme)}
                          />
                        )}
                      </div>
                    )}
                  </div>

                  {card.action && (
                    <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3 text-xs text-[#14213D]">
                      <span className="font-bold text-[#0F766E] uppercase tracking-wider">Action: </span>
                      <span>{card.action}</span>
                    </div>
                  )}

                  {card.chant && (
                    <button
                      type="button"
                      onClick={() => audioEngine.speak(card.chant!)}
                      className="w-full text-left rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3 text-xs text-[#14213D] hover:border-[#0F766E]"
                    >
                      <span className="font-bold text-[#2B5B84] uppercase tracking-wider">Say It: </span>
                      <span>{card.chant}</span>
                    </button>
                  )}

                  {card.spellingTip && (
                    <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3 text-xs text-[#14213D]">
                      <span className="font-bold text-[#475569] uppercase tracking-wider">Note: </span>
                      <span>{card.spellingTip}</span>
                    </div>
                  )}

                  {card.examples && card.examples.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {card.examples.map((ex) => (
                        <button
                          key={ex}
                          type="button"
                          onClick={() => audioEngine.speakWord(ex.split('->').pop()!.split('=').pop()!.trim())}
                          className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 font-phonics text-xs font-bold text-[#14213D] hover:border-[#0F766E]"
                        >
                          {ex}
                        </button>
                      ))}
                    </div>
                  )}
                </LessonCard>
              );
            })}
          </div>

          {unit.wordPatterns.length > 0 && (
            <LessonCard className="space-y-3">
              <h3 className="font-display text-base font-bold text-[#14213D]">Word Patterns</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {unit.wordPatterns.map((grp, i) => (
                  <div key={i} className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3.5">
                    <div className="font-display text-sm font-bold text-[#14213D]">{grp.title}</div>
                    {grp.rule && <p className="text-xs text-[#475569] mt-0.5">{grp.rule}</p>}
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {grp.words.map((w, wi) => (
                        <button
                          key={wi}
                          type="button"
                          onClick={() => audioEngine.speakWord(w)}
                          className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 font-phonics text-xs font-bold text-[#14213D] hover:border-[#0F766E]"
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </LessonCard>
          )}

          {unit.parentTip && (
            <div className="rounded-xl border border-[#E2DDD5] bg-white px-4 py-3 text-xs font-medium text-[#475569]">
              <strong className="text-[#14213D]">Adult Guidance:</strong> {unit.parentTip}
            </div>
          )}

          <div className="flex justify-end">
            <PrimaryButton size="lg" onClick={() => goNextStep()}>
              <span>Next: Write &amp; Build</span>
              <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </div>
      )}

      {/* STEP 2: WRITE & SEGMENT */}
      {currentStep.id === 'write' && (
        <div className="space-y-5">
          {unit.unitNumber === 1 ? (
            <AudioChoiceEngine
              config={unit1SyllableConfig}
              unitBestAccuracy={progressRec?.bestAccuracy}
              onComplete={(payload) => goNextStep(payload)}
            />
          ) : (
            <>
              <InstructionPanel
                objective="Connect letter formation to pure phonemes and segment words"
                instruction={
                  unit.stageId <= 3
                    ? 'Trace each letter starting at dot 1 while saying the sound, then spell the words in Sound Boxes.'
                    : 'Build words using Sound Boxes and Missing Sound Slots.'
                }
              />

              {unit.stageId <= 3 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {unit.meetCards.slice(0, 4).map((mc) => (
                    <TracingEngine
                      key={mc.id}
                      config={{
                        letter: mc.grapheme,
                        writeCue: mc.writeCue || `Write ${mc.grapheme} as in ${mc.keyword}`,
                        keyword: mc.keyword,
                        initialMode: 'guardrail',
                      }}
                    />
                  ))}
                </div>
              )}

              {lessonPlan.writeDragConfig && unit.unitNumber % 2 === 1 && (
                <DragDropEngine
                  config={lessonPlan.writeDragConfig}
                  onComplete={(payload) => goNextStep(payload)}
                />
              )}

              <div className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#14213D]">
                  {unit.stageId <= 3 ? 'Segment & Spell (Sound Boxes)' : 'Word Construction'}
                </h3>
                <WordConstructionEngine
                  config={lessonPlan.writeBoxesConfig}
                  onComplete={(payload) => goNextStep(payload)}
                />
              </div>
            </>
          )}

          <div className="flex justify-between">
            <SecondaryButton onClick={() => setStepIdx(0)}>← Back to Learn</SecondaryButton>
            <PrimaryButton onClick={() => goNextStep()}>
              Next: Blend Sounds <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </div>
      )}

      {/* STEP 3: BLEND */}
      {currentStep.id === 'blend' && (
        <div className="space-y-5">
          <InstructionPanel
            objective="Decode from left to right and blend phonemes smoothly into whole words"
            instruction="Tap each sound button underneath a letter, or slide across to blend the whole word."
          />

          <WordConstructionEngine
            config={{
              mode: 'sound-slide',
              items: unit.blendWords,
              allowedDecoys: lessonPlan.writeBoxesConfig.allowedDecoys,
            }}
          />

          {unit.wordChains.length > 0 && (
            <WordConstructionEngine
              config={{
                mode: 'word-ladder',
                items: unit.blendWords,
                chainWords: unit.wordChains[0].words,
                allowedDecoys: lessonPlan.writeBoxesConfig.allowedDecoys,
              }}
            />
          )}

          {lessonPlan.blendSortConfig && (
            <DragDropEngine config={lessonPlan.blendSortConfig} onComplete={() => {}} />
          )}

          {(unit.matchItWords.length >= 2 || unit.blendWords.length >= 3) && (
            <div className="space-y-2">
              <h3 className="font-display text-base font-bold text-[#14213D]">
                Match Word to Picture
              </h3>
              <MatchingEngine
                config={{
                  mode: 'word-picture',
                  title: 'Match Word to Picture',
                  learningObjective: 'Read each decodable word and match it to its picture.',
                  pairs: (unit.matchItWords.length >= 3
                    ? unit.matchItWords
                    : Array.from(new Set([...unit.matchItWords, ...unit.blendWords.map((b) => b.word)]))
                  )
                    .slice(0, 4)
                    .map((w, i) => ({
                      id: `m-${i}`,
                      leftLabel: w,
                      rightLabel: w,
                    })),
                }}
                onComplete={() => {}}
              />
            </div>
          )}

          <div className="flex justify-between">
            <SecondaryButton onClick={() => setStepIdx(1)}>← Back to Write</SecondaryButton>
            <PrimaryButton onClick={() => goNextStep()}>
              Next: Read Story <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </div>
      )}

      {/* STEP 4: READ */}
      {currentStep.id === 'read' && (
        <div className="space-y-5">
          <InstructionPanel
            objective="Read decodable sentences and stories with comprehension"
            instruction="Tap Read Along to follow highlighted text, or tap any word to break it into pure phoneme buttons."
          />

          <InteractiveStoryEngine
            config={{
              title: unit.story?.title ?? `${unit.title} Reading`,
              unitNumber: unit.unitNumber,
              paragraphs: unit.story?.paragraphs ?? unit.sentences,
              trickyWords: unit.trickyWords,
              sentences: unit.sentences,
              secondaryStory: unit.secondaryStory,
              isFluencyMode: unit.mode === 'fluency' || unit.mode === 'capstone',
              comprehensionQuestions: unit.comprehensionQuestions,
            }}
            trickyWordsMastered={activeProfile?.trickyWordsMastered ?? []}
            onToggleTrickyWord={toggleTrickyWordMastered}
          />

          {unit.iCanStatements.length > 0 && (
            <LessonCard className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                I Can Check
              </div>
              <div className="space-y-1.5">
                {unit.iCanStatements.map((s, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm font-medium text-[#14213D]">
                    <CheckCircle2 className="h-4 w-4 text-[#15803D] shrink-0" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </LessonCard>
          )}

          <div className="flex justify-between">
            <SecondaryButton onClick={() => setStepIdx(2)}>← Back to Blend</SecondaryButton>
            <PrimaryButton onClick={() => goNextStep()}>
              Next: Practise <ArrowRight className="h-4 w-4" />
            </PrimaryButton>
          </div>
        </div>
      )}

      {/* STEP 5: PRACTISE */}
      {currentStep.id === 'play' && (
        <div className="space-y-5">
          <div className="rounded-xl border border-[#E2DDD5] bg-white px-4 py-3 flex items-center justify-between">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                Focused Practice Activity
              </div>
              <div className="font-display text-base font-bold text-[#14213D]">
                {unit.playGameIdea.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => goNextStep()}
              className="text-xs font-semibold text-[#475569] underline hover:text-[#14213D]"
            >
              Skip to Quiz →
            </button>
          </div>

          {unit.unitNumber === 1 ? (
            <AudioChoiceEngine
              config={unit1PlayConfig}
              unitBestAccuracy={progressRec?.bestAccuracy}
              onComplete={(payload) => goNextStep(payload)}
            />
          ) : lessonPlan.playMatchingConfig ? (
            <MatchingEngine
              config={lessonPlan.playMatchingConfig}
              onComplete={(payload) => goNextStep(payload)}
            />
          ) : (
            <GameWorldEngine
              config={lessonPlan.playGameConfig}
              onComplete={(payload) => goNextStep(payload)}
            />
          )}
        </div>
      )}

      {/* STEP 6: QUIZ / CHECK */}
      {currentStep.id === 'challenge' && (
        <div className="space-y-4">
          <AudioChoiceEngine
            config={lessonPlan.challengeConfig}
            unitBestAccuracy={progressRec?.bestAccuracy}
            onComplete={handleFinishChallenge}
          />
        </div>
      )}

      {/* Calm Completion Screen */}
      {celebration && (
        <CompletionScreen
          open={Boolean(celebration)}
          title={`Unit ${unit.unitNumber} Complete`}
          subtitle={unit.title}
          accuracy={celebration.accuracy}
          starsEarned={celebration.starsEarned}
          xpEarned={celebration.xpEarned}
          coinsEarned={celebration.coinsEarned}
          primaryLabel={
            unit.unitNumber < 41
              ? `Next: Unit ${unit.unitNumber + 1}`
              : 'Open Final Proficiency Assessment'
          }
          onPrimary={() => {
            setCelebration(null);
            setStepIdx(0);
            if (unit.unitNumber < 41) {
              onNavigate({ name: 'unit', unitNumber: unit.unitNumber + 1 });
            } else {
              onNavigate({ name: 'final-assessment' });
            }
          }}
          secondaryLabel="Return to Learning Map"
          onSecondary={() => {
            setCelebration(null);
            onNavigate({ name: 'journey', stageId: unit.stageId });
          }}
        >
          {celebration.newBadges.length > 0 && (
            <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3 text-left space-y-1">
              <div className="text-[11px] font-bold text-[#15803D] uppercase">
                New Badge Earned
              </div>
              {celebration.newBadges.map((bId) => {
                const def = BADGES.find((b) => b.id === bId);
                return (
                  <div key={bId} className="text-sm font-bold text-[#14213D]">
                    {def?.name}
                  </div>
                );
              })}
            </div>
          )}
        </CompletionScreen>
      )}
    </div>
  );
};
