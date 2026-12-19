import { getTaughtGraphemesUpToUnit } from '../curriculum';
import type { UnitData } from '../curriculum/types';
import type { LearnerProfile } from '../store/AppContext';
import { getSpacedRepetitionQueue } from '../adaptive/adaptiveEngine';
import type {
  AudioChoiceConfig,
  DragDropConfig,
  GameWorldConfig,
  GameWorldKind,
  MatchingConfig,
  WordConstructionConfig,
} from './types';

export interface UnitLessonPlan {
  writeDragConfig: DragDropConfig | null;
  blendSortConfig: DragDropConfig | null;
  writeBoxesConfig: WordConstructionConfig;
  playGameConfig: GameWorldConfig;
  playMatchingConfig: MatchingConfig | null;
  challengeConfig: AudioChoiceConfig;
}

/**
 * Generates varied, stage-appropriate, strictly decodable activity configurations
 * for ALL 41 units while honoring cumulative grapheme boundaries and adaptive history.
 */
export function buildUnitLessonPlan(
  unit: UnitData,
  profile: LearnerProfile | null
): UnitLessonPlan {
  const words = unit.blendWords.map((b) => b.word);
  const taughtPool = getTaughtGraphemesUpToUnit(unit.unitNumber);
  const singleTaught = taughtPool.filter((g) => g.length === 1);
  const activePool = taughtPool.length > 0 ? taughtPool : ['s', 'a', 't', 'p'];

  // 1. Write / Segmenting Construction Config with taught-only decoys
  const writeBoxesItems =
    unit.spellPractice && unit.spellPractice.length > 0
      ? unit.spellPractice.slice(0, 4).map((sp) => ({
          word: sp.answer || sp.prompt,
          phonemes: sp.answer ? sp.answer.split('') : ['a'],
          prompt: `Build: ${sp.prompt}`,
        }))
      : unit.blendWords.slice(0, 4).map((bw) => ({
          word: bw.word,
          phonemes: bw.phonemes,
        }));

  // 2. Write Missing-Slot Drag & Drop Config (strictly decodable distractors from taughtPool)
  const missingSlots = unit.blendWords.slice(0, 3).map((bw) => {
    const ph = bw.phonemes;
    const targetPos = ph.length >= 3 ? 1 : 0;
    const answer = ph[targetPos] ?? ph[0];
    const prefix = ph.slice(0, targetPos).join('');
    const suffix = ph.slice(targetPos + 1).join('');
    const distractorSource = answer.length === 1 && singleTaught.length >= 3 ? singleTaught : activePool;
    const poolChoices = Array.from(new Set([answer, ...distractorSource].filter(Boolean))).slice(0, 4);
    return {
      word: bw.word,
      prefix,
      suffix,
      answer,
      choices: poolChoices,
    };
  });

  const writeDragConfig: DragDropConfig | null =
    unit.unitNumber > 1 && missingSlots.length >= 2
      ? {
          mode: 'missing-slot',
          title: 'Missing Sound Slot',
          learningObjective: 'Identify and place the missing phoneme inside a decodable word.',
          instruction: 'Drag or tap the missing sound into the word slot.',
          missingSlots,
        }
      : null;

  // 3. Blend / Pattern Sorting Drag & Drop Config when unit has >= 2 pattern groups
  let blendSortConfig: DragDropConfig | null = null;
  if (unit.wordPatterns.length >= 2) {
    const bins = unit.wordPatterns.slice(0, 2).map((grp, i) => ({
      id: `bin-${i}`,
      label: grp.title,
    }));
    const sortItems = unit.wordPatterns.slice(0, 2).flatMap((grp, binIdx) =>
      grp.words.slice(0, 3).map((rawWord, wi) => {
        const clean = rawWord.split('->').pop()!.split('=').pop()!.split('(')[0].trim();
        return {
          id: `si-${binIdx}-${wi}`,
          label: clean || rawWord,
          binId: `bin-${binIdx}`,
          speakText: clean || rawWord,
        };
      })
    );
    if (sortItems.length >= 4) {
      blendSortConfig = {
        mode: 'sort-bins',
        title: 'Pattern Sorting Practice',
        learningObjective: `Sort words accurately into this unit's ${bins[0].label} and ${bins[1].label} patterns.`,
        instruction: 'Drag or tap each word card into the matching group.',
        bins,
        sortItems,
      };
    }
  }

  // 4. Play Game Rotation across focused phonics challenges
  const rotation: GameWorldKind[] = ['word-rocket', 'pop-balloon', 'feed-monster'];
  const preferredKind: GameWorldKind =
    unit.playGameIdea.gameType === 'feedMonster'
      ? 'feed-monster'
      : unit.unitNumber % 3 === 0
        ? 'word-rocket'
        : rotation[unit.unitNumber % rotation.length];

  const gameItems =
    unit.meetCards.length >= 3 && unit.stageId <= 3 && preferredKind === 'pop-balloon'
      ? unit.meetCards.map((c) => ({ label: c.grapheme, isPhoneme: true }))
      : words.map((w) => ({ label: w, isPhoneme: false }));

  const playGameConfig: GameWorldConfig = {
    kind: preferredKind,
    title:
      preferredKind === 'word-rocket'
        ? `Unit ${unit.unitNumber} Word Flight Check`
        : unit.playGameIdea.title,
    learningObjective: `Build automatic sound-to-print recognition on ${unit.title}.`,
    items: gameItems.length ? gameItems : [{ label: 'sat', isPhoneme: false }],
  };

  const playMatchingConfig: MatchingConfig | null =
    unit.playGameIdea.gameType === 'memoryMatch' || unit.playGameIdea.gameType === 'pictureMatch'
      ? {
          mode: unit.playGameIdea.gameType === 'memoryMatch' ? 'memory-flip' : 'word-picture',
          title: unit.playGameIdea.title,
          learningObjective: `Pair decoded words accurately for Unit ${unit.unitNumber}.`,
          pairs: (unit.matchItWords.length >= 3 ? unit.matchItWords : words)
            .slice(0, 4)
            .map((w, i) => ({
              id: `mp-${i}`,
              leftLabel: w,
              rightLabel: w,
            })),
        }
      : null;

  const challengeItems = buildChallengeItems(unit, profile, activePool);

  return {
    writeDragConfig,
    blendSortConfig,
    writeBoxesConfig: {
      mode: 'sound-boxes',
      learningObjective: 'Segment spoken words into individual phonemes in left-to-right order.',
      items: writeBoxesItems,
      allowedDecoys: activePool,
    },
    playGameConfig,
    playMatchingConfig,
    challengeConfig: {
      title: `Unit ${unit.unitNumber} Mastery Check`,
      learningObjective: `Demonstrate mastery of sounds, words, and sentences in Unit ${unit.unitNumber}.`,
      items: challengeItems,
    },
  };
}

