export type StageId = 1 | 2 | 3 | 4 | 5 | 6;

export interface StageTheme {
  id: StageId;
  levelNumber: number;
  levelName: string;
  stageLabel: string;
  ageRange: string;
  worldName: string;
  worldEmoji: string;
  colorHex: string;
  accentHex: string;
  bgGradient: string;
  badgeBg: string;
  borderHex: string;
  description: string;
}

export interface MeetSoundCard {
  id: string;
  grapheme: string;
  upperLower?: string;
  keyword: string;
  soundCue: string;
  action?: string;
  chant?: string;
  spellingTip?: string;
  writeCue?: string;
  examples?: string[];
}

export interface ListeningGameItem {
  id: string;
  title: string;
  prompt: string;
  category: 'environment' | 'syllables' | 'rhyme' | 'firstSound' | 'robotTalk' | 'oddOneOut';
  examples: string[];
}

export interface WordPatternGroup {
  title: string;
  subtitle?: string;
  rule?: string;
  words: string[];
}

export interface BlendWordItem {
  word: string;
  phonemes: string[];
  meaningHint?: string;
}

export interface WordChain {
  label: string;
  words: string[];
}

export interface StoryData {
  title: string;
  paragraphs: string[];
  phrasingMarked?: boolean;
}

export interface ComprehensionQuestion {
  id: string;
  type: 'vocabulary' | 'mainIdea' | 'inference' | 'sequence' | 'summary' | 'detail';
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
}

export interface SpellPracticeItem {
  prompt: string;
  answer: string;
  parts?: string[];
}

export interface UnitData {
  unitNumber: number;
  stageId: StageId;
  title: string;
  subtitle: string;
  focusLabel: string;
  mode: 'listening' | 'phonics-meet' | 'patterns-learn' | 'fluency' | 'comprehension' | 'capstone';
  bigIdea: string;
  objectives: string[];
  parentTip: string;
  listeningGames?: ListeningGameItem[];
  meetCards: MeetSoundCard[];
  wordPatterns: WordPatternGroup[];
  blendWords: BlendWordItem[];
  matchItWords: string[];
  wordChains: WordChain[];
  trickyWords: string[];
  sentences: string[];
  story?: StoryData | null;
  secondaryStory?: StoryData | null;
  comprehensionQuestions?: ComprehensionQuestion[];
  spellPractice?: SpellPracticeItem[];
  dictationWords: string[];
  dictationSentence: string;
  iCanStatements: string[];
  playGameIdea: {
    title: string;
    description: string;
    gameType: 'popBalloon' | 'feedMonster' | 'memoryMatch' | 'pictureMatch' | 'listenChoose' | 'wordBuilder';
  };
}

export interface AssessmentSkill {
  id: string;
  label: string;
  recommendedUnit: number;
}

export interface StageAssessmentData {
  stageId: StageId;
  title: string;
  subtitle: string;
  revisionActivities: string[];
  wordReadingCheck: string[];
  sentenceReadingCheck: string[];
  dictationItems: { label: string; promptWord: string; hint: string }[];
  skills: AssessmentSkill[];
}

export interface FinalAssessmentData {
  title: string;
  subtitle: string;
  soundSpellingCode: { grapheme: string; example: string; cue: string }[];
  realWords: string[];
  nonsenseWords: string[];
  spellingDictation: { id: string; prompt: string; answer: string; isSentence?: boolean }[];
  fluencyPassage: {
    title: string;
    paragraphs: string[];
    questions: ComprehensionQuestion[];
  };
}

export interface TrickyWordsByStage {
  [stageKey: string]: string[];
}
