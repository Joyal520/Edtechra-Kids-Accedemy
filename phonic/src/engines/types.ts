import type { AdaptiveItemEvent } from '../store/AppContext';

export interface ActivityCompletionPayload {
  activityType: string;
  accuracy: number;
  attempts: number;
  avgResponseMs: number;
  events: AdaptiveItemEvent[];
}

export type AudioChoiceMode =
  | 'sound-id'
  | 'same-different'
  | 'beginning-sound'
  | 'ending-sound'
  | 'middle-sound'
  | 'odd-one-out'
  | 'syllable-count'
  | 'vocab-listen'
  | 'comprehension';

export interface AudioChoiceItem {
  id: string;
  mode: AudioChoiceMode;
  prompt: string;
  speakTarget: string;
  secondarySpeakTarget?: string;
  isPhoneme?: boolean;
  targetKey: string;
  options: { label: string; sublabel?: string; showPicture?: boolean }[];
  correctIndex: number;
  hint: string;
}

export interface AudioChoiceConfig {
  title?: string;
  learningObjective?: string;
  items: AudioChoiceItem[];
}

export type DragDropMode = 'sort-bins' | 'sentence-order' | 'story-sequence' | 'missing-slot';

export interface DragDropSortItem {
  id: string;
  label: string;
  binId: string;
  speakText?: string;
}

export interface DragDropBin {
  id: string;
  label: string;
  colorClass?: string;
}

export interface DragDropConfig {
  mode: DragDropMode;
  title: string;
  instruction: string;
  learningObjective?: string;
  bins?: DragDropBin[];
  sortItems?: DragDropSortItem[];
  orderedItems?: { id: string; text: string }[];
  missingSlots?: {
    word: string;
    prefix: string;
    suffix: string;
    answer: string;
    choices: string[];
  }[];
}

export type MatchingMode =
  | 'upper-lower'
  | 'sound-letter'
  | 'word-picture'
  | 'rhyme-pairs'
  | 'memory-flip';

export interface MatchingPair {
  id: string;
  leftLabel: string;
  rightLabel: string;
  rightEmoji?: string;
  speakLeft?: string;
  isPhoneme?: boolean;
}

export interface MatchingConfig {
  mode: MatchingMode;
  title: string;
  learningObjective?: string;
  pairs: MatchingPair[];
}

export interface TracingConfig {
  letter: string;
  writeCue?: string;
  keyword?: string;
  initialMode?: 'guardrail' | 'freehand';
}

export type WordConstructionMode = 'sound-slide' | 'sound-boxes' | 'word-ladder';

export interface WordConstructionItem {
  word: string;
  phonemes: string[];
  prompt?: string;
}

export interface WordConstructionConfig {
  mode: WordConstructionMode;
  items: WordConstructionItem[];
  chainWords?: string[];
  allowedDecoys?: string[];
  accentHex?: string;
  learningObjective?: string;
}

export interface InteractiveStoryConfig {
  title: string;
  unitNumber?: number;
  paragraphs: string[];
  trickyWords: string[];
  sentences: string[];
  secondaryStory?: { title: string; paragraphs: string[] } | null;
  isFluencyMode?: boolean;
  comprehensionQuestions?: {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    hint: string;
  }[];
}

export type GameWorldKind = 'word-rocket' | 'pop-balloon' | 'feed-monster' | 'mixed-boss';

export interface GameWorldConfig {
  kind: GameWorldKind;
  title: string;
  learningObjective?: string;
  items: { label: string; isPhoneme?: boolean; hint?: string }[];
}
