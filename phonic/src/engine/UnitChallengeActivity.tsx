import React, { useMemo } from 'react';
import type { UnitData } from '../curriculum/types';
import { ListenAndChooseActivity, ListenChoiceQuestion } from './ListenAndChooseActivity';

interface UnitChallengeActivityProps {
  unit: UnitData;
  onComplete: (accuracyPct: number) => void;
}

export const UnitChallengeActivity: React.FC<UnitChallengeActivityProps> = ({ unit, onComplete }) => {
  const questions: ListenChoiceQuestion[] = useMemo(() => {
    // Stage 1 Listening Games specific check-up
    if (unit.unitNumber === 1) {
      return [
        {
          id: 'u1-c1',
          prompt: 'Which word rhymes with "cat"?',
          speakTarget: 'Which word rhymes with cat?',
          options: [
            { label: 'hat', showPicture: true },
            { label: 'car', showPicture: true },
            { label: 'fish', showPicture: true },
            { label: 'spoon', showPicture: true },
          ],
          correctIndex: 0,
          hint: 'Say cat and hat aloud — they end with -at!',
        },
        {
          id: 'u1-c2',
          prompt: 'Clap the beats in "banana". How many beats?',
          speakTarget: 'ba na na',
          options: [
            { label: '1 beat', sublabel: 'like cat' },
            { label: '2 beats', sublabel: 'like ap-ple' },
            { label: '3 beats', sublabel: 'ba-na-na' },
            { label: '4 beats', sublabel: 'wa-ter-mel-on' },
          ],
          correctIndex: 2,
          hint: 'Clap as you say ba - na - na!',
        },
        {
          id: 'u1-c3',
          prompt: 'Which picture starts with the sound sss?',
          speakTarget: 'sss',
          options: [
            { label: 'sun', showPicture: true },
            { label: 'moon', showPicture: true },
            { label: 'ball', showPicture: true },
            { label: 'fish', showPicture: true },
          ],
          correctIndex: 0,
          hint: 'Stretch the first sound: sss-sun!',
        },
        {
          id: 'u1-c4',
          prompt: 'Robot Talk! Blend these sounds: d ... o ... g',
          speakTarget: 'd, o, g',
          options: [
            { label: 'cat', showPicture: true },
            { label: 'dog', showPicture: true },
            { label: 'sun', showPicture: true },
            { label: 'bee', showPicture: true },
          ],
          correctIndex: 1,
          hint: 'Push d + o + g together quickly!',
        },
      ];
    }

    // Comprehension / Fluency capstone units (39-41)
    if (unit.comprehensionQuestions && unit.comprehensionQuestions.length >= 2) {
      const out: ListenChoiceQuestion[] = unit.comprehensionQuestions.map((cq, idx) => ({
        id: cq.id || `cq-${idx}`,
        prompt: cq.question,
        speakTarget: cq.question,
        options: cq.options.map((o) => ({ label: o })),
        correctIndex: cq.correctIndex,
        hint: cq.hint,
      }));
      return out;
    }

    const qs: ListenChoiceQuestion[] = [];

    // Q1: Sound / Pattern recognition from Meet cards
    if (unit.meetCards.length >= 2) {
      const targetCard = unit.meetCards[0];
      const pool = unit.meetCards.slice(0, 4);
      while (pool.length < 4) {
        pool.push({
          id: `pad-${pool.length}`,
          grapheme: ['z', 'qu', 'sh', 'ai'][pool.length % 4],
          keyword: 'star',
          soundCue: 'star',
        });
      }
      qs.push({
        id: `u${unit.unitNumber}-q1`,
        prompt: `Tap the sound or pattern for "${targetCard.keyword}"!`,
        speakTarget: targetCard.grapheme,
        isPhoneme: unit.stageId <= 3,
        options: pool.map((c) => ({ label: c.grapheme, sublabel: c.keyword })),
        correctIndex: 0,
        hint: targetCard.spellingTip || targetCard.action || `Listen carefully to ${targetCard.keyword}.`,
      });
    }

    // Q2 & Q3: Blend word listening check
    const bwPool = unit.blendWords.slice(0, 6);
    if (bwPool.length >= 4) {
      qs.push({
        id: `u${unit.unitNumber}-q2`,
        prompt: `Listen and pick the word: "${bwPool[0].word}"`,
        speakTarget: bwPool[0].word,
        options: [bwPool[0], bwPool[1], bwPool[2], bwPool[3]].map((b) => ({
          label: b.word,
          showPicture: true,
        })),
        correctIndex: 0,
        hint: `Sound it out: ${bwPool[0].phonemes.join(' - ')}`,
      });

      const targetB = bwPool[Math.min(2, bwPool.length - 1)];
      const opts = [bwPool[1], targetB, bwPool[0], bwPool[3]].filter(Boolean);
      const uniqueOpts = Array.from(new Map(opts.map((o) => [o.word, o])).values());
      const correctIdx = uniqueOpts.findIndex((o) => o.word === targetB.word);
      qs.push({
        id: `u${unit.unitNumber}-q3`,
        prompt: `Find the word "${targetB.word}"!`,
        speakTarget: targetB.word,
        options: uniqueOpts.map((b) => ({ label: b.word, showPicture: true })),
        correctIndex: Math.max(0, correctIdx),
        hint: `Tap Hear Clue and look at the starting sound "${targetB.phonemes[0]}".`,
      });
    }

    // Q4: Tricky word or Dictation word check
    if (unit.trickyWords.length >= 2) {
      const targetTw = unit.trickyWords[0];
      const distractors = Array.from(new Set([...unit.trickyWords.slice(1, 4), 'said', 'the', 'come'])).filter(
        (w) => w !== targetTw
      );
      const opts = [distractors[0], targetTw, distractors[1], distractors[2]].filter(Boolean).slice(0, 4);
      qs.push({
        id: `u${unit.unitNumber}-q4`,
        prompt: `Spot the Tricky Word: "${targetTw}"`,
        speakTarget: targetTw,
        options: opts.map((w) => ({ label: w })),
        correctIndex: opts.indexOf(targetTw),
        hint: `Remember, "${targetTw}" is a sight word we practise every day!`,
      });
    } else if (unit.dictationWords.length >= 3) {
      const targetDw = unit.dictationWords[1];
      const opts = unit.dictationWords.slice(0, 4);
      qs.push({
        id: `u${unit.unitNumber}-q4`,
        prompt: `Which word matches Buddy's voice: "${targetDw}"?`,
        speakTarget: targetDw,
        options: opts.map((w) => ({ label: w, showPicture: true })),
        correctIndex: Math.max(0, opts.indexOf(targetDw)),
        hint: `Listen to every sound in "${targetDw}"!`,
      });
    }

    // Q5: Sentence reading check
    if (unit.sentences.length >= 2) {
      const targetSent = unit.sentences[0];
      qs.push({
        id: `u${unit.unitNumber}-q5`,
        prompt: 'Listen to Buddy read a sentence, then tap the matching sentence!',
        speakTarget: targetSent,
        options: [
          { label: targetSent },
          { label: unit.sentences[1] },
          ...(unit.sentences[2] ? [{ label: unit.sentences[2] }] : []),
        ],
        correctIndex: 0,
        hint: 'Follow each word from left to right while listening.',
      });
    }

    return qs;
  }, [unit]);

  return <ListenAndChooseActivity questions={questions} onComplete={onComplete} />;
};