function buildChallengeItems(
  unit: UnitData,
  profile: LearnerProfile | null,
  taughtPool: string[]
) {
  if (unit.unitNumber === 1) {
    return [
      {
        id: 'u1-c1',
        mode: 'sound-id' as const,
        prompt: 'Which word rhymes with "cat"?',
        speakTarget: 'Which word rhymes with cat?',
        targetKey: 'rhyme-cat',
        options: [
          { label: 'hat', showPicture: true },
          { label: 'car', showPicture: true },
          { label: 'fish', showPicture: true },
          { label: 'spoon', showPicture: true },
        ],
        correctIndex: 0,
        hint: 'Say cat and hat aloud — both end with /at/.',
      },
      {
        id: 'u1-c2',
        mode: 'syllable-count' as const,
        prompt: 'Clap the beats in "banana". How many beats?',
        speakTarget: 'ba na na',
        targetKey: 'syllables-banana',
        options: [
          { label: '1 beat', sublabel: 'like cat' },
          { label: '2 beats', sublabel: 'like ap-ple' },
          { label: '3 beats', sublabel: 'ba-na-na' },
          { label: '4 beats', sublabel: 'wa-ter-mel-on' },
        ],
        correctIndex: 2,
        hint: 'Clap once for each beat: ba - na - na.',
      },
      {
        id: 'u1-c3',
        mode: 'beginning-sound' as const,
        prompt: 'Which picture starts with the pure sound /s/?',
        speakTarget: 's',
        isPhoneme: true,
        targetKey: 's',
        options: [
          { label: 'sun', showPicture: true },
          { label: 'moon', showPicture: true },
          { label: 'ball', showPicture: true },
          { label: 'fish', showPicture: true },
        ],
        correctIndex: 0,
        hint: 'Stretch the opening sound: sss-sun.',
      },
      {
        id: 'u1-c4',
        mode: 'sound-id' as const,
        prompt: 'Robot Talk! Blend these sounds together: d ... o ... g',
        speakTarget: 'dog',
        targetKey: 'dog',
        options: [
          { label: 'cat', showPicture: true },
          { label: 'dog', showPicture: true },
          { label: 'sun', showPicture: true },
          { label: 'bee', showPicture: true },
        ],
        correctIndex: 1,
        hint: 'Push the three sounds /d/ /o/ /g/ smoothly together.',
      },
    ];
  }

  if (unit.comprehensionQuestions && unit.comprehensionQuestions.length >= 2) {
    return unit.comprehensionQuestions.map((cq, idx) => ({
      id: cq.id || `cq-${idx}`,
      mode: 'comprehension' as const,
      prompt: cq.question,
      speakTarget: cq.question,
      targetKey: `u${unit.unitNumber}-comp-${idx}`,
      options: cq.options.map((o) => ({ label: o })),
      correctIndex: cq.correctIndex,
      hint: cq.hint,
    }));
  }

  const qs = [];

  if (unit.meetCards.length >= 2) {
    const targetCard = unit.meetCards[0];
    const pool = [...unit.meetCards.slice(0, 4)];
    const fallbackGraphemes = taughtPool.filter(
      (g) => !pool.some((p) => p.grapheme.toLowerCase() === g.toLowerCase())
    );
    let padIdx = 0;
    while (pool.length < 4 && padIdx < fallbackGraphemes.length) {
      const g = fallbackGraphemes[padIdx++];
      pool.push({
        id: `pad-${pool.length}`,
        grapheme: g,
        keyword: g,
        soundCue: g,
      });
    }
    qs.push({
      id: `u${unit.unitNumber}-q1`,
      mode: 'sound-id' as const,
      prompt: `Listen carefully, then tap the grapheme for this sound (${targetCard.keyword}).`,
      speakTarget: targetCard.grapheme,
      isPhoneme: unit.stageId <= 3,
      targetKey: targetCard.grapheme,
      options: pool.map((c) => ({ label: c.grapheme, sublabel: c.keyword })),
      correctIndex: 0,
      hint: targetCard.spellingTip || targetCard.action || `Listen closely to ${targetCard.keyword}.`,
    });
  }

  const bwPool = unit.blendWords.slice(0, 6);
  if (bwPool.length >= 4) {
    qs.push({
      id: `u${unit.unitNumber}-q2`,
      mode: 'vocab-listen' as const,
      prompt: `Listen and select the word: "${bwPool[0].word}"`,
      speakTarget: bwPool[0].word,
      targetKey: bwPool[0].word,
      options: [bwPool[0], bwPool[1], bwPool[2], bwPool[3]].map((b) => ({
        label: b.word,
        showPicture: true,
      })),
      correctIndex: 0,
      hint: `Sound it out button by button: ${bwPool[0].phonemes.join(' - ')}`,
    });

    const targetB = bwPool[Math.min(2, bwPool.length - 1)];
    const uniqueOpts = Array.from(
      new Map([bwPool[1], targetB, bwPool[0], bwPool[3]].map((o) => [o.word, o])).values()
    );
    const correctIdx = uniqueOpts.findIndex((o) => o.word === targetB.word);
    qs.push({
      id: `u${unit.unitNumber}-q3`,
      mode: 'beginning-sound' as const,
      prompt: `Select the matching word for "${targetB.word}".`,
      speakTarget: targetB.word,
      targetKey: targetB.word,
      options: uniqueOpts.map((b) => ({ label: b.word, showPicture: true })),
      correctIndex: Math.max(0, correctIdx),
      hint: `Check the opening sound "${targetB.phonemes[0]}".`,
    });
  }

  if (unit.trickyWords.length >= 2) {
    const targetTw = unit.trickyWords[0];
    const distractors = Array.from(new Set([...unit.trickyWords.slice(1, 4), 'the', 'to', 'no'])).filter(
      (w) => w !== targetTw
    );
    const opts = [distractors[0], targetTw, distractors[1], distractors[2]].filter(Boolean).slice(0, 4);
    qs.push({
      id: `u${unit.unitNumber}-q4`,
      mode: 'vocab-listen' as const,
      prompt: `Spot the Tricky Word: "${targetTw}"`,
      speakTarget: targetTw,
      targetKey: targetTw,
      options: opts.map((w) => ({ label: w })),
      correctIndex: opts.indexOf(targetTw),
      hint: `Remember, "${targetTw}" is read as a whole tricky sight word.`,
    });
  }

  if (unit.sentences.length >= 2) {
    qs.push({
      id: `u${unit.unitNumber}-q5`,
      mode: 'comprehension' as const,
      prompt: 'Listen to the sentence, then choose the matching line of text.',
      speakTarget: unit.sentences[0],
      targetKey: `u${unit.unitNumber}-sent`,
      options: [
        { label: unit.sentences[0] },
        { label: unit.sentences[1] },
        ...(unit.sentences[2] ? [{ label: unit.sentences[2] }] : []),
      ],
      correctIndex: 0,
      hint: 'Track each word carefully from left to right while listening.',
    });
  }

  // Inject 1 spaced-repetition review question ONLY from graphemes already taught up to this unit
  if (profile?.phonemeMastery) {
    const taughtSet = new Set(taughtPool.map((g) => g.toLowerCase()));
    const weak = getSpacedRepetitionQueue(profile.phonemeMastery).find(
      (r) =>
        (r.masteryLevel === 'novice' || r.masteryLevel === 'developing') &&
        taughtSet.has(r.grapheme.toLowerCase())
    );
    if (weak && !qs.some((q) => q.targetKey === weak.grapheme)) {
      const decoys = taughtPool.filter((d) => d !== weak.grapheme).slice(0, 3);
      if (decoys.length >= 2) {
        qs.push({
          id: `u${unit.unitNumber}-sr`,
          mode: 'sound-id' as const,
          prompt: `Quick Review: Listen and select the sound "${weak.grapheme}".`,
          speakTarget: weak.grapheme,
          isPhoneme: true,
          targetKey: weak.grapheme,
          options: [weak.grapheme, ...decoys].map((g) => ({ label: g })),
          correctIndex: 0,
          hint: `Let's review "${weak.grapheme}" together.`,
        });
      }
    }
  }

  return qs;
}
