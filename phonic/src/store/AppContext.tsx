import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { audioEngine } from '../audio/audioEngine';
import type { AvatarConfig } from '../components/characters/AvatarRenderer';
import type { StageId } from '../curriculum/types';
import { STAGES } from '../curriculum';
import { PhonemeMasteryRecord, recordItemPerformance } from '../adaptive/adaptiveEngine';
import {
  getGroupActivityLevel,
  getStage2WordLevelDescriptor,
  getStage3WordLevelDescriptor,
  getStage4WordLevelDescriptor,
  getStage5WordLevelDescriptor,
  getStage6WordLevelDescriptor,
  STAGE2_WORD_GROUP_LEVELS,
  STAGE3_WORD_GROUP_LEVELS,
  STAGE4_WORD_GROUP_LEVELS,
  STAGE5_WORD_GROUP_LEVELS,
  STAGE6_WORD_GROUP_LEVELS,
} from '../components/stage2/wordGroupLevels';

export type AgeGroup = '3-5' | '5-7' | '7-10';
export type UnitStepId = 'meet' | 'write' | 'blend' | 'read' | 'play' | 'challenge';
export type MasteryStatus = 'secure' | 'developing' | 'review';
export type SatpinStepId =
  | 'letters'
  | 'tracing'
  | 'g1-meet'
  | 'g1-recognise'
  | 'g2-meet'
  | 'g2-recognise'
  | 'g3-blend'
  | 'g3-recognise'
  | 'g4-blend'
  | 'g4-recognise'
  | 'g5-blend'
  | 'g5-recognise'
  | 'g6-revision'
  | 'satpin-mastery';
export type Stage2LetterId = 'm' | 'd' | 'g' | 'o';
export type Stage3LetterId = 'c' | 'k' | 'e' | 'u';
export type Stage4SoundId = 'r' | 'h' | 'b' | 'f' | 'l';
export type Stage5SoundId = 'j' | 'v' | 'w' | 'y' | 'z' | 'x' | 'qu';
export type Stage2WordGroupId = 1 | 2 | 3 | 4 | 5 | 6;
export type Stage3WordGroupId = 1 | 2 | 3 | 4 | 5 | 6;
export type Stage4WordGroupId = 1 | 2 | 3 | 4 | 5 | 6;
export type Stage5WordGroupId = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Stage6WordGroupId = 1 | 2 | 3 | 4 | 5;
export type Stage3RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17;
export type Stage4RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17;
export type Stage5RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19;
export type Stage6VowelId = 'ff' | 'll' | 'ss' | 'zz' | 'ck';
export type Stage6RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17;
export type Stage7PatternId = 'oo_short' | 'oo_long' | 'ou' | 'ow' | 'oi' | 'oy' | 'au' | 'aw';
export type Stage7WordGroupId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type Stage7RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25 | 26;
export type Stage8PatternId = 'sh' | 'ch' | 'th' | 'ng' | 'nk' | 'wh';
export type Stage8WordGroupId = 1 | 2 | 3 | 4 | 5 | 6;
export type Stage8RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21;
export type Stage9GraphemeId = 'ai' | 'ee' | 'igh' | 'oa' | 'oo';
export type Stage9WordGroupId = 1 | 2 | 3 | 4 | 5 | 6;
export type Stage9RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19;
export type Stage10GraphemeId = 'ar' | 'or' | 'ur' | 'er' | 'ow' | 'oi' | 'ear' | 'air' | 'ure';
export type Stage10WordGroupId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type Stage10RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25;
export type WordSearchLevelId = 1 | 2 | 3 | 4 | 5;
export type WordConnectLevelId = 1 | 2 | 3 | 4 | 5;

export interface Stage2LetterProgress {
  meetCompleted: boolean;
  drawCompleted: boolean;
  upperTraced?: boolean;
  lowerTraced?: boolean;
  recognitionCompleted: boolean;
  attempts: number;
  recognitionAccuracy: number;
  timeSpentMs: number;
  completedAt?: string;
}

export type Stage2PracticeActivityId =
  | 'listenAndTap'
  | 'missingLetter'
  | 'listenAndSpell'
  | 'lookListenLearn'
  | 'pictureRecognition'
  | 'wordTransformation';

export interface Stage2PracticeQuestionOutcome {
  questionId: string;
  targetWord: string;
  attempts: number;
  retries: number;
  score: number; // 20 (1st try), 10 (after retry), 0 (incomplete)
  correctOnFirstAttempt: boolean;
  completed: boolean;
}

export interface Stage2PracticeActivityProgress {
  completed: boolean;
  score: number; // 0..100
  correctCount: number; // 0..5
  firstAttemptCount: number; // 0..5
  retries: number;
  timeSpentMs: number;
  questions: Record<string, Stage2PracticeQuestionOutcome>;
  completedAt?: string;
}

export interface Stage2WordGroupProgress {
  completedEntryIds: string[];
  lessonCompleted?: boolean;
  practice?: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>>;
  completed: boolean;
  completedAt?: string;
}

export interface Stage2WordLearningProgress {
  completedGroups: Stage2WordGroupId[];
  groups: Partial<Record<Stage2WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage2AlphabetProgress {
  currentLetter: Stage2LetterId;
  completedLetters: Stage2LetterId[];
  letters: Partial<Record<Stage2LetterId, Stage2LetterProgress>>;
  wordLearning?: Stage2WordLearningProgress;
  pictureAssessment?: Stage2PracticeActivityProgress;
  revisionCompleted?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export interface Stage3WordLearningProgress {
  completedGroups: Stage3WordGroupId[];
  groups: Partial<Record<Stage3WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage3AlphabetProgress {
  currentLetter: Stage3LetterId;
  completedLetters: Stage3LetterId[];
  letters: Partial<Record<Stage3LetterId, Stage2LetterProgress>>;
  wordLearning?: Stage3WordLearningProgress;
  imageLearnCompleted?: boolean;
  imageLearnReviewedIds?: string[];
  imageChallenge?: Stage2PracticeActivityProgress;
  revisionCompleted?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export interface Stage4WordLearningProgress {
  completedGroups: Stage4WordGroupId[];
  groups: Partial<Record<Stage4WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage4AlphabetProgress {
  currentSound: Stage4SoundId;
  completedSounds: Stage4SoundId[];
  sounds: Partial<Record<Stage4SoundId, Stage2LetterProgress>>;
  wordLearning?: Stage4WordLearningProgress;
  imageLearnCompleted?: boolean;
  imageLearnReviewedIds?: string[];
  imageChallenge?: Stage2PracticeActivityProgress;
  sentenceReadingCompleted?: boolean;
  sentenceReadingIds?: string[];
  bugPoemCompleted?: boolean;
  poemReadingCompleted?: boolean;
  revisionCompleted?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export interface Stage5WordLearningProgress {
  completedGroups: Stage5WordGroupId[];
  groups: Partial<Record<Stage5WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage5Progress {
  completedSounds: Stage5SoundId[];
  graphemes?: Partial<Record<Stage5SoundId, Stage2LetterProgress>>;
  wordLearning?: Stage5WordLearningProgress;
  thVariantsExplored?: ('unvoiced' | 'voiced')[];
  level1Completed?: boolean;
  exploredWords: string[];
  level2Completed?: boolean;
  wordBuilder?: Stage2PracticeActivityProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  revisionCompleted?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
  poem5Completed?: boolean;
  poem6Completed?: boolean;
  poem7Completed?: boolean;
}

export interface Stage6WordLearningProgress {
  completedGroups: Stage6WordGroupId[];
  groups: Partial<Record<Stage6WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage6Progress {
  completedPatterns: Stage6VowelId[];
  graphemes?: Partial<Record<Stage6VowelId, Stage2LetterProgress>>;
  wordLearning?: Stage6WordLearningProgress;
  level1Completed?: boolean;
  exploredWords: string[];
  level2Completed?: boolean;
  missingVowel?: Stage2PracticeActivityProgress;
  pictureMatch?: Stage2PracticeActivityProgress;
  listenAndType?: Stage2PracticeActivityProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level13Completed?: boolean;
  level14Completed?: boolean;
  revisionCompleted?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
  poem6Completed?: boolean;
  poem7Completed?: boolean;
  poem8Completed?: boolean;
}

export interface WordConnectProgress {
  completedLevels: WordConnectLevelId[];
  foundWordsByLevel: Partial<Record<WordConnectLevelId, string[]>>;
  starsByLevel: Partial<Record<WordConnectLevelId, number>>;
  totalScore: number;
}

export interface Stage8WordLearningProgress {
  groups: Partial<Record<Stage8WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage8Progress {
  graphemes?: Partial<Record<Stage8PatternId, Stage2LetterProgress>>;
  wordLearning?: Stage8WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level16Completed?: boolean;
  level17Completed?: boolean;
  level18Completed?: boolean;
  level19Completed?: boolean;
  level20Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
  lessonCompleted?: boolean;
  exploredWords: string[];
  level2Completed?: boolean;
  addMagicE?: Stage2PracticeActivityProgress;
  missingLetter?: Stage2PracticeActivityProgress;
  shortOrLong?: Stage2PracticeActivityProgress;
  wordConnect?: WordConnectProgress;
}

export interface WordSearchProgress {
  completedLevels: WordSearchLevelId[];
  foundWordsByLevel: Partial<Record<WordSearchLevelId, string[]>>;
  starsByLevel: Partial<Record<WordSearchLevelId, number>>;
  totalScore: number;
}

export interface Stage9WordLearningProgress {
  groups: Partial<Record<Stage9WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage9Progress {
  graphemes?: Partial<Record<Stage9GraphemeId, Stage2LetterProgress>>;
  wordLearning?: Stage9WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level16Completed?: boolean;
  level17Completed?: boolean;
  level18Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
  lessonCompleted?: boolean;
  exploredWords: string[];
  level2Completed?: boolean;
  missingPattern?: Stage2PracticeActivityProgress;
  wordBuilder?: Stage2PracticeActivityProgress;
  listenAndSpell?: Stage2PracticeActivityProgress;
  wordSearch?: WordSearchProgress;
}

export interface Stage10WordLearningProgress {
  groups: Partial<Record<Stage10WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage10Progress {
  graphemes?: Partial<Record<Stage10GraphemeId, Stage2LetterProgress>>;
  wordLearning?: Stage10WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level22Completed?: boolean;
  level23Completed?: boolean;
  level24Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export interface ReadingAdventuresProgress {
  completedIds: string[];
  quizScores: Record<string, number>;
  totalPoints: number;
}

export interface SongsProgress {
  completedSongIds: string[];
  playCounts: Record<string, number>;
}

export interface Stage7WordLearningProgress {
  groups: Partial<Record<Stage7WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage7Progress {
  completedPatterns: Stage7PatternId[];
  level1Completed?: boolean;
  exploredWords: string[];
  level2Completed?: boolean;
  wordLearning?: Stage7WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level24Completed?: boolean;
  level25Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
  missingVowel?: Stage2PracticeActivityProgress;
  soundToWordMatch?: Stage2PracticeActivityProgress;
  listenAndSpell?: Stage2PracticeActivityProgress;
  poem6Completed?: boolean;
  poem7Completed?: boolean;
  poem8Completed?: boolean;
}

export interface WordConnectProgress {
  completedLevels: WordConnectLevelId[];
  foundWordsByLevel: Partial<Record<WordConnectLevelId, string[]>>;
  starsByLevel: Partial<Record<WordConnectLevelId, number>>;
  totalScore: number;
}

export interface Stage8WordLearningProgress {
  groups: Partial<Record<Stage8WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage8Progress {
  graphemes?: Partial<Record<Stage8PatternId, Stage2LetterProgress>>;
  wordLearning?: Stage8WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level16Completed?: boolean;
  level17Completed?: boolean;
  level18Completed?: boolean;
  level19Completed?: boolean;
  level20Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
  lessonCompleted?: boolean;
  exploredWords: string[];
  level2Completed?: boolean;
  addMagicE?: Stage2PracticeActivityProgress;
  missingLetter?: Stage2PracticeActivityProgress;
  shortOrLong?: Stage2PracticeActivityProgress;
  wordConnect?: WordConnectProgress;
}

export interface WordSearchProgress {
  completedLevels: WordSearchLevelId[];
  foundWordsByLevel: Partial<Record<WordSearchLevelId, string[]>>;
  starsByLevel: Partial<Record<WordSearchLevelId, number>>;
  totalScore: number;
}

export interface Stage9WordLearningProgress {
  groups: Partial<Record<Stage9WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage9Progress {
  graphemes?: Partial<Record<Stage9GraphemeId, Stage2LetterProgress>>;
  wordLearning?: Stage9WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level16Completed?: boolean;
  level17Completed?: boolean;
  level18Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
  lessonCompleted?: boolean;
  exploredWords: string[];
  level2Completed?: boolean;
  missingPattern?: Stage2PracticeActivityProgress;
  wordBuilder?: Stage2PracticeActivityProgress;
  listenAndSpell?: Stage2PracticeActivityProgress;
  wordSearch?: WordSearchProgress;
}

export interface Stage10WordLearningProgress {
  groups: Partial<Record<Stage10WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage10Progress {
  graphemes?: Partial<Record<Stage10GraphemeId, Stage2LetterProgress>>;
  wordLearning?: Stage10WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level22Completed?: boolean;
  level23Completed?: boolean;
  level24Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export interface ReadingAdventuresProgress {
  completedIds: string[];
  quizScores: Record<string, number>;
  totalPoints: number;
}

export interface SongsProgress {
  completedSongIds: string[];
  playCounts: Record<string, number>;
}

export interface SatpinProgress {
  completedSteps: SatpinStepId[];
  currentStep: SatpinStepId;
  lettersLearned: string[];
  tracingCompleted: string[];
  wordsMastered: string[];
  wordGroupCompletedIds?: string[];
  wordLessonsCompleted?: Partial<Record<'two-letter' | 'three-letter' | 'four-letter', boolean>>;
  optionalCompleted?: string[];
  stars: Partial<Record<SatpinStepId, number>>;
}

export interface UnitProgressRecord {
  completedSteps: UnitStepId[];
  stars: number; // 0..3
  mastered: boolean;
  bestAccuracy: number;
  lastPracticedAt?: string;
}

export interface StageAssessmentResult {
  stageId: StageId;
  completed: boolean;
  score: number;
  maxScore: number;
  skillStatuses: Record<string, MasteryStatus>;
  completedAt: string;
}

export interface FinalAssessmentResult {
  completed: boolean;
  totalScore: number;
  maxScore: number;
  sectionScores: {
    code: number;
    realWords: number;
    nonsenseWords: number;
    spelling: number;
    comprehension: number;
  };
  completedAt: string;
}

export interface SkillStats {
  listening: { correct: number; attempts: number };
  sounds: { correct: number; attempts: number };
  blending: { correct: number; attempts: number };
  reading: { correct: number; attempts: number };
  spelling: { correct: number; attempts: number };
}

export interface ActivityLogEntry {
  id: string;
  activityType: string;
  unitNumber?: number;
  accuracy: number;
  avgResponseMs: number;
  timestamp: string;
}

export interface DailyQuestState {
  date: string;
  completedCount: number;
  targetCount: number;
  claimed: boolean;
}

export interface LearnerProfile {
  id: string;
  name: string;
  ageGroup: AgeGroup;
  avatar: AvatarConfig;
  xp: number;
  coins: number;
  streakDays: number;
  lastActiveDate: string;
  currentUnit: number;
  unlockedMaxUnit: number;
  unlockedStages: StageId[];
  unitProgress: Record<number, UnitProgressRecord>;
  stageAssessments: Partial<Record<StageId, StageAssessmentResult>>;
  finalAssessment?: FinalAssessmentResult;
  earnedBadges: string[];
  ownedShopItems: string[];
  skillStats: SkillStats;
  trickyWordsMastered: string[];
  phonemeMastery?: Record<string, PhonemeMasteryRecord>;
  wordsMastered?: string[];
  activityHistory?: ActivityLogEntry[];
  dailyQuest?: DailyQuestState;
  satpinProgress?: SatpinProgress;
  stage2Progress?: Stage2AlphabetProgress;
  stage3Progress?: Stage3AlphabetProgress;
  stage4Progress?: Stage4AlphabetProgress;
  stage5Progress?: Stage5Progress;
  stage6Progress?: Stage6Progress;
  stage7Progress?: Stage7Progress;
  stage8Progress?: Stage8Progress;
  stage9Progress?: Stage9Progress;
  stage10Progress?: Stage10Progress;
  stage11Progress?: Stage11Progress;
  stage12Progress?: Stage12Progress;
  stage13Progress?: Stage13Progress;
  stage14Progress?: Stage14Progress;
  stage15Progress?: Stage15Progress;
  stage16Progress?: Stage16Progress;
  readingAdventuresProgress?: ReadingAdventuresProgress;
  songsProgress?: SongsProgress;
}

export type Stage11WordGroupId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type Stage11RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21;

export interface Stage11WordLearningProgress {
  groups: Partial<Record<Stage11WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage11Progress {
  exploredContrastPairs?: string[];
  exploredSplitDigraphs?: string[];
  tracing?: Record<string, Stage2LetterProgress>;
  wordLearning?: Stage11WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level1Completed?: boolean;
  level2Completed?: boolean;
  level3Completed?: boolean;
  level18Completed?: boolean;
  level20Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export type Stage12WordGroupId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;
export type Stage12RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25 | 26 | 27;

export interface Stage12WordLearningProgress {
  groups: Partial<Record<Stage12WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage12Progress {
  exploredSounds?: string[];
  wordLearning?: Stage12WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level1Completed?: boolean;
  level2Completed?: boolean;
  level26Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export type Stage13WordGroupId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type Stage13RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29;

export interface Stage13WordLearningProgress {
  groups: Partial<Record<Stage13WordGroupId, Stage2WordGroupProgress>>;
}

export interface Stage13Progress {
  exploredSounds?: string[];
  wordLearning?: Stage13WordLearningProgress;
  pictureRecognition?: Stage2PracticeActivityProgress;
  level1Completed?: boolean;
  level2Completed?: boolean;
  level28Completed?: boolean;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export type Stage14RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30;

export interface Stage14Progress {
  completedLevels?: Stage14RoadmapLevelNumber[];
  pictureRecognition?: Stage2PracticeActivityProgress;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export type Stage15RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25 | 26;

export interface Stage15WordRevisionRecord {
  word: string;
  status: 'learning' | 'need-practice' | 'mastered';
  intervalStage: 0 | 1 | 2 | 3 | 4;
  correctStreak: number;
  wrongCount: number;
  lastReviewedAt: string;
  nextReviewAt: string;
}

export interface Stage15Progress {
  completedLevels?: Stage15RoadmapLevelNumber[];
  wordRevisions?: Record<string, Stage15WordRevisionRecord>;
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export type Stage16RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20
  | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30;

export interface Stage16Progress {
  completedLevels?: Stage16RoadmapLevelNumber[];
  masteryCompleted?: boolean;
  weakWords?: string[];
}

export interface AppSettings {
  soundEnabled: boolean;
  sfxEnabled: boolean;
  volume: number;
  reducedMotion: boolean;
  unlockAllMode: boolean;
}

interface PersistedState {
  profiles: LearnerProfile[];
  activeProfileId: string | null;
  settings: AppSettings;
}

const STORAGE_KEY = 'edtechra_phonics_v1';

const SATPIN_ORDER: SatpinStepId[] = [
  'letters',
  'tracing',
  'g1-meet',
  'g1-recognise',
  'g2-meet',
  'g2-recognise',
  'g3-blend',
  'g3-recognise',
  'g4-blend',
  'g4-recognise',
  'g5-blend',
  'g5-recognise',
  'g6-revision',
  'satpin-mastery',
];

const LEGACY_SATPIN_5_STEPS = [
  'letters',
  'tracing',
  'two-letter',
  'three-letter',
  'four-letter',
];

export function isSatpinStageCompleted(completedSteps: readonly string[] = []): boolean {
  const allNewDone = SATPIN_ORDER.every((s) => completedSteps.includes(s));
  const legacyDone = LEGACY_SATPIN_5_STEPS.every((s) => completedSteps.includes(s));
  return allNewDone || legacyDone;
}

export function migrateSatpinProgress(sp: SatpinProgress): SatpinProgress {
  const completed = sp.completedSteps ?? [];
  const isValidCurrent = SATPIN_ORDER.includes(sp.currentStep);
  const nextValidStep =
    SATPIN_ORDER.find((s) => !completed.includes(s)) ?? 'satpin-mastery';
  return {
    ...defaultSatpinProgress(),
    ...sp,
    completedSteps: [...completed],
    currentStep: isValidCurrent ? sp.currentStep : nextValidStep,
    optionalCompleted: [...(sp.optionalCompleted ?? [])],
  };
}

export function defaultSatpinProgress(): SatpinProgress {
  return {
    completedSteps: [],
    currentStep: 'letters',
    lettersLearned: [],
    tracingCompleted: [],
    wordsMastered: [],
    wordGroupCompletedIds: [],
    wordLessonsCompleted: {},
    stars: {},
  };
}

export function defaultStage2WordLearningProgress(): Stage2WordLearningProgress {
  return {
    completedGroups: [],
    groups: {},
  };
}

export function defaultStage2Progress(): Stage2AlphabetProgress {
  return {
    currentLetter: 'm',
    completedLetters: [],
    letters: {},
    wordLearning: defaultStage2WordLearningProgress(),
  };
}

const STAGE2_LETTER_ORDER: Stage2LetterId[] = ['m', 'd', 'g', 'o'];

export function migrateStage2Progress(s2?: Stage2AlphabetProgress): Stage2AlphabetProgress {
  const base = defaultStage2Progress();
  if (!s2) return base;
  const completedLetters = (s2.completedLetters ?? []).filter((l) =>
    STAGE2_LETTER_ORDER.includes(l)
  );
  const currentValid = STAGE2_LETTER_ORDER.includes(s2.currentLetter);
  const nextUnfinished =
    STAGE2_LETTER_ORDER.find((l) => !completedLetters.includes(l)) ?? 'm';
  return {
    ...base,
    ...s2,
    currentLetter: currentValid ? s2.currentLetter : nextUnfinished,
    completedLetters,
    wordLearning: {
      ...defaultStage2WordLearningProgress(),
      ...(s2.wordLearning ?? {}),
    },
  };
}
const STAGE3_LETTER_ORDER: Stage3LetterId[] = ['c', 'k', 'e', 'u'];

export function migrateStage3Progress(s3?: Stage3AlphabetProgress): Stage3AlphabetProgress {
  const base = defaultStage3Progress();
  if (!s3) return base;
  const completedLetters = (s3.completedLetters ?? []).filter((l) =>
    STAGE3_LETTER_ORDER.includes(l)
  );
  const currentValid = STAGE3_LETTER_ORDER.includes(s3.currentLetter);
  const nextUnfinished =
    STAGE3_LETTER_ORDER.find((l) => !completedLetters.includes(l)) ?? 'c';
  return {
    ...base,
    ...s3,
    currentLetter: currentValid ? s3.currentLetter : nextUnfinished,
    completedLetters,
    wordLearning: {
      ...defaultStage3WordLearningProgress(),
      ...(s3.wordLearning ?? {}),
    },
  };
}
const STAGE4_SOUND_ORDER: Stage4SoundId[] = ['r', 'h', 'b', 'f', 'l'];

export function migrateStage4Progress(s4?: Stage4AlphabetProgress): Stage4AlphabetProgress {
  const base = defaultStage4Progress();
  if (!s4) return base;
  const completedSounds = (s4.completedSounds ?? []).filter((s) =>
    STAGE4_SOUND_ORDER.includes(s)
  );
  const currentValid = STAGE4_SOUND_ORDER.includes(s4.currentSound);
  const nextUnfinished =
    STAGE4_SOUND_ORDER.find((s) => !completedSounds.includes(s)) ?? 'r';
  return {
    ...base,
    ...s4,
    currentSound: currentValid ? s4.currentSound : nextUnfinished,
    completedSounds,
    wordLearning: {
      ...defaultStage4WordLearningProgress(),
      ...(s4.wordLearning ?? {}),
    },
  };
}

export function defaultStage4WordLearningProgress(): Stage4WordLearningProgress {
  return {
    completedGroups: [],
    groups: {},
  };
}

export function defaultStage4Progress(): Stage4AlphabetProgress {
  return {
    currentSound: 'r',
    completedSounds: [],
    sounds: {},
    wordLearning: defaultStage4WordLearningProgress(),
  };
}

export function isStage4GroupPracticeComplete(
  practice?: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>>
): boolean {
  if (!practice) return false;
  return (
    Boolean(practice.listenAndTap?.completed) &&
    Boolean(practice.missingLetter?.completed)
  );
}

export function isStage4LevelCompleted(
  level: Stage4RoadmapLevelNumber,
  progress?: Stage4AlphabetProgress
): boolean {
  if (!progress) return false;
  const sounds = progress.sounds ?? {};
  if (level === 1) return STAGE4_SOUND_ORDER.every((s) => Boolean(sounds[s]?.meetCompleted));
  if (level === 2) return STAGE4_SOUND_ORDER.every((s) => Boolean(sounds[s]?.drawCompleted));
  if (level >= 3 && level <= 14) {
    const desc = getStage4WordLevelDescriptor(level);
    if (!desc) return false;
    const gProg = progress.wordLearning?.groups?.[desc.groupId];
    const legacyGroupDone =
      Boolean(gProg?.completed) ||
      Boolean(progress.wordLearning?.completedGroups?.includes(desc.groupId));
    if (desc.kind === 'blending') {
      return Boolean(gProg?.lessonCompleted) || legacyGroupDone;
    }
    return isStage4GroupPracticeComplete(gProg?.practice) || legacyGroupDone;
  }
  if (level === 15) return Boolean(progress.imageChallenge?.completed);
  if (level === 16) return Boolean(progress.revisionCompleted);
  if (level === 17) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage4LevelUnlocked(
  level: Stage4RoadmapLevelNumber,
  s4Progress?: Stage4AlphabetProgress,
  s3Progress?: Stage3AlphabetProgress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage3Completed(s3Progress);
  return isStage4LevelCompleted((level - 1) as Stage4RoadmapLevelNumber, s4Progress);
}

export function isStage4Completed(progress?: Stage4AlphabetProgress): boolean {
  if (!progress) return false;
  return Array.from({ length: 17 }, (_, i) => (i + 1) as Stage4RoadmapLevelNumber).every((l) =>
    isStage4LevelCompleted(l, progress)
  );
}

const STAGE5_SOUND_ORDER: Stage5SoundId[] = ['j', 'v', 'w', 'y', 'z', 'x', 'qu'];
export const STAGE5_TOTAL_WORDS = 28;

export function defaultStage5WordLearningProgress(): Stage5WordLearningProgress {
  return {
    completedGroups: [],
    groups: {},
  };
}

export function defaultStage5Progress(): Stage5Progress {
  return {
    completedSounds: [],
    graphemes: {},
    wordLearning: defaultStage5WordLearningProgress(),
    thVariantsExplored: [],
    level1Completed: false,
    exploredWords: [],
    level2Completed: false,
  };
}

export function migrateStage5Progress(s5?: Stage5Progress): Stage5Progress {
  const base = defaultStage5Progress();
  if (!s5) return base;
  const completedSounds = (s5.completedSounds ?? []).filter((s) =>
    STAGE5_SOUND_ORDER.includes(s)
  );
  return {
    ...base,
    ...s5,
    completedSounds,
    wordLearning: {
      ...defaultStage5WordLearningProgress(),
      ...(s5.wordLearning ?? {}),
    },
  };
}

export function isStage5GroupPracticeComplete(
  practice?: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>>
): boolean {
  if (!practice) return false;
  return (
    Boolean(practice.listenAndTap?.completed) &&
    Boolean(practice.missingLetter?.completed)
  );
}

export function isStage5LevelCompleted(
  level: Stage5RoadmapLevelNumber,
  progress?: Stage5Progress
): boolean {
  if (!progress) return false;
  const graphemes = progress.graphemes ?? {};
  if (level === 1) {
    return STAGE5_SOUND_ORDER.every((s) => Boolean(graphemes[s]?.meetCompleted));
  }
  if (level === 2) {
    return STAGE5_SOUND_ORDER.every((s) => Boolean(graphemes[s]?.drawCompleted));
  }
  if (level >= 3 && level <= 16) {
    const desc = getStage5WordLevelDescriptor(level);
    if (!desc) return false;
    const gProg = progress.wordLearning?.groups?.[desc.groupId];
    const legacyGroupDone =
      Boolean(gProg?.completed) ||
      Boolean(progress.wordLearning?.completedGroups?.includes(desc.groupId));
    if (desc.kind === 'blending') {
      return Boolean(gProg?.lessonCompleted) || legacyGroupDone;
    }
    return isStage5GroupPracticeComplete(gProg?.practice) || legacyGroupDone;
  }
  if (level === 17) return Boolean(progress.pictureRecognition?.completed);
  if (level === 18) return Boolean(progress.revisionCompleted);
  if (level === 19) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage5LevelUnlocked(
  level: Stage5RoadmapLevelNumber,
  s5Progress?: Stage5Progress,
  s4Progress?: Stage4AlphabetProgress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage4Completed(s4Progress);
  return isStage5LevelCompleted((level - 1) as Stage5RoadmapLevelNumber, s5Progress);
}

export function isStage5Levels1To3Completed(progress?: Stage5Progress): boolean {
  if (!progress) return false;
  return ([1, 2, 3] as Stage5RoadmapLevelNumber[]).every((l) =>
    isStage5LevelCompleted(l, progress)
  );
}

export function isStage5Completed(progress?: Stage5Progress): boolean {
  if (!progress) return false;
  return Array.from({ length: 19 }, (_, i) => (i + 1) as Stage5RoadmapLevelNumber).every((l) =>
    isStage5LevelCompleted(l, progress)
  );
}

const STAGE6_VOWEL_ORDER: Stage6VowelId[] = ['ff', 'll', 'ss', 'zz', 'ck'];
export const STAGE6_TOTAL_WORDS = 20;

export function defaultStage6WordLearningProgress(): Stage6WordLearningProgress {
  return {
    completedGroups: [],
    groups: {},
  };
}

export function defaultStage6Progress(): Stage6Progress {
  return {
    completedPatterns: [],
    graphemes: {},
    wordLearning: defaultStage6WordLearningProgress(),
    level1Completed: false,
    exploredWords: [],
    level2Completed: false,
  };
}

export function migrateStage6Progress(s6?: Stage6Progress): Stage6Progress {
  const base = defaultStage6Progress();
  if (!s6) return base;
  const completedPatterns = (s6.completedPatterns ?? []).filter((v) =>
    STAGE6_VOWEL_ORDER.includes(v)
  );
  return {
    ...base,
    ...s6,
    completedPatterns,
    wordLearning: {
      ...defaultStage6WordLearningProgress(),
      ...(s6.wordLearning ?? {}),
    },
  };
}

export function isStage6GroupPracticeComplete(
  practice?: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>>
): boolean {
  if (!practice) return false;
  return (
    Boolean(practice.listenAndTap?.completed) &&
    Boolean(practice.missingLetter?.completed)
  );
}

export function isStage6LevelCompleted(
  level: Stage6RoadmapLevelNumber,
  progress?: Stage6Progress
): boolean {
  if (!progress) return false;
  const graphemes = progress.graphemes ?? {};
  if (level === 1) {
    return STAGE6_VOWEL_ORDER.every((g) => Boolean(graphemes[g]?.meetCompleted));
  }
  if (level === 2) {
    return STAGE6_VOWEL_ORDER.every((g) => Boolean(graphemes[g]?.drawCompleted));
  }
  if (level >= 3 && level <= 12) {
    const desc = getStage6WordLevelDescriptor(level);
    if (!desc) return false;
    const gProg = progress.wordLearning?.groups?.[desc.groupId];
    const legacyGroupDone =
      Boolean(gProg?.completed) ||
      Boolean(progress.wordLearning?.completedGroups?.includes(desc.groupId));
    if (desc.kind === 'blending') {
      return Boolean(gProg?.lessonCompleted) || legacyGroupDone;
    }
    return isStage6GroupPracticeComplete(gProg?.practice) || legacyGroupDone;
  }
  if (level === 13) return Boolean(progress.level13Completed);
  if (level === 14) return Boolean(progress.level14Completed);
  if (level === 15) return Boolean(progress.pictureRecognition?.completed);
  if (level === 16) return Boolean(progress.revisionCompleted);
  if (level === 17) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage6LevelUnlocked(
  level: Stage6RoadmapLevelNumber,
  s6Progress?: Stage6Progress,
  s5Progress?: Stage5Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage5Completed(s5Progress);
  return isStage6LevelCompleted((level - 1) as Stage6RoadmapLevelNumber, s6Progress);
}

export function isStage6Completed(progress?: Stage6Progress): boolean {
  if (!progress) return false;
  return Array.from({ length: 17 }, (_, i) => (i + 1) as Stage6RoadmapLevelNumber).every((l) =>
    isStage6LevelCompleted(l, progress)
  );
}

export const STAGE7_TOTAL_WORDS = 47;

export function defaultStage7WordLearningProgress(): Stage7WordLearningProgress {
  return {
    groups: {},
  };
}

const EMPTY_STAGE7_ACT: Stage2PracticeActivityProgress = {
  completed: false,
  score: 0,
  correctCount: 0,
  firstAttemptCount: 0,
  retries: 0,
  timeSpentMs: 0,
  questions: {},
};

export function defaultStage7Progress(): Stage7Progress {
  return {
    completedPatterns: [],
    level1Completed: false,
    exploredWords: [],
    level2Completed: false,
    wordLearning: defaultStage7WordLearningProgress(),
    pictureRecognition: { ...EMPTY_STAGE7_ACT, questions: {} },
    level24Completed: false,
    level25Completed: false,
    masteryCompleted: false,
    weakWords: [],
  };
}

export function migrateStage7Progress(raw?: Stage7Progress): Stage7Progress {
  const base = defaultStage7Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    // Do not auto-complete new Blend Builders Level 1/2 from legacy vowel-adventure saves
    completedPatterns: [],
    wordLearning: raw.wordLearning ?? base.wordLearning,
    pictureRecognition: raw.pictureRecognition ?? base.pictureRecognition,
    weakWords: raw.weakWords ?? [],
  };
}

export function isStage7LevelCompleted(
  level: Stage7RoadmapLevelNumber,
  progress?: Stage7Progress
): boolean {
  if (!progress) return false;
  if (level === 1) return Boolean(progress.level1Completed);
  if (level === 2) return Boolean(progress.level2Completed);
  if (level >= 3 && level <= 22) {
    const idx = level - 3;
    const groupId = (Math.floor(idx / 2) + 1) as Stage7WordGroupId;
    const isMeet = idx % 2 === 0;
    const gProg = progress.wordLearning?.groups?.[groupId];
    if (isMeet) return Boolean(gProg?.completed);
    return Boolean(
      gProg?.practice?.listenAndTap?.completed && gProg?.practice?.missingLetter?.completed
    );
  }
  if (level === 23) return Boolean(progress.pictureRecognition?.completed);
  if (level === 24) return Boolean(progress.level24Completed);
  if (level === 25) return Boolean(progress.level25Completed);
  if (level === 26) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage7LevelUnlocked(
  level: Stage7RoadmapLevelNumber,
  s7Progress?: Stage7Progress,
  s6Progress?: Stage6Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage6Completed(s6Progress);
  return isStage7LevelCompleted((level - 1) as Stage7RoadmapLevelNumber, s7Progress);
}

export function isStage7Completed(progress?: Stage7Progress): boolean {
  if (!progress) return false;
  return Array.from({ length: 26 }, (_, i) => (i + 1) as Stage7RoadmapLevelNumber).every((l) =>
    isStage7LevelCompleted(l, progress)
  );
}

export const STAGE8_TOTAL_WORDS = 44;
const STAGE8_GRAPHEME_ORDER: Stage8PatternId[] = ['sh', 'ch', 'th', 'ng', 'nk', 'wh'];

export function defaultStage8WordLearningProgress(): Stage8WordLearningProgress {
  return { groups: {} };
}

export function defaultStage8Progress(): Stage8Progress {
  return {
    graphemes: {},
    wordLearning: defaultStage8WordLearningProgress(),
    pictureRecognition: { ...EMPTY_STAGE7_ACT, questions: {} },
    level16Completed: false,
    level17Completed: false,
    level18Completed: false,
    level19Completed: false,
    level20Completed: false,
    masteryCompleted: false,
    weakWords: [],
    lessonCompleted: false,
    exploredWords: [],
    level2Completed: false,
  };
}

export function migrateStage8Progress(raw?: Stage8Progress): Stage8Progress {
  const base = defaultStage8Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    graphemes: raw.graphemes ?? {},
    wordLearning: raw.wordLearning ?? base.wordLearning,
    pictureRecognition: raw.pictureRecognition ?? base.pictureRecognition,
    weakWords: raw.weakWords ?? [],
  };
}

export function isStage8LevelCompleted(
  level: Stage8RoadmapLevelNumber,
  progress?: Stage8Progress
): boolean {
  if (!progress) return false;
  if (level === 1) {
    return STAGE8_GRAPHEME_ORDER.every((g) => Boolean(progress.graphemes?.[g]?.meetCompleted));
  }
  if (level === 2) {
    return STAGE8_GRAPHEME_ORDER.every((g) => Boolean(progress.graphemes?.[g]?.drawCompleted));
  }
  if (level >= 3 && level <= 14) {
    const idx = level - 3;
    const groupId = (Math.floor(idx / 2) + 1) as Stage8WordGroupId;
    const isMeet = idx % 2 === 0;
    const gProg = progress.wordLearning?.groups?.[groupId];
    if (isMeet) return Boolean(gProg?.completed);
    return Boolean(
      gProg?.practice?.listenAndTap?.completed && gProg?.practice?.missingLetter?.completed
    );
  }
  if (level === 15) return Boolean(progress.pictureRecognition?.completed);
  if (level === 16) return Boolean(progress.level16Completed);
  if (level === 17) return Boolean(progress.level17Completed);
  if (level === 18) return Boolean(progress.level18Completed);
  if (level === 19) return Boolean(progress.level19Completed);
  if (level === 20) return Boolean(progress.level20Completed);
  if (level === 21) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage8LevelUnlocked(
  level: Stage8RoadmapLevelNumber,
  s8Progress?: Stage8Progress,
  s7Progress?: Stage7Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage7Completed(s7Progress);
  return isStage8LevelCompleted((level - 1) as Stage8RoadmapLevelNumber, s8Progress);
}

export function isStage8Completed(s8Progress?: Stage8Progress): boolean {
  if (!s8Progress) return false;
  return Array.from({ length: 21 }, (_, i) => (i + 1) as Stage8RoadmapLevelNumber).every((lvl) =>
    isStage8LevelCompleted(lvl, s8Progress)
  );
}

export const STAGE9_TOTAL_WORDS = 35;
const STAGE9_GRAPHEME_ORDER: Stage9GraphemeId[] = ['ai', 'ee', 'igh', 'oa', 'oo'];

export function defaultStage9WordLearningProgress(): Stage9WordLearningProgress {
  return { groups: {} };
}

export function defaultStage9Progress(): Stage9Progress {
  return {
    graphemes: {},
    wordLearning: defaultStage9WordLearningProgress(),
    pictureRecognition: { ...EMPTY_STAGE7_ACT, questions: {} },
    level16Completed: false,
    level17Completed: false,
    level18Completed: false,
    masteryCompleted: false,
    weakWords: [],
    lessonCompleted: false,
    exploredWords: [],
    level2Completed: false,
    wordSearch: {
      completedLevels: [],
      foundWordsByLevel: {},
      starsByLevel: {},
      totalScore: 0,
    },
  };
}

export function migrateStage9Progress(raw?: Stage9Progress): Stage9Progress {
  const base = defaultStage9Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    graphemes: raw.graphemes ?? {},
    wordLearning: raw.wordLearning ?? base.wordLearning,
    pictureRecognition: raw.pictureRecognition ?? base.pictureRecognition,
    weakWords: raw.weakWords ?? [],
    wordSearch: raw.wordSearch ?? base.wordSearch,
  };
}

export function defaultReadingAdventuresProgress(): ReadingAdventuresProgress {
  return {
    completedIds: [],
    quizScores: {},
    totalPoints: 0,
  };
}

export function defaultSongsProgress(): SongsProgress {
  return {
    completedSongIds: [],
    playCounts: {},
  };
}

export function isStage9LevelCompleted(
  level: Stage9RoadmapLevelNumber,
  progress?: Stage9Progress
): boolean {
  if (!progress) return false;
  if (level === 1) {
    return STAGE9_GRAPHEME_ORDER.every((g) => Boolean(progress.graphemes?.[g]?.meetCompleted));
  }
  if (level === 2) {
    return STAGE9_GRAPHEME_ORDER.every((g) => Boolean(progress.graphemes?.[g]?.drawCompleted));
  }
  if (level >= 3 && level <= 14) {
    const idx = level - 3;
    const groupId = (Math.floor(idx / 2) + 1) as Stage9WordGroupId;
    const isMeet = idx % 2 === 0;
    const gProg = progress.wordLearning?.groups?.[groupId];
    if (isMeet) return Boolean(gProg?.completed);
    return Boolean(
      gProg?.practice?.listenAndTap?.completed && gProg?.practice?.missingLetter?.completed
    );
  }
  if (level === 15) return Boolean(progress.pictureRecognition?.completed);
  if (level === 16) return Boolean(progress.level16Completed);
  if (level === 17) return Boolean(progress.level17Completed);
  if (level === 18) return Boolean(progress.level18Completed);
  if (level === 19) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage9LevelUnlocked(
  level: Stage9RoadmapLevelNumber,
  s9Progress?: Stage9Progress,
  s8Progress?: Stage8Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage8Completed(s8Progress);
  return isStage9LevelCompleted((level - 1) as Stage9RoadmapLevelNumber, s9Progress);
}

export function isStage9Completed(s9Progress?: Stage9Progress): boolean {
  if (!s9Progress) return false;
  return Array.from({ length: 19 }, (_, i) => (i + 1) as Stage9RoadmapLevelNumber).every((lvl) =>
    isStage9LevelCompleted(lvl, s9Progress)
  );
}

export const STAGE10_TOTAL_WORDS = 50;
const STAGE10_GRAPHEME_ORDER: Stage10GraphemeId[] = [
  'ar', 'or', 'ur', 'er', 'ow', 'oi', 'ear', 'air', 'ure',
];

export function defaultStage10WordLearningProgress(): Stage10WordLearningProgress {
  return { groups: {} };
}

export function defaultStage10Progress(): Stage10Progress {
  return {
    graphemes: {},
    wordLearning: defaultStage10WordLearningProgress(),
    pictureRecognition: { ...EMPTY_STAGE7_ACT, questions: {} },
    level22Completed: false,
    level23Completed: false,
    level24Completed: false,
    masteryCompleted: false,
    weakWords: [],
  };
}

export function migrateStage10Progress(raw?: Stage10Progress): Stage10Progress {
  const base = defaultStage10Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    graphemes: raw.graphemes ?? {},
    wordLearning: raw.wordLearning ?? base.wordLearning,
    pictureRecognition: raw.pictureRecognition ?? base.pictureRecognition,
    weakWords: raw.weakWords ?? [],
  };
}

export function isStage10LevelCompleted(
  level: Stage10RoadmapLevelNumber,
  progress?: Stage10Progress
): boolean {
  if (!progress) return false;
  if (level === 1) {
    return STAGE10_GRAPHEME_ORDER.every((g) => Boolean(progress.graphemes?.[g]?.meetCompleted));
  }
  if (level === 2) {
    return STAGE10_GRAPHEME_ORDER.every((g) => Boolean(progress.graphemes?.[g]?.drawCompleted));
  }
  if (level >= 3 && level <= 20) {
    const idx = level - 3;
    const groupId = (Math.floor(idx / 2) + 1) as Stage10WordGroupId;
    const isMeet = idx % 2 === 0;
    const gProg = progress.wordLearning?.groups?.[groupId];
    if (isMeet) return Boolean(gProg?.completed);
    return Boolean(
      gProg?.practice?.listenAndTap?.completed && gProg?.practice?.missingLetter?.completed
    );
  }
  if (level === 21) return Boolean(progress.pictureRecognition?.completed);
  if (level === 22) return Boolean(progress.level22Completed);
  if (level === 23) return Boolean(progress.level23Completed);
  if (level === 24) return Boolean(progress.level24Completed);
  if (level === 25) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage10LevelUnlocked(
  level: Stage10RoadmapLevelNumber,
  s10Progress?: Stage10Progress,
  s9Progress?: Stage9Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage9Completed(s9Progress);
  return isStage10LevelCompleted((level - 1) as Stage10RoadmapLevelNumber, s10Progress);
}

export function isStage10Completed(s10Progress?: Stage10Progress): boolean {
  if (!s10Progress) return false;
  return Array.from({ length: 25 }, (_, i) => (i + 1) as Stage10RoadmapLevelNumber).every((lvl) =>
    isStage10LevelCompleted(lvl, s10Progress)
  );
}

const STAGE11_TRACING_IDS = ['A-E', 'E-E', 'I-E', 'O-E', 'U-E'];

export function defaultStage11WordLearningProgress(): Stage11WordLearningProgress {
  return { groups: {} };
}

export function defaultStage11Progress(): Stage11Progress {
  return {
    exploredContrastPairs: [],
    exploredSplitDigraphs: [],
    tracing: {},
    wordLearning: defaultStage11WordLearningProgress(),
    pictureRecognition: { ...EMPTY_STAGE7_ACT, questions: {} },
    level1Completed: false,
    level2Completed: false,
    level3Completed: false,
    level18Completed: false,
    level20Completed: false,
    masteryCompleted: false,
    weakWords: [],
  };
}

export function migrateStage11Progress(raw?: Stage11Progress): Stage11Progress {
  const base = defaultStage11Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    exploredContrastPairs: raw.exploredContrastPairs ?? [],
    exploredSplitDigraphs: raw.exploredSplitDigraphs ?? [],
    tracing: raw.tracing ?? {},
    wordLearning: raw.wordLearning ?? base.wordLearning,
    pictureRecognition: raw.pictureRecognition ?? base.pictureRecognition,
    weakWords: raw.weakWords ?? [],
  };
}

export function isStage11LevelCompleted(
  level: Stage11RoadmapLevelNumber,
  progress?: Stage11Progress
): boolean {
  if (!progress) return false;
  if (level === 1) return Boolean(progress.level1Completed);
  if (level === 2) return Boolean(progress.level2Completed);
  if (level === 3) {
    return (
      Boolean(progress.level3Completed) ||
      STAGE11_TRACING_IDS.every((id) => Boolean(progress.tracing?.[id]?.drawCompleted))
    );
  }
  if (level >= 4 && level <= 17) {
    const idx = level - 4;
    const groupId = (Math.floor(idx / 2) + 1) as Stage11WordGroupId;
    const isMeet = idx % 2 === 0;
    const gProg = progress.wordLearning?.groups?.[groupId];
    if (isMeet) return Boolean(gProg?.completed);
    return Boolean(
      gProg?.practice?.listenAndTap?.completed && gProg?.practice?.missingLetter?.completed
    );
  }
  if (level === 18) return Boolean(progress.level18Completed);
  if (level === 19) return Boolean(progress.pictureRecognition?.completed);
  if (level === 20) return Boolean(progress.level20Completed);
  if (level === 21) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage11LevelUnlocked(
  level: Stage11RoadmapLevelNumber,
  s11Progress?: Stage11Progress,
  s10Progress?: Stage10Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage10Completed(s10Progress);
  return isStage11LevelCompleted((level - 1) as Stage11RoadmapLevelNumber, s11Progress);
}

export function isStage11Completed(s11Progress?: Stage11Progress): boolean {
  if (!s11Progress) return false;
  return Array.from({ length: 21 }, (_, i) => (i + 1) as Stage11RoadmapLevelNumber).every((lvl) =>
    isStage11LevelCompleted(lvl, s11Progress)
  );
}

export function defaultStage12WordLearningProgress(): Stage12WordLearningProgress {
  return { groups: {} };
}

export function defaultStage12Progress(): Stage12Progress {
  return {
    exploredSounds: [],
    wordLearning: defaultStage12WordLearningProgress(),
    pictureRecognition: { ...EMPTY_STAGE7_ACT, questions: {} },
    level1Completed: false,
    level2Completed: false,
    level26Completed: false,
    masteryCompleted: false,
    weakWords: [],
  };
}

export function migrateStage12Progress(raw?: Stage12Progress): Stage12Progress {
  const base = defaultStage12Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    exploredSounds: raw.exploredSounds ?? [],
    wordLearning: raw.wordLearning ?? base.wordLearning,
    pictureRecognition: raw.pictureRecognition ?? base.pictureRecognition,
    weakWords: raw.weakWords ?? [],
  };
}

export function isStage12LevelCompleted(
  level: Stage12RoadmapLevelNumber,
  progress?: Stage12Progress
): boolean {
  if (!progress) return false;
  if (level === 1) return Boolean(progress.level1Completed);
  if (level === 2) return Boolean(progress.level2Completed);
  if (level >= 3 && level <= 24) {
    const idx = level - 3;
    const groupId = (Math.floor(idx / 2) + 1) as Stage12WordGroupId;
    const isMeet = idx % 2 === 0;
    const gProg = progress.wordLearning?.groups?.[groupId];
    if (isMeet) return Boolean(gProg?.completed);
    return Boolean(
      gProg?.practice?.listenAndTap?.completed && gProg?.practice?.missingLetter?.completed
    );
  }
  if (level === 25) return Boolean(progress.pictureRecognition?.completed);
  if (level === 26) return Boolean(progress.level26Completed);
  if (level === 27) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage12LevelUnlocked(
  level: Stage12RoadmapLevelNumber,
  s12Progress?: Stage12Progress,
  s11Progress?: Stage11Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage11Completed(s11Progress);
  return isStage12LevelCompleted((level - 1) as Stage12RoadmapLevelNumber, s12Progress);
}

export function isStage12Completed(s12Progress?: Stage12Progress): boolean {
  if (!s12Progress) return false;
  return Array.from({ length: 27 }, (_, i) => (i + 1) as Stage12RoadmapLevelNumber).every((lvl) =>
    isStage12LevelCompleted(lvl, s12Progress)
  );
}

export function defaultStage13WordLearningProgress(): Stage13WordLearningProgress {
  return { groups: {} };
}

export function defaultStage13Progress(): Stage13Progress {
  return {
    exploredSounds: [],
    wordLearning: defaultStage13WordLearningProgress(),
    pictureRecognition: { ...EMPTY_STAGE7_ACT, questions: {} },
    level1Completed: false,
    level2Completed: false,
    level28Completed: false,
    masteryCompleted: false,
    weakWords: [],
  };
}

export function migrateStage13Progress(raw?: Stage13Progress): Stage13Progress {
  const base = defaultStage13Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    exploredSounds: raw.exploredSounds ?? [],
    wordLearning: raw.wordLearning ?? base.wordLearning,
    pictureRecognition: raw.pictureRecognition ?? base.pictureRecognition,
    weakWords: raw.weakWords ?? [],
  };
}

export function isStage13LevelCompleted(
  level: Stage13RoadmapLevelNumber,
  progress?: Stage13Progress
): boolean {
  if (!progress) return false;
  if (level === 1) return Boolean(progress.level1Completed);
  if (level === 2) return Boolean(progress.level2Completed);
  if (level >= 3 && level <= 26) {
    const idx = level - 3;
    const groupId = (Math.floor(idx / 2) + 1) as Stage13WordGroupId;
    const isMeet = idx % 2 === 0;
    const gProg = progress.wordLearning?.groups?.[groupId];
    if (isMeet) return Boolean(gProg?.completed);
    return Boolean(
      gProg?.practice?.listenAndTap?.completed && gProg?.practice?.missingLetter?.completed
    );
  }
  if (level === 27) return Boolean(progress.pictureRecognition?.completed);
  if (level === 28) return Boolean(progress.level28Completed);
  if (level === 29) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage13LevelUnlocked(
  level: Stage13RoadmapLevelNumber,
  s13Progress?: Stage13Progress,
  s12Progress?: Stage12Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage12Completed(s12Progress);
  return isStage13LevelCompleted((level - 1) as Stage13RoadmapLevelNumber, s13Progress);
}

export function isStage13Completed(s13Progress?: Stage13Progress): boolean {
  if (!s13Progress) return false;
  return Array.from({ length: 29 }, (_, i) => (i + 1) as Stage13RoadmapLevelNumber).every((lvl) =>
    isStage13LevelCompleted(lvl, s13Progress)
  );
}

export function defaultStage14Progress(): Stage14Progress {
  return {
    completedLevels: [],
    pictureRecognition: { ...EMPTY_STAGE7_ACT, questions: {} },
    masteryCompleted: false,
    weakWords: [],
  };
}

export function migrateStage14Progress(raw?: Stage14Progress): Stage14Progress {
  const base = defaultStage14Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    completedLevels: raw.completedLevels ?? [],
    pictureRecognition: raw.pictureRecognition ?? base.pictureRecognition,
    weakWords: raw.weakWords ?? [],
  };
}

export function isStage14LevelCompleted(
  level: Stage14RoadmapLevelNumber,
  progress?: Stage14Progress
): boolean {
  if (!progress) return false;
  if (level === 27) {
    return Boolean(
      progress.pictureRecognition?.completed || progress.completedLevels?.includes(27)
    );
  }
  if (level === 30) {
    return Boolean(progress.masteryCompleted || progress.completedLevels?.includes(30));
  }
  return Boolean(progress.completedLevels?.includes(level));
}

export function isStage14LevelUnlocked(
  level: Stage14RoadmapLevelNumber,
  s14Progress?: Stage14Progress,
  s13Progress?: Stage13Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage13Completed(s13Progress);
  return isStage14LevelCompleted((level - 1) as Stage14RoadmapLevelNumber, s14Progress);
}

export function isStage14Completed(s14Progress?: Stage14Progress): boolean {
  if (!s14Progress) return false;
  return Array.from({ length: 30 }, (_, i) => (i + 1) as Stage14RoadmapLevelNumber).every((lvl) =>
    isStage14LevelCompleted(lvl, s14Progress)
  );
}

export const STAGE15_REVISION_INTERVAL_DAYS = [0, 1, 3, 7, 14] as const;

export function computeNextRevisionRecord(
  prev: Stage15WordRevisionRecord | undefined,
  word: string,
  correct: boolean,
  nowMs = Date.now(),
  initialIntroduce = false
): Stage15WordRevisionRecord {
  const cleanWord = word.trim().toUpperCase();
  if (initialIntroduce && prev) {
    return prev;
  }
  const nowIso = new Date(nowMs).toISOString();
  if (initialIntroduce && !prev) {
    return {
      word: cleanWord,
      status: 'learning',
      intervalStage: 0,
      correctStreak: 0,
      wrongCount: 0,
      lastReviewedAt: nowIso,
      nextReviewAt: nowIso,
    };
  }
  if (!correct) {
    return {
      word: cleanWord,
      status: 'need-practice',
      intervalStage: 0,
      correctStreak: 0,
      wrongCount: (prev?.wrongCount ?? 0) + 1,
      lastReviewedAt: nowIso,
      nextReviewAt: nowIso,
    };
  }
  const nextStreak = (prev?.correctStreak ?? 0) + 1;
  const nextStage = Math.min(
    4,
    prev ? prev.intervalStage + 1 : 1
  ) as 0 | 1 | 2 | 3 | 4;
  const days = STAGE15_REVISION_INTERVAL_DAYS[nextStage];
  const nextReviewIso = new Date(nowMs + days * 86_400_000).toISOString();
  return {
    word: cleanWord,
    status: nextStreak >= 3 ? 'mastered' : 'learning',
    intervalStage: nextStage,
    correctStreak: nextStreak,
    wrongCount: prev?.wrongCount ?? 0,
    lastReviewedAt: nowIso,
    nextReviewAt: nextReviewIso,
  };
}

export function isWordDueForRevision(
  rec?: Stage15WordRevisionRecord,
  nowMs = Date.now()
): boolean {
  if (!rec) return false;
  if (rec.status === 'need-practice') return true;
  const dueMs = Date.parse(rec.nextReviewAt);
  return Number.isNaN(dueMs) ? true : nowMs >= dueMs;
}

export function defaultStage15Progress(): Stage15Progress {
  return {
    completedLevels: [],
    wordRevisions: {},
    masteryCompleted: false,
    weakWords: [],
  };
}

export function migrateStage15Progress(raw?: Stage15Progress): Stage15Progress {
  const base = defaultStage15Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    completedLevels: raw.completedLevels ?? [],
    wordRevisions: raw.wordRevisions ?? {},
    weakWords: raw.weakWords ?? [],
  };
}

export function isStage15LevelCompleted(
  level: Stage15RoadmapLevelNumber,
  progress?: Stage15Progress
): boolean {
  if (!progress) return false;
  if (level === 26) {
    return Boolean(progress.masteryCompleted || progress.completedLevels?.includes(26));
  }
  return Boolean(progress.completedLevels?.includes(level));
}

export function isStage15LevelUnlocked(
  level: Stage15RoadmapLevelNumber,
  s15Progress?: Stage15Progress,
  s14Progress?: Stage14Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage14Completed(s14Progress);
  return isStage15LevelCompleted((level - 1) as Stage15RoadmapLevelNumber, s15Progress);
}

export function isStage15Completed(s15Progress?: Stage15Progress): boolean {
  if (!s15Progress) return false;
  return Array.from({ length: 26 }, (_, i) => (i + 1) as Stage15RoadmapLevelNumber).every((lvl) =>
    isStage15LevelCompleted(lvl, s15Progress)
  );
}

export function defaultStage16Progress(): Stage16Progress {
  return {
    completedLevels: [],
    masteryCompleted: false,
    weakWords: [],
  };
}

export function migrateStage16Progress(raw?: Stage16Progress): Stage16Progress {
  const base = defaultStage16Progress();
  if (!raw) return base;
  return {
    ...base,
    ...raw,
    completedLevels: raw.completedLevels ?? [],
    weakWords: raw.weakWords ?? [],
  };
}

export function isStage16LevelCompleted(
  level: Stage16RoadmapLevelNumber,
  progress?: Stage16Progress
): boolean {
  if (!progress) return false;
  if (level === 30) {
    return Boolean(progress.masteryCompleted || progress.completedLevels?.includes(30));
  }
  return Boolean(progress.completedLevels?.includes(level));
}

export function isStage16LevelUnlocked(
  level: Stage16RoadmapLevelNumber,
  s16Progress?: Stage16Progress,
  s15Progress?: Stage15Progress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage15Completed(s15Progress);
  return isStage16LevelCompleted((level - 1) as Stage16RoadmapLevelNumber, s16Progress);
}

export function isStage16Completed(s16Progress?: Stage16Progress): boolean {
  if (!s16Progress) return false;
  return Array.from({ length: 30 }, (_, i) => (i + 1) as Stage16RoadmapLevelNumber).every((lvl) =>
    isStage16LevelCompleted(lvl, s16Progress)
  );
}

export function defaultStage3WordLearningProgress(): Stage3WordLearningProgress {
  return {
    completedGroups: [],
    groups: {},
  };
}

export function defaultStage3Progress(): Stage3AlphabetProgress {
  return {
    currentLetter: 'c',
    completedLetters: [],
    letters: {},
    wordLearning: defaultStage3WordLearningProgress(),
  };
}

export function isStage3GroupPracticeComplete(
  _groupId: Stage3WordGroupId,
  practice?: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>>
): boolean {
  if (!practice) return false;
  return (
    Boolean(practice.listenAndTap?.completed) &&
    Boolean(practice.missingLetter?.completed)
  );
}

export function isStage3LevelCompleted(
  level: Stage3RoadmapLevelNumber,
  progress?: Stage3AlphabetProgress
): boolean {
  if (!progress) return false;
  const letters = progress.letters ?? {};
  if (level === 1) return STAGE3_LETTER_ORDER.every((l) => Boolean(letters[l]?.meetCompleted));
  if (level === 2) return STAGE3_LETTER_ORDER.every((l) => Boolean(letters[l]?.drawCompleted));
  if (level >= 3 && level <= 14) {
    const desc = getStage3WordLevelDescriptor(level);
    if (!desc) return false;
    const gProg = progress.wordLearning?.groups?.[desc.groupId];
    const legacyGroupDone =
      Boolean(gProg?.completed) ||
      Boolean(progress.wordLearning?.completedGroups?.includes(desc.groupId));
    if (desc.kind === 'blending') {
      return Boolean(gProg?.lessonCompleted) || legacyGroupDone;
    }
    return isStage3GroupPracticeComplete(desc.groupId, gProg?.practice) || legacyGroupDone;
  }
  if (level === 15) return Boolean(progress.imageChallenge?.completed);
  if (level === 16) return Boolean(progress.revisionCompleted);
  if (level === 17) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage3LevelUnlocked(
  level: Stage3RoadmapLevelNumber,
  s3Progress?: Stage3AlphabetProgress,
  s2Progress?: Stage2AlphabetProgress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) return isStage2LevelCompleted(17, s2Progress);
  return isStage3LevelCompleted((level - 1) as Stage3RoadmapLevelNumber, s3Progress);
}

export function isStage3Completed(progress?: Stage3AlphabetProgress): boolean {
  if (!progress) return false;
  return Array.from({ length: 17 }, (_, i) => (i + 1) as Stage3RoadmapLevelNumber).every((l) =>
    isStage3LevelCompleted(l, progress)
  );
}

export function isStage3Unlocked(
  s2Progress?: Stage2AlphabetProgress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  return isStage2LevelCompleted(17, s2Progress);
}

export function isStage2WordLearningUnlocked(
  progress?: Stage2AlphabetProgress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  const done = progress?.completedLetters ?? [];
  return STAGE2_LETTER_ORDER.every((l) => done.includes(l));
}

export function isStage2GroupPracticeComplete(
  _groupId: Stage2WordGroupId,
  practice?: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>>
): boolean {
  if (!practice) return false;
  return (
    Boolean(practice.listenAndTap?.completed) &&
    Boolean(practice.missingLetter?.completed)
  );
}

export type Stage2RoadmapLevelNumber =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  | 11 | 12 | 13 | 14 | 15 | 16 | 17;

export function isStage2LevelCompleted(
  level: Stage2RoadmapLevelNumber,
  progress?: Stage2AlphabetProgress
): boolean {
  if (!progress) return false;
  const letters = progress.letters ?? {};
  if (level === 1) return STAGE2_LETTER_ORDER.every((l) => Boolean(letters[l]?.meetCompleted));
  if (level === 2) return STAGE2_LETTER_ORDER.every((l) => Boolean(letters[l]?.drawCompleted));
  if (level >= 3 && level <= 14) {
    const desc = getStage2WordLevelDescriptor(level);
    if (!desc) return false;
    const gProg = progress.wordLearning?.groups?.[desc.groupId];
    const legacyGroupDone =
      Boolean(gProg?.completed) ||
      Boolean(progress.wordLearning?.completedGroups?.includes(desc.groupId));
    if (desc.kind === 'blending') {
      return Boolean(gProg?.lessonCompleted) || legacyGroupDone;
    }
    return isStage2GroupPracticeComplete(desc.groupId, gProg?.practice) || legacyGroupDone;
  }
  if (level === 15) return Boolean(progress.pictureAssessment?.completed);
  if (level === 16) return Boolean(progress.revisionCompleted);
  if (level === 17) return Boolean(progress.masteryCompleted);
  return false;
}

export function isStage2LevelUnlocked(
  level: Stage2RoadmapLevelNumber,
  progress?: Stage2AlphabetProgress,
  satpinCompletedSteps: readonly string[] = [],
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (level === 1) {
    return (
      isSatpinStageCompleted(satpinCompletedSteps) ||
      Boolean(
        progress &&
          STAGE2_LETTER_ORDER.some(
            (l) => Boolean(progress.letters?.[l]?.meetCompleted) || progress.completedLetters?.includes(l)
          )
      )
    );
  }
  return isStage2LevelCompleted((level - 1) as Stage2RoadmapLevelNumber, progress);
}

export function isStage2WordGroupUnlocked(
  groupId: Stage2WordGroupId,
  progress?: Stage2AlphabetProgress,
  unlockAll = false
): boolean {
  if (unlockAll) return true;
  if (!isStage2WordLearningUnlocked(progress, false)) return false;
  if (groupId === 1) return true;
  const completedGroups = progress?.wordLearning?.completedGroups ?? [];
  return completedGroups.includes((groupId - 1) as Stage2WordGroupId);
}

const todayISO = () => new Date().toISOString().slice(0, 10);

function normalizeDailyQuest(q?: DailyQuestState): DailyQuestState {
  const today = todayISO();
  if (!q || q.date !== today) {
    return { date: today, completedCount: 0, targetCount: 3, claimed: false };
  }
  return q;
}

function createStarterProfile(name: string, ageGroup: AgeGroup, avatar: AvatarConfig): LearnerProfile {
  return {
    id: `learner-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim() || 'Explorer',
    ageGroup,
    avatar,
    xp: 20,
    coins: 25,
    streakDays: 1,
    lastActiveDate: todayISO(),
    currentUnit: 1,
    unlockedMaxUnit: 1,
    unlockedStages: [1],
    unitProgress: {},
    stageAssessments: {},
    earnedBadges: [],
    ownedShopItems: [],
    skillStats: {
      listening: { correct: 0, attempts: 0 },
      sounds: { correct: 0, attempts: 0 },
      blending: { correct: 0, attempts: 0 },
      reading: { correct: 0, attempts: 0 },
      spelling: { correct: 0, attempts: 0 },
    },
    trickyWordsMastered: [],
    phonemeMastery: {},
    wordsMastered: [],
    activityHistory: [],
    dailyQuest: { date: todayISO(), completedCount: 0, targetCount: 3, claimed: false },
    satpinProgress: defaultSatpinProgress(),
    stage2Progress: defaultStage2Progress(),
    stage3Progress: defaultStage3Progress(),
    stage4Progress: defaultStage4Progress(),
    stage5Progress: defaultStage5Progress(),
    stage6Progress: defaultStage6Progress(),
    stage7Progress: defaultStage7Progress(),
    stage8Progress: defaultStage8Progress(),
    stage9Progress: defaultStage9Progress(),
    stage10Progress: defaultStage10Progress(),
    stage11Progress: defaultStage11Progress(),
    stage12Progress: defaultStage12Progress(),
    stage13Progress: defaultStage13Progress(),
    stage14Progress: defaultStage14Progress(),
    stage15Progress: defaultStage15Progress(),
    stage16Progress: defaultStage16Progress(),
    readingAdventuresProgress: defaultReadingAdventuresProgress(),
    songsProgress: defaultSongsProgress(),
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed && Array.isArray(parsed.profiles)) {
        const defaultSettings: AppSettings = {
          soundEnabled: true,
          sfxEnabled: true,
          volume: 0.9,
          reducedMotion: false,
          unlockAllMode: true,
        };
        return {
          profiles: parsed.profiles.map((p) => ({
            ...p,
            phonemeMastery: p.phonemeMastery ?? {},
            wordsMastered: p.wordsMastered ?? [],
            activityHistory: p.activityHistory ?? [],
            dailyQuest: normalizeDailyQuest(p.dailyQuest),
            satpinProgress: migrateSatpinProgress(p.satpinProgress ?? defaultSatpinProgress()),
            stage2Progress: migrateStage2Progress(p.stage2Progress),
            stage3Progress: migrateStage3Progress(p.stage3Progress),
            stage4Progress: migrateStage4Progress(p.stage4Progress),
            stage5Progress: migrateStage5Progress(p.stage5Progress),
            stage6Progress: migrateStage6Progress(p.stage6Progress),
            stage7Progress: migrateStage7Progress(p.stage7Progress),
            stage8Progress: migrateStage8Progress(p.stage8Progress),
            stage9Progress: migrateStage9Progress(p.stage9Progress),
            stage10Progress: migrateStage10Progress(p.stage10Progress),
            stage11Progress: migrateStage11Progress(p.stage11Progress),
            stage12Progress: migrateStage12Progress(p.stage12Progress),
            stage13Progress: migrateStage13Progress(p.stage13Progress),
            stage14Progress: migrateStage14Progress(p.stage14Progress),
            stage15Progress: migrateStage15Progress(p.stage15Progress),
            stage16Progress: migrateStage16Progress(p.stage16Progress),
            readingAdventuresProgress: {
              ...defaultReadingAdventuresProgress(),
              ...(p.readingAdventuresProgress ?? {}),
            },
            songsProgress: {
              ...defaultSongsProgress(),
              ...(p.songsProgress ?? {}),
            },
          })),
          activeProfileId: parsed.activeProfileId ?? parsed.profiles[0]?.id ?? null,
          settings: { ...defaultSettings, ...(parsed.settings ?? {}), unlockAllMode: true },
        };
      }
    }
  } catch {
    // fallback below
  }
  return {
    profiles: [],
    activeProfileId: null,
    settings: {
      soundEnabled: true,
      sfxEnabled: true,
      volume: 0.9,
      reducedMotion: false,
      unlockAllMode: true,
    },
  };
}

function evaluateEarnedBadges(p: LearnerProfile): string[] {
  const badges = new Set(p.earnedBadges);
  if (p.unitProgress[1]?.mastered) badges.add('first-listener');
  const masteredCount = Object.values(p.unitProgress).filter((u) => u.mastered).length;
  if (masteredCount >= 3) badges.add('letter-master');
  if (masteredCount >= 10) badges.add('word-builder');
  const readCount = Object.values(p.unitProgress).filter((u) => u.completedSteps.includes('read')).length;
  if (readCount >= 5) badges.add('story-reader');
  const threeStarsCount = Object.values(p.unitProgress).filter((u) => u.stars >= 3).length;
  if (threeStarsCount >= 5) badges.add('perfect-star');
  if (p.streakDays >= 3) badges.add('streak-hero');
  for (const s of [1, 2, 3, 4, 5, 6] as StageId[]) {
    if (p.stageAssessments[s]?.completed) badges.add(`stage-${s}-champ`);
  }
  if (p.finalAssessment?.completed) badges.add('reading-superstar');
  return Array.from(badges);
}

export interface AdaptiveItemEvent {
  target: string;
  isCorrect: boolean;
  responseMs: number;
  confusedWith?: string;
  isWord?: boolean;
}

interface AppContextValue {
  profiles: LearnerProfile[];
  activeProfile: LearnerProfile | null;
  settings: AppSettings;
  createProfile: (name: string, ageGroup: AgeGroup, avatar: AvatarConfig) => LearnerProfile;
  selectProfile: (id: string) => void;
  signOutProfile: () => void;
  updateAvatar: (avatar: AvatarConfig) => void;
  toggleSetting: (key: 'soundEnabled' | 'sfxEnabled' | 'reducedMotion' | 'unlockAllMode') => void;
  setVolume: (volume: number) => void;
  isUnitUnlocked: (unitNumber: number) => boolean;
  isStageUnlocked: (stageId: StageId) => boolean;
  setCurrentUnit: (unitNumber: number) => void;
  completeUnitStep: (unitNumber: number, step: UnitStepId, rewardXp?: number, rewardCoins?: number) => void;
  completeUnitMastery: (
    unitNumber: number,
    accuracyPct: number,
    skillKey?: keyof SkillStats
  ) => { starsEarned: number; xpEarned: number; coinsEarned: number; newBadges: string[] };
  recordSkillAttempt: (skill: keyof SkillStats, isCorrect: boolean) => void;
  recordAdaptiveOutcome: (params: {
    activityType: string;
    unitNumber?: number;
    skillKey: keyof SkillStats;
    accuracy: number;
    avgResponseMs: number;
    events: AdaptiveItemEvent[];
  }) => void;
  claimDailyQuest: () => void;
  toggleTrickyWordMastered: (word: string) => void;
  saveStageAssessment: (result: StageAssessmentResult) => string[];
  saveFinalAssessment: (result: FinalAssessmentResult) => string[];
  buyShopItem: (itemId: string, price: number, category: 'hat' | 'glasses' | 'accessory', value: string) => boolean;
  recordSatpinLetter: (letter: string) => void;
  recordSatpinTrace: (letterForm: string) => void;
  recordSatpinWordGroupWord: (entryId: string, word: string) => void;
  completeSatpinWordLesson: (step: 'two-letter' | 'three-letter' | 'four-letter', learnedWords?: string[]) => void;
  completeSatpinOptionalActivity: (activityKey: string, words?: string[]) => void;
  completeSatpinStep: (
    step: SatpinStepId,
    stars?: number,
    newWords?: string[],
    onContinue?: () => void
  ) => void;
  completeStage2Activity: (
    letter: Stage2LetterId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => void;
  recordStage2TraceCase: (letter: Stage2LetterId, caseType: 'upper' | 'lower') => void;
  completeStage3Activity: (
    letter: Stage3LetterId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => void;
  recordStage3TraceCase: (letter: Stage3LetterId, caseType: 'upper' | 'lower') => void;
  recordStage2WordCompleted: (
    groupId: Stage2WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage2PracticeQuestion: (
    groupId: Stage2WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage2PracticeActivity: (
    groupId: Stage2WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage2PictureAssessmentQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage2PictureAssessment: (totalTimeSpentMs: number) => void;
  recordStage2WeakWord: (word: string) => void;
  completeStage2Revision: (words: string[]) => void;
  completeStage2Mastery: (words: string[]) => void;
  recordStage3WordCompleted: (
    groupId: Stage3WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage3PracticeQuestion: (
    groupId: Stage3WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage3PracticeActivity: (
    groupId: Stage3WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage3ImageLearnItem: (itemId: string) => void;
  completeStage3ImageLearn: () => void;
  recordStage3ImageChallengeQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage3ImageChallenge: (totalTimeSpentMs: number) => void;
  recordStage3WeakWord: (word: string) => void;
  completeStage3Revision: (words: string[]) => void;
  completeStage3Mastery: (words: string[]) => void;
  completeStage4Activity: (
    sound: Stage4SoundId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => void;
  recordStage4TraceCase: (sound: Stage4SoundId, caseType: 'upper' | 'lower') => void;
  recordStage4WordCompleted: (
    groupId: Stage4WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage4PracticeQuestion: (
    groupId: Stage4WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage4PracticeActivity: (
    groupId: Stage4WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage4ImageLearnItem: (itemId: string) => void;
  completeStage4ImageLearn: () => void;
  recordStage4ImageChallengeQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage4ImageChallenge: (totalTimeSpentMs: number) => void;
  recordStage4WeakWord: (word: string) => void;
  completeStage4Revision: (words: string[]) => void;
  completeStage4Mastery: (words: string[]) => void;
  recordStage4SentenceRead: (sentenceId: string) => void;
  completeStage4SentenceReading: () => void;
  completeStage4BugPoem: () => void;
  completeStage4PoemReading: () => void;
  completeStage5Sound: (sound: Stage5SoundId, thVariant?: 'unvoiced' | 'voiced') => void;
  recordStage5WordExplored: (word: string) => void;
  completeStage5Level2: (onContinue?: () => void) => void;
  recordStage5WordBuilderQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage5WordBuilder: (totalTimeSpentMs: number) => void;
  recordStage5PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage5PictureRecognition: (totalTimeSpentMs: number) => void;
  completeStage5Poem: (level: 5 | 6 | 7) => void;
  completeStage5Activity: (
    sound: Stage5SoundId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => void;
  recordStage5TraceCase: (sound: Stage5SoundId, caseType: 'upper' | 'lower') => void;
  recordStage5WordCompleted: (
    groupId: Stage5WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage5PracticeQuestion: (
    groupId: Stage5WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage5PracticeActivity: (
    groupId: Stage5WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage5WeakWord: (word: string) => void;
  completeStage5Revision: (words: string[]) => void;
  completeStage5Mastery: (words: string[]) => void;
  completeStage6Pattern: (pattern: Stage6VowelId) => void;
  recordStage6WordExplored: (word: string) => void;
  completeStage6Level2: () => void;
  recordStage6ActivityQuestion: (
    level: 3 | 4 | 5,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage6ActivityLevel: (level: 3 | 4 | 5, totalTimeSpentMs: number) => void;
  completeStage6Poem: (level: 6 | 7 | 8) => void;
  completeStage6Activity: (
    grapheme: Stage6VowelId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => void;
  recordStage6TraceCase: (grapheme: Stage6VowelId, caseType: 'upper' | 'lower') => void;
  recordStage6WordCompleted: (
    groupId: Stage6WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage6PracticeQuestion: (
    groupId: Stage6WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage6PracticeActivity: (
    groupId: Stage6WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage6PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage6PictureRecognition: (totalTimeSpentMs: number) => void;
  recordStage6WeakWord: (word: string) => void;
  completeStage6LevelFlag: (level: 13 | 14 | 16 | 17, words?: string[]) => void;
  completeStage7LevelFlag: (level: 1 | 2 | 24 | 25 | 26, words?: string[]) => void;
  recordStage7WordCompleted: (
    groupId: Stage7WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage7PracticeQuestion: (
    groupId: Stage7WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage7PracticeActivity: (
    groupId: Stage7WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage7PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage7PictureRecognition: (totalTimeSpentMs: number) => void;
  recordStage7WeakWord: (word: string) => void;
  completeStage8Activity: (
    grapheme: Stage8PatternId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => void;
  recordStage8TraceCase: (grapheme: Stage8PatternId, caseType: 'upper' | 'lower') => void;
  recordStage8WordCompleted: (
    groupId: Stage8WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage8PracticeQuestion: (
    groupId: Stage8WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage8PracticeActivity: (
    groupId: Stage8WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage8PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage8PictureRecognition: (totalTimeSpentMs: number) => void;
  recordStage8WeakWord: (word: string) => void;
  completeStage8LevelFlag: (level: 16 | 17 | 18 | 19 | 20 | 21, words?: string[]) => void;
  recordWordConnectWord: (levelId: WordConnectLevelId, word: string, totalWordsInLevel: number) => void;
  completeStage9Activity: (
    grapheme: Stage9GraphemeId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => void;
  recordStage9TraceCase: (grapheme: Stage9GraphemeId, caseType: 'upper' | 'lower') => void;
  recordStage9WordCompleted: (
    groupId: Stage9WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage9PracticeQuestion: (
    groupId: Stage9WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage9PracticeActivity: (
    groupId: Stage9WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage9PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage9PictureRecognition: (totalTimeSpentMs: number) => void;
  recordStage9WeakWord: (word: string) => void;
  completeStage9LevelFlag: (level: 16 | 17 | 18 | 19, words?: string[]) => void;
  recordWordSearchWord: (
    levelId: WordSearchLevelId,
    word: string,
    totalWordsInLevel: number,
    starsOnComplete?: number
  ) => void;
  completeStage10Activity: (
    grapheme: Stage10GraphemeId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => void;
  recordStage10TraceCase: (grapheme: Stage10GraphemeId, caseType: 'upper' | 'lower') => void;
  recordStage10WordCompleted: (
    groupId: Stage10WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage10PracticeQuestion: (
    groupId: Stage10WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage10PracticeActivity: (
    groupId: Stage10WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage10PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage10PictureRecognition: (totalTimeSpentMs: number) => void;
  recordStage10WeakWord: (word: string) => void;
  completeStage10LevelFlag: (level: 22 | 23 | 24 | 25, words?: string[]) => void;
  recordStage11ContrastPairExplored: (pairId: string) => void;
  recordStage11SplitDigraphExplored: (id: string) => void;
  recordStage11TraceCase: (id: string, letterCase: 'upper' | 'lower') => void;
  recordStage11WordCompleted: (
    groupId: Stage11WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage11PracticeQuestion: (
    groupId: Stage11WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage11PracticeActivity: (
    groupId: Stage11WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage11PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage11PictureRecognition: (totalTimeSpentMs: number) => void;
  recordStage11WeakWord: (word: string) => void;
  completeStage11LevelFlag: (level: 1 | 2 | 3 | 18 | 20 | 21, words?: string[]) => void;
  recordStage12SoundExplored: (soundKey: string) => void;
  recordStage12WordCompleted: (
    groupId: Stage12WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage12PracticeQuestion: (
    groupId: Stage12WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage12PracticeActivity: (
    groupId: Stage12WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage12PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage12PictureRecognition: (totalTimeSpentMs: number) => void;
  recordStage12WeakWord: (word: string) => void;
  completeStage12LevelFlag: (level: 1 | 2 | 26 | 27, words?: string[]) => void;
  recordStage13SoundExplored: (soundLabel: string) => void;
  recordStage13WordCompleted: (
    groupId: Stage13WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => void;
  recordStage13PracticeQuestion: (
    groupId: Stage13WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage13PracticeActivity: (
    groupId: Stage13WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => void;
  recordStage13PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage13PictureRecognition: (totalTimeSpentMs: number) => void;
  recordStage13WeakWord: (word: string) => void;
  completeStage13LevelFlag: (level: 1 | 2 | 28 | 29, words?: string[]) => void;
  completeStage14Level: (level: Stage14RoadmapLevelNumber, words?: string[]) => void;
  recordStage14PictureQuestion: (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs?: number
  ) => void;
  completeStage14PictureRecognition: (totalTimeSpentMs: number) => void;
  recordStage14WeakWord: (word: string) => void;
  completeStage15Level: (level: Stage15RoadmapLevelNumber, words?: string[]) => void;
  recordStage15WordRevision: (
    word: string,
    correct: boolean,
    initialIntroduce?: boolean
  ) => void;
  completeStage16Level: (level: Stage16RoadmapLevelNumber, words?: string[]) => void;
  recordReadingAdventureComplete: (materialId: string, score: number) => void;
  recordSongComplete: (songId: string) => void;
  resetActiveProfileProgress: () => void;
  activeCelebration: LevelCelebrationPayload | null;
  triggerLevelCelebration: (payload: LevelCelebrationPayload) => void;
  dismissCelebration: () => void;
}

export interface LevelCelebrationPayload {
  key: string;
  stage?: number;
  level?: number | string;
  xpEarned?: number;
  starsEarned?: number;
  message?: string;
  onContinue?: () => void;
}

export interface LinkedStudentAccount {
  uid: string;
  displayName?: string | null;
  email?: string | null;
  ageGroup?: AgeGroup;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{
  children: React.ReactNode;
  studentAccount?: LinkedStudentAccount | null;
}> = ({ children, studentAccount }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [activeCelebration, setActiveCelebration] = useState<LevelCelebrationPayload | null>(null);
  const lastCelebrationKeyRef = useRef<string | null>(null);
  const pendingContinueRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!studentAccount?.uid) return;
    const linkedId = `edtechra-${studentAccount.uid}`;
    setState((prev) => {
      const existing = prev.profiles.find((p) => p.id === linkedId);
      if (existing) {
        if (prev.activeProfileId === linkedId) return prev;
        return { ...prev, activeProfileId: linkedId };
      }
      const fallbackName =
        studentAccount.displayName?.trim() ||
        studentAccount.email?.split('@')[0]?.trim() ||
        'Explorer';
      const starter = createStarterProfile(
        fallbackName,
        studentAccount.ageGroup ?? '5-7',
        {
          base: 'owl',
          bgColor: '#0F766E',
          hat: 'none',
          glasses: 'none',
          accessory: 'none',
        }
      );
      const linkedProfile: LearnerProfile = {
        ...starter,
        id: linkedId,
      };
      return {
        ...prev,
        profiles: [...prev.profiles, linkedProfile],
        activeProfileId: linkedId,
      };
    });
  }, [studentAccount?.uid, studentAccount?.displayName, studentAccount?.email, studentAccount?.ageGroup]);

  const triggerLevelCelebration = useCallback((payload: LevelCelebrationPayload) => {
    if (lastCelebrationKeyRef.current === payload.key) return;
    lastCelebrationKeyRef.current = payload.key;
    pendingContinueRef.current = payload.onContinue ?? null;
    audioEngine.setCelebrationLock(true);
    setActiveCelebration(payload);
  }, []);

  const dismissCelebration = useCallback(() => {
    const next = pendingContinueRef.current;
    pendingContinueRef.current = null;
    setActiveCelebration(null);
    lastCelebrationKeyRef.current = null;
    audioEngine.setCelebrationLock(false);
    next?.();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    audioEngine.setSettings(state.settings.soundEnabled, state.settings.sfxEnabled, state.settings.volume);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute(
        'data-reduced-motion',
        state.settings.reducedMotion ? 'true' : 'false'
      );
    }
  }, [state.settings.soundEnabled, state.settings.sfxEnabled, state.settings.volume, state.settings.reducedMotion]);

  const activeProfile = state.profiles.find((p) => p.id === state.activeProfileId) ?? null;

  const updateActiveProfile = (updater: (p: LearnerProfile) => LearnerProfile) => {
    setState((prev) => {
      if (!prev.activeProfileId) return prev;
      return {
        ...prev,
        profiles: prev.profiles.map((p) => {
          if (p.id !== prev.activeProfileId) return p;
          const today = todayISO();
          let streak = p.streakDays;
          if (p.lastActiveDate !== today) {
            const diffDays = Math.round(
              (new Date(today).getTime() - new Date(p.lastActiveDate).getTime()) / (1000 * 60 * 60 * 24)
            );
            streak = diffDays === 1 ? p.streakDays + 1 : Math.max(1, p.streakDays);
          }
          const updated = updater({
            ...p,
            streakDays: streak,
            lastActiveDate: today,
            dailyQuest: normalizeDailyQuest(p.dailyQuest),
          });
          return {
            ...updated,
            earnedBadges: evaluateEarnedBadges(updated),
          };
        }),
      };
    });
  };

  const createProfile = (name: string, ageGroup: AgeGroup, avatar: AvatarConfig): LearnerProfile => {
    const profile = createStarterProfile(name, ageGroup, avatar);
    setState((prev) => ({
      ...prev,
      profiles: [...prev.profiles, profile],
      activeProfileId: profile.id,
    }));
    audioEngine.playSfx('unlock');
    return profile;
  };

  const selectProfile = (id: string) => {
    setState((prev) => ({ ...prev, activeProfileId: id }));
    audioEngine.playSfx('tap');
  };

  const signOutProfile = () => {
    setState((prev) => ({ ...prev, activeProfileId: null }));
  };

  const updateAvatar = (avatar: AvatarConfig) => {
    updateActiveProfile((p) => ({ ...p, avatar }));
  };

  const toggleSetting = (key: 'soundEnabled' | 'sfxEnabled' | 'reducedMotion' | 'unlockAllMode') => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, [key]: !prev.settings[key] },
    }));
  };

  const setVolume = (volume: number) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, volume: Math.max(0, Math.min(1, volume)) },
    }));
  };

  const isStageUnlocked = (stageId: StageId): boolean => {
    if (state.settings.unlockAllMode) return true;
    if (!activeProfile) return stageId === 1;
    return activeProfile.unlockedStages.includes(stageId);
  };

  const isUnitUnlocked = (unitNumber: number): boolean => {
    if (state.settings.unlockAllMode) return true;
    if (!activeProfile) return unitNumber === 1;
    if (unitNumber <= activeProfile.unlockedMaxUnit) return true;
    const stageBundle = STAGES.find((s) => s.units.some((u) => u.unitNumber === unitNumber));
    if (!stageBundle) return false;
    if (!activeProfile.unlockedStages.includes(stageBundle.theme.id)) return false;
    const prevUnit = unitNumber - 1;
    return prevUnit < 1 || Boolean(activeProfile.unitProgress[prevUnit]?.mastered);
  };

  const setCurrentUnit = (unitNumber: number) => {
    updateActiveProfile((p) => ({ ...p, currentUnit: unitNumber }));
  };

  const completeUnitStep = (unitNumber: number, step: UnitStepId, rewardXp = 10, rewardCoins = 5) => {
    updateActiveProfile((p) => {
      const existing = p.unitProgress[unitNumber] ?? {
        completedSteps: [],
        stars: 0,
        mastered: false,
        bestAccuracy: 0,
      };
      const alreadyDone = existing.completedSteps.includes(step);
      const nextSteps = alreadyDone ? existing.completedSteps : [...existing.completedSteps, step];
      const quest = normalizeDailyQuest(p.dailyQuest);
      return {
        ...p,
        xp: p.xp + (alreadyDone ? 2 : rewardXp),
        coins: p.coins + (alreadyDone ? 1 : rewardCoins),
        dailyQuest: alreadyDone
          ? quest
          : { ...quest, completedCount: Math.min(quest.targetCount, quest.completedCount + 1) },
        unitProgress: {
          ...p.unitProgress,
          [unitNumber]: {
            ...existing,
            completedSteps: nextSteps,
            lastPracticedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const completeUnitMastery = (
    unitNumber: number,
    accuracyPct: number,
    skillKey: keyof SkillStats = 'blending'
  ) => {
    const starsEarned = accuracyPct >= 90 ? 3 : accuracyPct >= 70 ? 2 : 1;
    const xpEarned = 30 + starsEarned * 15;
    const coinsEarned = 15 + starsEarned * 8;
    let newBadges: string[] = [];

    setState((prev) => {
      if (!prev.activeProfileId) return prev;
      return {
        ...prev,
        profiles: prev.profiles.map((p) => {
          if (p.id !== prev.activeProfileId) return p;
          const existing = p.unitProgress[unitNumber] ?? {
            completedSteps: [],
            stars: 0,
            mastered: false,
            bestAccuracy: 0,
          };
          const steps: UnitStepId[] = Array.from(new Set([...existing.completedSteps, 'challenge']));
          const nextMax = Math.min(41, Math.max(p.unlockedMaxUnit, unitNumber + 1));
          const nextCurrent = unitNumber < 41 ? unitNumber + 1 : 41;

          const stageIdx = STAGES.findIndex((s) => s.units.some((u) => u.unitNumber === unitNumber));
          const stageBundle = STAGES[stageIdx];
          const isLastInStage =
            stageBundle && stageBundle.units[stageBundle.units.length - 1].unitNumber === unitNumber;
          const nextStages = [...p.unlockedStages];
          if (isLastInStage && stageIdx + 1 < STAGES.length) {
            const nextStageId = STAGES[stageIdx + 1].theme.id;
            if (!nextStages.includes(nextStageId)) nextStages.push(nextStageId);
          }
          const quest = normalizeDailyQuest(p.dailyQuest);

          const updated: LearnerProfile = {
            ...p,
            xp: p.xp + xpEarned,
            coins: p.coins + coinsEarned,
            currentUnit: nextCurrent,
            unlockedMaxUnit: nextMax,
            unlockedStages: nextStages,
            dailyQuest: {
              ...quest,
              completedCount: Math.min(quest.targetCount, quest.completedCount + 1),
            },
            unitProgress: {
              ...p.unitProgress,
              [unitNumber]: {
                completedSteps: steps,
                stars: Math.max(existing.stars, starsEarned),
                mastered: true,
                bestAccuracy: Math.max(existing.bestAccuracy, accuracyPct),
                lastPracticedAt: new Date().toISOString(),
              },
            },
            skillStats: {
              ...p.skillStats,
              [skillKey]: {
                correct: p.skillStats[skillKey].correct + (accuracyPct >= 70 ? 1 : 0),
                attempts: p.skillStats[skillKey].attempts + 1,
              },
            },
          };
          const afterBadges = evaluateEarnedBadges(updated);
          newBadges = afterBadges.filter((b) => !p.earnedBadges.includes(b));
          return { ...updated, earnedBadges: afterBadges };
        }),
      };
    });

    return { starsEarned, xpEarned, coinsEarned, newBadges };
  };

  const recordSkillAttempt = (skill: keyof SkillStats, isCorrect: boolean) => {
    updateActiveProfile((p) => ({
      ...p,
      skillStats: {
        ...p.skillStats,
        [skill]: {
          correct: p.skillStats[skill].correct + (isCorrect ? 1 : 0),
          attempts: p.skillStats[skill].attempts + 1,
        },
      },
    }));
  };

  const recordAdaptiveOutcome = (params: {
    activityType: string;
    unitNumber?: number;
    skillKey: keyof SkillStats;
    accuracy: number;
    avgResponseMs: number;
    events: AdaptiveItemEvent[];
  }) => {
    updateActiveProfile((p) => {
      let nextMastery = { ...(p.phonemeMastery ?? {}) };
      const wordsSet = new Set(p.wordsMastered ?? []);
      for (const ev of params.events) {
        if (!/^u\d+-(sent|comp)/.test(ev.target)) {
          nextMastery = recordItemPerformance(
            nextMastery,
            ev.target,
            ev.isCorrect,
            ev.responseMs,
            ev.confusedWith
          );
        }
        if (ev.isCorrect && ev.isWord) {
          wordsSet.add(ev.target.toLowerCase());
        }
      }

      const logEntry: ActivityLogEntry = {
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        activityType: params.activityType,
        unitNumber: params.unitNumber,
        accuracy: params.accuracy,
        avgResponseMs: Math.round(params.avgResponseMs || 0),
        timestamp: new Date().toISOString(),
      };
      const prevHist = p.activityHistory ?? [];
      const quest = normalizeDailyQuest(p.dailyQuest);

      return {
        ...p,
        phonemeMastery: nextMastery,
        wordsMastered: Array.from(wordsSet).slice(-120),
        activityHistory: [logEntry, ...prevHist].slice(0, 60),
        dailyQuest: {
          ...quest,
          completedCount: Math.min(quest.targetCount, quest.completedCount + 1),
        },
        skillStats: {
          ...p.skillStats,
          [params.skillKey]: {
            correct: p.skillStats[params.skillKey].correct + (params.accuracy >= 70 ? 1 : 0),
            attempts: p.skillStats[params.skillKey].attempts + 1,
          },
        },
      };
    });
  };

  const claimDailyQuest = () => {
    updateActiveProfile((p) => {
      const quest = normalizeDailyQuest(p.dailyQuest);
      if (quest.claimed || quest.completedCount < quest.targetCount) return p;
      audioEngine.playSfx('fanfare');
      return {
        ...p,
        xp: p.xp + 40,
        coins: p.coins + 30,
        dailyQuest: { ...quest, claimed: true },
      };
    });
  };

  const toggleTrickyWordMastered = (word: string) => {
    updateActiveProfile((p) => {
      const has = p.trickyWordsMastered.includes(word);
      return {
        ...p,
        trickyWordsMastered: has
          ? p.trickyWordsMastered.filter((w) => w !== word)
          : [...p.trickyWordsMastered, word],
        xp: p.xp + (has ? 0 : 5),
        coins: p.coins + (has ? 0 : 2),
      };
    });
  };

  const saveStageAssessment = (result: StageAssessmentResult): string[] => {
    let newlyEarned: string[] = [];
    setState((prev) => {
      if (!prev.activeProfileId) return prev;
      return {
        ...prev,
        profiles: prev.profiles.map((p) => {
          if (p.id !== prev.activeProfileId) return p;
          const nextStages = [...p.unlockedStages];
          const nextStageId = (result.stageId + 1) as StageId;
          if (result.stageId < 6 && !nextStages.includes(nextStageId)) {
            nextStages.push(nextStageId);
          }
          const stageBundle = STAGES.find((s) => s.theme.id === nextStageId);
          const nextFirstUnit = stageBundle ? stageBundle.units[0].unitNumber : p.unlockedMaxUnit;
          const updated: LearnerProfile = {
            ...p,
            xp: p.xp + 80,
            coins: p.coins + 50,
            unlockedStages: nextStages,
            unlockedMaxUnit: Math.max(p.unlockedMaxUnit, nextFirstUnit),
            stageAssessments: {
              ...p.stageAssessments,
              [result.stageId]: result,
            },
          };
          const afterBadges = evaluateEarnedBadges(updated);
          newlyEarned = afterBadges.filter((b) => !p.earnedBadges.includes(b));
          return { ...updated, earnedBadges: afterBadges };
        }),
      };
    });
    return newlyEarned;
  };

  const saveFinalAssessment = (result: FinalAssessmentResult): string[] => {
    let newlyEarned: string[] = [];
    setState((prev) => {
      if (!prev.activeProfileId) return prev;
      return {
        ...prev,
        profiles: prev.profiles.map((p) => {
          if (p.id !== prev.activeProfileId) return p;
          const updated: LearnerProfile = {
            ...p,
            xp: p.xp + 200,
            coins: p.coins + 120,
            finalAssessment: result,
          };
          const afterBadges = evaluateEarnedBadges(updated);
          newlyEarned = afterBadges.filter((b) => !p.earnedBadges.includes(b));
          return { ...updated, earnedBadges: afterBadges };
        }),
      };
    });
    return newlyEarned;
  };

  const buyShopItem = (
    itemId: string,
    price: number,
    category: 'hat' | 'glasses' | 'accessory',
    value: string
  ): boolean => {
    if (!activeProfile) return false;
    const owned = activeProfile.ownedShopItems.includes(itemId);
    if (!owned && activeProfile.coins < price) return false;
    updateActiveProfile((p) => ({
      ...p,
      coins: owned ? p.coins : p.coins - price,
      ownedShopItems: owned ? p.ownedShopItems : [...p.ownedShopItems, itemId],
      avatar: {
        ...p.avatar,
        [category]: value,
      },
    }));
    audioEngine.playSfx(owned ? 'tap' : 'unlock');
    return true;
  };

  const completeStage9Activity = (
    grapheme: Stage9GraphemeId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => {
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const prevGraphemes = s9.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[grapheme] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedEntry: Stage2LetterProgress = {
        ...prevEntry,
        meetCompleted: activity === 'meet' ? true : prevEntry.meetCompleted,
        drawCompleted: activity === 'draw' ? true : prevEntry.drawCompleted,
        recognitionCompleted: activity === 'recognition' ? true : prevEntry.recognitionCompleted,
        attempts: prevEntry.attempts + (stats?.attempts ?? (activity === 'recognition' ? 1 : 0)),
        recognitionAccuracy: stats?.accuracy ?? prevEntry.recognitionAccuracy,
        timeSpentMs: prevEntry.timeSpentMs + (stats?.timeSpentMs ?? 0),
      };
      return {
        ...p,
        xp: p.xp + 15,
        coins: p.coins + 8,
        stage9Progress: {
          ...s9,
          graphemes: { ...prevGraphemes, [grapheme]: updatedEntry },
        },
      };
    });
  };

  const recordStage9TraceCase = (grapheme: Stage9GraphemeId, caseType: 'upper' | 'lower') => {
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const prevGraphemes = s9.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[grapheme] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedEntry: Stage2LetterProgress = {
        ...prevEntry,
        upperTraced: caseType === 'upper' ? true : prevEntry.upperTraced,
        lowerTraced: caseType === 'lower' ? true : prevEntry.lowerTraced,
      };
      return {
        ...p,
        stage9Progress: {
          ...s9,
          graphemes: { ...prevGraphemes, [grapheme]: updatedEntry },
        },
      };
    });
  };

  const recordStage9WordCompleted = (
    groupId: Stage9WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const wl = s9.wordLearning ?? defaultStage9WordLearningProgress();
      const prevGroup = wl.groups[groupId] ?? { completedEntryIds: [], completed: false };
      const isNew = !prevGroup.completedEntryIds.includes(entryId);
      const nextIds = isNew
        ? [...prevGroup.completedEntryIds, entryId]
        : prevGroup.completedEntryIds;
      const groupCompleted = nextIds.length >= totalWordsInGroup;
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      return {
        ...p,
        xp: p.xp + (isNew ? 10 : 0),
        coins: p.coins + (isNew ? 5 : 0),
        wordsMastered: mergedWords,
        stage9Progress: {
          ...s9,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds: nextIds,
                completed: prevGroup.completed || groupCompleted,
                completedAt:
                  prevGroup.completed || groupCompleted
                    ? prevGroup.completedAt ?? new Date().toISOString()
                    : undefined,
              },
            },
          },
        },
      };
    });
  };

  const recordStage9PracticeQuestion = (
    groupId: Stage9WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const wl = s9.wordLearning ?? defaultStage9WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prevAct.questions[outcome.questionId];
      const nextQuestions = { ...prevAct.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score: vals.reduce((sum, q) => sum + q.score, 0),
        correctCount: vals.filter((q) => q.completed).length,
        firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
        retries: vals.reduce((sum, q) => sum + q.retries, 0),
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage9Progress: {
          ...s9,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: { ...prevPractice, [activityId]: nextAct },
              },
            },
          },
        },
      };
    });
  };

  const completeStage9PracticeActivity = (
    groupId: Stage9WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const wl = s9.wordLearning ?? defaultStage9WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const wasDone = prevAct.completed;
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        completed: true,
        timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
        completedAt: prevAct.completedAt ?? new Date().toISOString(),
      };
      return {
        ...p,
        xp: p.xp + (wasDone ? 5 : 25),
        coins: p.coins + (wasDone ? 2 : 12),
        stage9Progress: {
          ...s9,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: { ...prevPractice, [activityId]: nextAct },
              },
            },
          },
        },
      };
    });
  };

  const recordStage9PictureQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const prev: Stage2PracticeActivityProgress = s9.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prev.questions[outcome.questionId];
      const nextQuestions = { ...prev.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage9Progress: {
          ...s9,
          pictureRecognition: {
            ...prev,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prev.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage9PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const prev: Stage2PracticeActivityProgress = s9.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const wasDone = prev.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage9Progress: {
          ...s9,
          pictureRecognition: {
            ...prev,
            completed: true,
            timeSpentMs: Math.max(prev.timeSpentMs, totalTimeSpentMs),
            completedAt: prev.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage9-level15', stage: 9, level: 15, xpEarned: 50, starsEarned: 3 });
  };

  const recordStage9WeakWord = (word: string) => {
    const clean = word.toLowerCase().trim();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const prev = s9.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage9Progress: {
          ...s9,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage9LevelFlag = (level: 16 | 17 | 18 | 19, words: string[] = []) => {
    const key =
      level === 16
        ? 'level16Completed'
        : level === 17
          ? 'level17Completed'
          : level === 18
            ? 'level18Completed'
            : 'masteryCompleted';
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const wasDone = Boolean(s9[key]);
      const mergedWords = Array.from(
        new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())])
      );
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage9Progress: {
          ...s9,
          [key]: true,
        },
      };
    });
    triggerLevelCelebration({ key: `stage9-level${level}`, stage: 9, level, xpEarned: 60, starsEarned: 3 });
  };

  const recordWordSearchWord = (
    levelId: WordSearchLevelId,
    word: string,
    totalWordsInLevel: number,
    starsOnComplete = 3
  ) => {
    const clean = word.toUpperCase().trim();
    updateActiveProfile((p) => {
      const s9 = p.stage9Progress ?? defaultStage9Progress();
      const prevWs: WordSearchProgress = s9.wordSearch ?? {
        completedLevels: [],
        foundWordsByLevel: {},
        starsByLevel: {},
        totalScore: 0,
      };
      const prevFound = prevWs.foundWordsByLevel[levelId] ?? [];
      const isNew = !prevFound.includes(clean);
      const nextFound = isNew ? [...prevFound, clean] : prevFound;
      const levelDone = nextFound.length >= totalWordsInLevel;
      const nextCompleted =
        levelDone && !prevWs.completedLevels.includes(levelId)
          ? [...prevWs.completedLevels, levelId]
          : prevWs.completedLevels;
      const prevStars = prevWs.starsByLevel[levelId] ?? 0;
      const nextStars = levelDone ? Math.max(prevStars, starsOnComplete) : prevStars;
      return {
        ...p,
        xp: p.xp + (isNew ? 12 : 0),
        coins: p.coins + (isNew ? 6 : 0),
        stage9Progress: {
          ...s9,
          wordSearch: {
            completedLevels: nextCompleted,
            foundWordsByLevel: {
              ...prevWs.foundWordsByLevel,
              [levelId]: nextFound,
            },
            starsByLevel: {
              ...prevWs.starsByLevel,
              [levelId]: nextStars,
            },
            totalScore: prevWs.totalScore + (isNew ? 25 : 0),
          },
        },
      };
    });
  };

  const recordReadingAdventureComplete = (materialId: string, score: number) => {
    updateActiveProfile((p) => {
      const prev = p.readingAdventuresProgress ?? defaultReadingAdventuresProgress();
      const isNew = !prev.completedIds.includes(materialId);
      const nextIds = isNew ? [...prev.completedIds, materialId] : prev.completedIds;
      const prevBest = prev.quizScores[materialId] ?? 0;
      const nextBest = Math.max(prevBest, score);
      return {
        ...p,
        xp: p.xp + (isNew ? 35 : 10),
        coins: p.coins + (isNew ? 15 : 5),
        readingAdventuresProgress: {
          completedIds: nextIds,
          quizScores: {
            ...prev.quizScores,
            [materialId]: nextBest,
          },
          totalPoints: prev.totalPoints + (isNew ? score : Math.max(0, score - prevBest)),
        },
      };
    });
  };

  const recordSongComplete = (songId: string) => {
    updateActiveProfile((p) => {
      const prev = p.songsProgress ?? defaultSongsProgress();
      const isNew = !prev.completedSongIds.includes(songId);
      const nextIds = isNew ? [...prev.completedSongIds, songId] : prev.completedSongIds;
      return {
        ...p,
        xp: p.xp + (isNew ? 25 : 5),
        coins: p.coins + (isNew ? 10 : 2),
        songsProgress: {
          completedSongIds: nextIds,
          playCounts: {
            ...prev.playCounts,
            [songId]: (prev.playCounts[songId] ?? 0) + 1,
          },
        },
      };
    });
  };

  const resetActiveProfileProgress = () => {
    updateActiveProfile((p) => ({
      ...createStarterProfile(p.name, p.ageGroup, p.avatar),
      id: p.id,
    }));
  };

  const recordSatpinLetter = (letter: string) => {
    const upper = letter.toUpperCase();
    updateActiveProfile((p) => {
      const sp = p.satpinProgress ?? defaultSatpinProgress();
      const lettersLearned = sp.lettersLearned.includes(upper)
        ? sp.lettersLearned
        : [...sp.lettersLearned, upper];
      return {
        ...p,
        satpinProgress: { ...sp, lettersLearned },
      };
    });
  };

  const recordSatpinTrace = (letterForm: string) => {
    updateActiveProfile((p) => {
      const sp = p.satpinProgress ?? defaultSatpinProgress();
      const tracingCompleted = sp.tracingCompleted.includes(letterForm)
        ? sp.tracingCompleted
        : [...sp.tracingCompleted, letterForm];
      return {
        ...p,
        xp: p.xp + (sp.tracingCompleted.includes(letterForm) ? 0 : 8),
        satpinProgress: { ...sp, tracingCompleted },
      };
    });
  };

  const recordSatpinWordGroupWord = (entryId: string, word: string) => {
    const cleanWord = word.toLowerCase().trim();
    updateActiveProfile((p) => {
      const sp = p.satpinProgress ?? defaultSatpinProgress();
      const prevIds = sp.wordGroupCompletedIds ?? [];
      const isNew = !prevIds.includes(entryId);
      const nextIds = isNew ? [...prevIds, entryId] : prevIds;
      const spWords = Array.from(new Set([...(sp.wordsMastered ?? []), cleanWord]));
      const globalWords = Array.from(new Set([...(p.wordsMastered ?? []), cleanWord]));
      return {
        ...p,
        xp: p.xp + (isNew ? 6 : 0),
        coins: p.coins + (isNew ? 3 : 0),
        wordsMastered: globalWords,
        satpinProgress: {
          ...sp,
          wordGroupCompletedIds: nextIds,
          wordsMastered: spWords,
        },
      };
    });
  };

  const completeSatpinWordLesson = (
    step: 'two-letter' | 'three-letter' | 'four-letter',
    learnedWords: string[] = []
  ) => {
    updateActiveProfile((p) => {
      const sp = p.satpinProgress ?? defaultSatpinProgress();
      const mergedWords = Array.from(new Set([...(sp.wordsMastered ?? []), ...learnedWords]));
      const globalWords = Array.from(new Set([...(p.wordsMastered ?? []), ...learnedWords]));
      return {
        ...p,
        xp: p.xp + (sp.wordLessonsCompleted?.[step] ? 5 : 15),
        wordsMastered: globalWords,
        satpinProgress: {
          ...sp,
          wordsMastered: mergedWords,
          wordLessonsCompleted: {
            ...(sp.wordLessonsCompleted ?? {}),
            [step]: true,
          },
        },
      };
    });
  };

  const completeSatpinOptionalActivity = (activityKey: string, words: string[] = []) => {
    updateActiveProfile((p) => {
      const sp = p.satpinProgress ?? defaultSatpinProgress();
      const prevOpt = sp.optionalCompleted ?? [];
      const already = prevOpt.includes(activityKey);
      const nextOpt = already ? prevOpt : [...prevOpt, activityKey];
      const mergedWords = Array.from(new Set([...(sp.wordsMastered ?? []), ...words]));
      const globalWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words]));
      return {
        ...p,
        xp: p.xp + (already ? 5 : 15),
        coins: p.coins + (already ? 2 : 5),
        wordsMastered: globalWords,
        satpinProgress: {
          ...sp,
          wordsMastered: mergedWords,
          optionalCompleted: nextOpt,
        },
      };
    });
  };

  const completeSatpinStep = (
    step: SatpinStepId,
    starsEarned = 3,
    newWords: string[] = [],
    onContinue?: () => void
  ) => {
    updateActiveProfile((p) => {
      const sp = p.satpinProgress ?? defaultSatpinProgress();
      const alreadyDone = sp.completedSteps.includes(step);
      const completedSteps = alreadyDone ? sp.completedSteps : [...sp.completedSteps, step];
      const idx = SATPIN_ORDER.indexOf(step);
      const nextStep = idx >= 0 && idx + 1 < SATPIN_ORDER.length ? SATPIN_ORDER[idx + 1] : step;
      const mergedWords = Array.from(new Set([...(sp.wordsMastered ?? []), ...newWords]));
      const globalWords = Array.from(new Set([...(p.wordsMastered ?? []), ...newWords]));
      return {
        ...p,
        xp: p.xp + (alreadyDone ? 10 : 30),
        coins: p.coins + (alreadyDone ? 5 : 15),
        wordsMastered: globalWords,
        satpinProgress: {
          ...sp,
          completedSteps,
          currentStep: completedSteps.includes(nextStep) ? sp.currentStep : nextStep,
          wordsMastered: mergedWords,
          stars: {
            ...sp.stars,
            [step]: Math.max(sp.stars[step] ?? 0, starsEarned),
          },
        },
      };
    });
    triggerLevelCelebration({
      key: `satpin-${step}`,
      stage: 1,
      level: SATPIN_ORDER.indexOf(step) + 1,
      xpEarned: 30,
      starsEarned,
      onContinue,
    });
  };

  const completeStage2Activity = (
    letter: Stage2LetterId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => {
    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const prevLetter: Stage2LetterProgress = s2.letters[letter] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedLetter: Stage2LetterProgress = {
        ...prevLetter,
        meetCompleted: prevLetter.meetCompleted || activity === 'meet',
        drawCompleted: prevLetter.drawCompleted || activity === 'draw',
        upperTraced: prevLetter.upperTraced || activity === 'draw',
        lowerTraced: prevLetter.lowerTraced || activity === 'draw',
        recognitionCompleted: prevLetter.recognitionCompleted || activity === 'recognition',
        attempts: prevLetter.attempts + (stats?.attempts ?? 0),
        recognitionAccuracy:
          stats?.accuracy !== undefined ? stats.accuracy : prevLetter.recognitionAccuracy,
        timeSpentMs: prevLetter.timeSpentMs + (stats?.timeSpentMs ?? 0),
      };

      const allThreeDone =
        updatedLetter.meetCompleted &&
        updatedLetter.drawCompleted &&
        updatedLetter.recognitionCompleted;

      if (allThreeDone && !updatedLetter.completedAt) {
        updatedLetter.completedAt = new Date().toISOString();
      }

      const alreadyCompleted = s2.completedLetters.includes(letter);
      const completedLetters =
        allThreeDone && !alreadyCompleted
          ? [...s2.completedLetters, letter]
          : s2.completedLetters;

      const idx = STAGE2_LETTER_ORDER.indexOf(letter);
      const nextLetter =
        allThreeDone && idx >= 0 && idx + 1 < STAGE2_LETTER_ORDER.length
          ? STAGE2_LETTER_ORDER[idx + 1]
          : s2.currentLetter;

      return {
        ...p,
        xp: p.xp + (allThreeDone && !alreadyCompleted ? 25 : 8),
        coins: p.coins + (allThreeDone && !alreadyCompleted ? 10 : 2),
        stage2Progress: {
          ...s2,
          currentLetter: completedLetters.includes(nextLetter) ? s2.currentLetter : nextLetter,
          completedLetters,
          letters: {
            ...s2.letters,
            [letter]: updatedLetter,
          },
        },
      };
    });
  };

  const recordStage2TraceCase = (letter: Stage2LetterId, caseType: 'upper' | 'lower') => {
    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const prevLetter: Stage2LetterProgress = s2.letters[letter] ?? {
        meetCompleted: false,
        drawCompleted: false,
        upperTraced: false,
        lowerTraced: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const wasCaseDone = caseType === 'upper' ? Boolean(prevLetter.upperTraced) : Boolean(prevLetter.lowerTraced);
      const upperTraced = Boolean(prevLetter.upperTraced || caseType === 'upper');
      const lowerTraced = Boolean(prevLetter.lowerTraced || caseType === 'lower');
      const drawCompleted = Boolean(prevLetter.drawCompleted || (upperTraced && lowerTraced));
      return {
        ...p,
        xp: p.xp + (wasCaseDone ? 0 : 4),
        stage2Progress: {
          ...s2,
          letters: {
            ...s2.letters,
            [letter]: {
              ...prevLetter,
              upperTraced,
              lowerTraced,
              drawCompleted,
            },
          },
        },
      };
    });
  };

  const completeStage3Activity = (
    letter: Stage3LetterId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const prevLetter: Stage2LetterProgress = s3.letters[letter] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedLetter: Stage2LetterProgress = {
        ...prevLetter,
        meetCompleted: prevLetter.meetCompleted || activity === 'meet',
        drawCompleted: prevLetter.drawCompleted || activity === 'draw',
        upperTraced: prevLetter.upperTraced || activity === 'draw',
        lowerTraced: prevLetter.lowerTraced || activity === 'draw',
        recognitionCompleted: prevLetter.recognitionCompleted || activity === 'recognition',
        attempts: prevLetter.attempts + (stats?.attempts ?? 0),
        recognitionAccuracy:
          stats?.accuracy !== undefined ? stats.accuracy : prevLetter.recognitionAccuracy,
        timeSpentMs: prevLetter.timeSpentMs + (stats?.timeSpentMs ?? 0),
      };

      const allThreeDone =
        updatedLetter.meetCompleted &&
        updatedLetter.drawCompleted &&
        updatedLetter.recognitionCompleted;

      if (allThreeDone && !updatedLetter.completedAt) {
        updatedLetter.completedAt = new Date().toISOString();
      }

      const alreadyCompleted = s3.completedLetters.includes(letter);
      const completedLetters =
        allThreeDone && !alreadyCompleted
          ? [...s3.completedLetters, letter]
          : s3.completedLetters;

      const idx = STAGE3_LETTER_ORDER.indexOf(letter);
      const nextLetter =
        allThreeDone && idx >= 0 && idx + 1 < STAGE3_LETTER_ORDER.length
          ? STAGE3_LETTER_ORDER[idx + 1]
          : s3.currentLetter;

      return {
        ...p,
        xp: p.xp + (allThreeDone && !alreadyCompleted ? 25 : 8),
        coins: p.coins + (allThreeDone && !alreadyCompleted ? 10 : 2),
        stage3Progress: {
          ...s3,
          currentLetter: completedLetters.includes(nextLetter) ? s3.currentLetter : nextLetter,
          completedLetters,
          letters: {
            ...s3.letters,
            [letter]: updatedLetter,
          },
        },
      };
    });
  };

  const recordStage3TraceCase = (letter: Stage3LetterId, caseType: 'upper' | 'lower') => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const prevLetter: Stage2LetterProgress = s3.letters[letter] ?? {
        meetCompleted: false,
        drawCompleted: false,
        upperTraced: false,
        lowerTraced: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const wasCaseDone = caseType === 'upper' ? Boolean(prevLetter.upperTraced) : Boolean(prevLetter.lowerTraced);
      const upperTraced = Boolean(prevLetter.upperTraced || caseType === 'upper');
      const lowerTraced = Boolean(prevLetter.lowerTraced || caseType === 'lower');
      const drawCompleted = Boolean(prevLetter.drawCompleted || (upperTraced && lowerTraced));
      return {
        ...p,
        xp: p.xp + (wasCaseDone ? 0 : 4),
        stage3Progress: {
          ...s3,
          letters: {
            ...s3.letters,
            [letter]: {
              ...prevLetter,
              upperTraced,
              lowerTraced,
              drawCompleted,
            },
          },
        },
      };
    });
  };

  const recordStage2WordCompleted = (
    groupId: Stage2WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const wl = s2.wordLearning ?? defaultStage2WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const alreadyDoneEntry = prevGroup.completedEntryIds.includes(entryId);
      const completedEntryIds = alreadyDoneEntry
        ? prevGroup.completedEntryIds
        : [...prevGroup.completedEntryIds, entryId];

      const lessonDone = Boolean(prevGroup.lessonCompleted) || completedEntryIds.length >= totalWordsInGroup;
      const practice = prevGroup.practice ?? {};
      const allPracticeDone = isStage2GroupPracticeComplete(groupId, practice);
      const nowComplete = prevGroup.completed || (lessonDone && allPracticeDone);
      const wasGroupComplete = prevGroup.completed;
      const updatedGroup: Stage2WordGroupProgress = {
        ...prevGroup,
        completedEntryIds,
        lessonCompleted: lessonDone,
        completed: nowComplete,
        completedAt: nowComplete ? (prevGroup.completedAt ?? new Date().toISOString()) : undefined,
      };

      const completedGroups =
        nowComplete && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;

      const globalWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      const xpGain = nowComplete && !wasGroupComplete ? 30 : alreadyDoneEntry ? 0 : 4;
      const coinGain = nowComplete && !wasGroupComplete ? 15 : alreadyDoneEntry ? 0 : 1;

      return {
        ...p,
        xp: p.xp + xpGain,
        coins: p.coins + coinGain,
        wordsMastered: globalWords,
        stage2Progress: {
          ...s2,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: updatedGroup,
            },
          },
        },
      };
    });
  };

  const recordStage2PracticeQuestion = (
    groupId: Stage2WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const wl = s2.wordLearning ?? defaultStage2WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };

      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      const score = vals.reduce((sum, q) => sum + q.score, 0);
      const correctCount = vals.filter((q) => q.completed).length;
      const firstAttemptCount = vals.filter((q) => q.correctOnFirstAttempt).length;
      const retries = vals.reduce((sum, q) => sum + q.retries, 0);

      const updatedAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score,
        correctCount,
        firstAttemptCount,
        retries,
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };

      const globalWords = outcome.completed
        ? Array.from(new Set([...(p.wordsMastered ?? []), outcome.targetWord.toLowerCase()]))
        : p.wordsMastered ?? [];

      return {
        ...p,
        wordsMastered: globalWords,
        stage2Progress: {
          ...s2,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: {
                  ...prevPractice,
                  [activityId]: updatedAct,
                },
              },
            },
          },
        },
      };
    });
  };

  const completeStage2PracticeActivity = (
    groupId: Stage2WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    const curGroup = activeProfile?.stage2Progress?.wordLearning?.groups?.[groupId];
    const nextPracticeCheck: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>> = {
      ...(curGroup?.practice ?? {}),
      [activityId]: {
        ...(curGroup?.practice?.[activityId] ?? {
          completed: false,
          score: 0,
          correctCount: 0,
          firstAttemptCount: 0,
          retries: 0,
          timeSpentMs: 0,
          questions: {},
        }),
        completed: true,
      },
    };
    const willCompleteGroup = isStage2GroupPracticeComplete(groupId, nextPracticeCheck);
    const wasGroupAlreadyDone = Boolean(curGroup?.completed);

    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const wl = s2.wordLearning ?? defaultStage2WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };

      const wasActDone = prevAct.completed;
      const nextPractice: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>> = {
        ...prevPractice,
        [activityId]: {
          ...prevAct,
          completed: true,
          timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
          completedAt: prevAct.completedAt ?? new Date().toISOString(),
        },
      };

      const allPracticeDone = isStage2GroupPracticeComplete(groupId, nextPractice);
      const wasGroupDone = prevGroup.completed;
      const nowGroupDone = wasGroupDone || allPracticeDone;

      const completedGroups =
        nowGroupDone && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;

      const xpGain = (wasActDone ? 5 : 20) + (nowGroupDone && !wasGroupDone ? 40 : 0);
      const coinGain = (wasActDone ? 2 : 10) + (nowGroupDone && !wasGroupDone ? 20 : 0);

      return {
        ...p,
        xp: p.xp + xpGain,
        coins: p.coins + coinGain,
        stage2Progress: {
          ...s2,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: nextPractice,
                completed: nowGroupDone,
                completedAt: nowGroupDone
                  ? (prevGroup.completedAt ?? new Date().toISOString())
                  : undefined,
              },
            },
          },
        },
      };
    });

    const levelNum = getGroupActivityLevel(STAGE2_WORD_GROUP_LEVELS, groupId, activityId);
    triggerLevelCelebration({
      key: `stage2-level${levelNum}`,
      stage: 2,
      level: levelNum,
      xpEarned: willCompleteGroup && !wasGroupAlreadyDone ? 60 : 20,
      starsEarned: 3,
    });
  };

  const recordStage2PictureAssessmentQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const prevAct: Stage2PracticeActivityProgress = s2.pictureAssessment ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        stage2Progress: {
          ...s2,
          pictureAssessment: {
            ...prevAct,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage2PictureAssessment = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const prevAct: Stage2PracticeActivityProgress = s2.pictureAssessment ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const wasDone = prevAct.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        stage2Progress: {
          ...s2,
          pictureAssessment: {
            ...prevAct,
            completed: true,
            timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
            completedAt: prevAct.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage2-level15', stage: 2, level: 15, xpEarned: 60, starsEarned: 3 });
  };

  const recordStage2WeakWord = (word: string) => {
    const clean = word.trim().toLowerCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const prev = s2.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage2Progress: {
          ...s2,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage2Revision = (words: string[]) => {
    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const wasDone = Boolean(s2.revisionCompleted);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage2Progress: {
          ...s2,
          revisionCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage2-level16', stage: 2, level: 16, xpEarned: 60, starsEarned: 3 });
  };

  const completeStage2Mastery = (words: string[]) => {
    updateActiveProfile((p) => {
      const s2 = p.stage2Progress ?? defaultStage2Progress();
      const wasDone = Boolean(s2.masteryCompleted);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 20 : 80),
        coins: p.coins + (wasDone ? 10 : 40),
        wordsMastered: mergedWords,
        stage2Progress: {
          ...s2,
          masteryCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage2-level17', stage: 2, level: 17, xpEarned: 80, starsEarned: 3 });
  };

  const recordStage3WordCompleted = (
    groupId: Stage3WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const wl = s3.wordLearning ?? defaultStage3WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const alreadyDoneEntry = prevGroup.completedEntryIds.includes(entryId);
      const completedEntryIds = alreadyDoneEntry
        ? prevGroup.completedEntryIds
        : [...prevGroup.completedEntryIds, entryId];

      const lessonDone =
        Boolean(prevGroup.lessonCompleted) || completedEntryIds.length >= totalWordsInGroup;
      const practice = prevGroup.practice ?? {};
      const allPracticeDone = isStage3GroupPracticeComplete(groupId, practice);
      const nowComplete = prevGroup.completed || (lessonDone && allPracticeDone);
      const wasGroupComplete = prevGroup.completed;

      const completedGroups =
        nowComplete && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;

      const globalWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      const xpGain = nowComplete && !wasGroupComplete ? 30 : alreadyDoneEntry ? 0 : 4;
      const coinGain = nowComplete && !wasGroupComplete ? 15 : alreadyDoneEntry ? 0 : 1;

      return {
        ...p,
        xp: p.xp + xpGain,
        coins: p.coins + coinGain,
        wordsMastered: globalWords,
        stage3Progress: {
          ...s3,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds,
                lessonCompleted: lessonDone,
                completed: nowComplete,
                completedAt: nowComplete
                  ? (prevGroup.completedAt ?? new Date().toISOString())
                  : undefined,
              },
            },
          },
        },
      };
    });
  };

  const recordStage3PracticeQuestion = (
    groupId: Stage3WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const wl = s3.wordLearning ?? defaultStage3WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };

      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      const updatedAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score: vals.reduce((sum, q) => sum + q.score, 0),
        correctCount: vals.filter((q) => q.completed).length,
        firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
        retries: vals.reduce((sum, q) => sum + q.retries, 0),
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };

      const globalWords = outcome.completed
        ? Array.from(new Set([...(p.wordsMastered ?? []), outcome.targetWord.toLowerCase()]))
        : p.wordsMastered ?? [];

      return {
        ...p,
        wordsMastered: globalWords,
        stage3Progress: {
          ...s3,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: {
                  ...prevPractice,
                  [activityId]: updatedAct,
                },
              },
            },
          },
        },
      };
    });
  };

  const completeStage3PracticeActivity = (
    groupId: Stage3WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const wl = s3.wordLearning ?? defaultStage3WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };

      const wasActDone = prevAct.completed;
      const nextPractice: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>> = {
        ...prevPractice,
        [activityId]: {
          ...prevAct,
          completed: true,
          timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
          completedAt: prevAct.completedAt ?? new Date().toISOString(),
        },
      };

      const wasGroupDone = prevGroup.completed;
      const nowGroupDone = wasGroupDone || isStage3GroupPracticeComplete(groupId, nextPractice);
      const completedGroups =
        nowGroupDone && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;

      const xpGain = (wasActDone ? 5 : 20) + (nowGroupDone && !wasGroupDone ? 40 : 0);
      const coinGain = (wasActDone ? 2 : 10) + (nowGroupDone && !wasGroupDone ? 20 : 0);

      return {
        ...p,
        xp: p.xp + xpGain,
        coins: p.coins + coinGain,
        stage3Progress: {
          ...s3,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: nextPractice,
                completed: nowGroupDone,
                completedAt: nowGroupDone
                  ? (prevGroup.completedAt ?? new Date().toISOString())
                  : undefined,
              },
            },
          },
        },
      };
    });
    const levelNum = getGroupActivityLevel(STAGE3_WORD_GROUP_LEVELS, groupId, activityId);
    triggerLevelCelebration({
      key: `stage3-level${levelNum}`,
      stage: 3,
      level: levelNum,
      xpEarned: 20,
      starsEarned: 3,
    });
  };

  const recordStage3ImageLearnItem = (itemId: string) => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const prev = s3.imageLearnReviewedIds ?? [];
      if (prev.includes(itemId)) return p;
      return {
        ...p,
        stage3Progress: {
          ...s3,
          imageLearnReviewedIds: [...prev, itemId],
        },
      };
    });
  };

  const completeStage3ImageLearn = () => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const wasDone = Boolean(s3.imageLearnCompleted);
      return {
        ...p,
        xp: p.xp + (wasDone ? 5 : 25),
        coins: p.coins + (wasDone ? 2 : 10),
        stage3Progress: {
          ...s3,
          imageLearnCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage3-level30', stage: 3, level: 30, xpEarned: 25, starsEarned: 3 });
  };

  const recordStage3ImageChallengeQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const prevAct: Stage2PracticeActivityProgress = s3.imageChallenge ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        stage3Progress: {
          ...s3,
          imageChallenge: {
            ...prevAct,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage3ImageChallenge = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const prevAct: Stage2PracticeActivityProgress = s3.imageChallenge ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const wasDone = prevAct.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage3Progress: {
          ...s3,
          imageChallenge: {
            ...prevAct,
            completed: true,
            timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
            completedAt: prevAct.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage3-level15', stage: 3, level: 15, xpEarned: 60, starsEarned: 3 });
  };

  const recordStage3WeakWord = (word: string) => {
    const clean = word.trim().toLowerCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const prev = s3.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage3Progress: {
          ...s3,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage3Revision = (words: string[]) => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const wasDone = Boolean(s3.revisionCompleted);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage3Progress: {
          ...s3,
          revisionCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage3-level16', stage: 3, level: 16, xpEarned: 60, starsEarned: 3 });
  };

  const completeStage3Mastery = (words: string[]) => {
    updateActiveProfile((p) => {
      const s3 = p.stage3Progress ?? defaultStage3Progress();
      const wasDone = Boolean(s3.masteryCompleted);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 20 : 80),
        coins: p.coins + (wasDone ? 10 : 40),
        wordsMastered: mergedWords,
        stage3Progress: {
          ...s3,
          masteryCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage3-level17', stage: 3, level: 17, xpEarned: 80, starsEarned: 3 });
  };

  const completeStage4Activity = (
    sound: Stage4SoundId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const prevSound: Stage2LetterProgress = s4.sounds[sound] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedSound: Stage2LetterProgress = {
        ...prevSound,
        meetCompleted: prevSound.meetCompleted || activity === 'meet',
        drawCompleted: prevSound.drawCompleted || activity === 'draw',
        upperTraced: prevSound.upperTraced || activity === 'draw',
        lowerTraced: prevSound.lowerTraced || activity === 'draw',
        recognitionCompleted: prevSound.recognitionCompleted || activity === 'recognition',
        attempts: prevSound.attempts + (stats?.attempts ?? 0),
        recognitionAccuracy:
          stats?.accuracy !== undefined ? stats.accuracy : prevSound.recognitionAccuracy,
        timeSpentMs: prevSound.timeSpentMs + (stats?.timeSpentMs ?? 0),
      };

      const allThreeDone =
        updatedSound.meetCompleted &&
        updatedSound.drawCompleted &&
        updatedSound.recognitionCompleted;

      if (allThreeDone && !updatedSound.completedAt) {
        updatedSound.completedAt = new Date().toISOString();
      }

      const alreadyCompleted = s4.completedSounds.includes(sound);
      const completedSounds =
        allThreeDone && !alreadyCompleted
          ? [...s4.completedSounds, sound]
          : s4.completedSounds;

      const idx = STAGE4_SOUND_ORDER.indexOf(sound);
      const nextSound =
        allThreeDone && idx >= 0 && idx + 1 < STAGE4_SOUND_ORDER.length
          ? STAGE4_SOUND_ORDER[idx + 1]
          : s4.currentSound;

      return {
        ...p,
        xp: p.xp + (allThreeDone && !alreadyCompleted ? 25 : 8),
        coins: p.coins + (allThreeDone && !alreadyCompleted ? 10 : 2),
        stage4Progress: {
          ...s4,
          currentSound: completedSounds.includes(nextSound) ? s4.currentSound : nextSound,
          completedSounds,
          sounds: {
            ...s4.sounds,
            [sound]: updatedSound,
          },
        },
      };
    });
  };

  const recordStage4TraceCase = (sound: Stage4SoundId, caseType: 'upper' | 'lower') => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const prevSound: Stage2LetterProgress = s4.sounds[sound] ?? {
        meetCompleted: false,
        drawCompleted: false,
        upperTraced: false,
        lowerTraced: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const wasCaseDone = caseType === 'upper' ? Boolean(prevSound.upperTraced) : Boolean(prevSound.lowerTraced);
      const upperTraced = Boolean(prevSound.upperTraced || caseType === 'upper');
      const lowerTraced = Boolean(prevSound.lowerTraced || caseType === 'lower');
      const drawCompleted = Boolean(prevSound.drawCompleted || (upperTraced && lowerTraced));
      return {
        ...p,
        xp: p.xp + (wasCaseDone ? 0 : 4),
        stage4Progress: {
          ...s4,
          sounds: {
            ...s4.sounds,
            [sound]: {
              ...prevSound,
              upperTraced,
              lowerTraced,
              drawCompleted,
            },
          },
        },
      };
    });
  };

  const recordStage4WordCompleted = (
    groupId: Stage4WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const wl = s4.wordLearning ?? defaultStage4WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const alreadyDoneEntry = prevGroup.completedEntryIds.includes(entryId);
      const completedEntryIds = alreadyDoneEntry
        ? prevGroup.completedEntryIds
        : [...prevGroup.completedEntryIds, entryId];

      const lessonDone =
        Boolean(prevGroup.lessonCompleted) || completedEntryIds.length >= totalWordsInGroup;
      const practice = prevGroup.practice ?? {};
      const allPracticeDone = isStage4GroupPracticeComplete(practice);
      const nowComplete = prevGroup.completed || (lessonDone && allPracticeDone);
      const wasGroupComplete = prevGroup.completed;

      const completedGroups =
        nowComplete && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;

      const globalWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      const xpGain = nowComplete && !wasGroupComplete ? 30 : alreadyDoneEntry ? 0 : 4;
      const coinGain = nowComplete && !wasGroupComplete ? 15 : alreadyDoneEntry ? 0 : 1;

      return {
        ...p,
        xp: p.xp + xpGain,
        coins: p.coins + coinGain,
        wordsMastered: globalWords,
        stage4Progress: {
          ...s4,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds,
                lessonCompleted: lessonDone,
                completed: nowComplete,
                completedAt: nowComplete
                  ? (prevGroup.completedAt ?? new Date().toISOString())
                  : undefined,
              },
            },
          },
        },
      };
    });
  };

  const recordStage4PracticeQuestion = (
    groupId: Stage4WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const wl = s4.wordLearning ?? defaultStage4WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };

      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      const updatedAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score: vals.reduce((sum, q) => sum + q.score, 0),
        correctCount: vals.filter((q) => q.completed).length,
        firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
        retries: vals.reduce((sum, q) => sum + q.retries, 0),
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };

      const globalWords = outcome.completed
        ? Array.from(new Set([...(p.wordsMastered ?? []), outcome.targetWord.toLowerCase()]))
        : p.wordsMastered ?? [];

      return {
        ...p,
        wordsMastered: globalWords,
        stage4Progress: {
          ...s4,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: {
                  ...prevPractice,
                  [activityId]: updatedAct,
                },
              },
            },
          },
        },
      };
    });
  };

  const completeStage4PracticeActivity = (
    groupId: Stage4WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const wl = s4.wordLearning ?? defaultStage4WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };

      const wasActDone = prevAct.completed;
      const nextPractice: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>> = {
        ...prevPractice,
        [activityId]: {
          ...prevAct,
          completed: true,
          timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
          completedAt: prevAct.completedAt ?? new Date().toISOString(),
        },
      };

      const wasGroupDone = prevGroup.completed;
      const nowGroupDone = wasGroupDone || isStage4GroupPracticeComplete(nextPractice);
      const completedGroups =
        nowGroupDone && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;

      const xpGain = (wasActDone ? 5 : 20) + (nowGroupDone && !wasGroupDone ? 40 : 0);
      const coinGain = (wasActDone ? 2 : 10) + (nowGroupDone && !wasGroupDone ? 20 : 0);

      return {
        ...p,
        xp: p.xp + xpGain,
        coins: p.coins + coinGain,
        stage4Progress: {
          ...s4,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: nextPractice,
                completed: nowGroupDone,
                completedAt: nowGroupDone
                  ? (prevGroup.completedAt ?? new Date().toISOString())
                  : undefined,
              },
            },
          },
        },
      };
    });
    const levelNum = getGroupActivityLevel(STAGE4_WORD_GROUP_LEVELS, groupId, activityId);
    triggerLevelCelebration({
      key: `stage4-level${levelNum}`,
      stage: 4,
      level: levelNum,
      xpEarned: 20,
      starsEarned: 3,
    });
  };

  const recordStage4ImageLearnItem = (itemId: string) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const prev = s4.imageLearnReviewedIds ?? [];
      if (prev.includes(itemId)) return p;
      return {
        ...p,
        stage4Progress: {
          ...s4,
          imageLearnReviewedIds: [...prev, itemId],
        },
      };
    });
  };

  const completeStage4ImageLearn = () => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const wasDone = Boolean(s4.imageLearnCompleted);
      return {
        ...p,
        xp: p.xp + (wasDone ? 5 : 25),
        coins: p.coins + (wasDone ? 2 : 10),
        stage4Progress: {
          ...s4,
          imageLearnCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage4-level29', stage: 4, level: 29, xpEarned: 25, starsEarned: 3 });
  };

  const recordStage4ImageChallengeQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const prevAct: Stage2PracticeActivityProgress = s4.imageChallenge ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        stage4Progress: {
          ...s4,
          imageChallenge: {
            ...prevAct,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage4ImageChallenge = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const prevAct: Stage2PracticeActivityProgress = s4.imageChallenge ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const wasDone = prevAct.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage4Progress: {
          ...s4,
          imageChallenge: {
            ...prevAct,
            completed: true,
            timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
            completedAt: prevAct.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage4-level15', stage: 4, level: 15, xpEarned: 60, starsEarned: 3 });
  };

  const recordStage4WeakWord = (word: string) => {
    const clean = word.trim().toLowerCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const prev = s4.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage4Progress: {
          ...s4,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage4Revision = (words: string[]) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const wasDone = Boolean(s4.revisionCompleted);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage4Progress: {
          ...s4,
          revisionCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage4-level16', stage: 4, level: 16, xpEarned: 60, starsEarned: 3 });
  };

  const completeStage4Mastery = (words: string[]) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const wasDone = Boolean(s4.masteryCompleted);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 20 : 80),
        coins: p.coins + (wasDone ? 10 : 40),
        wordsMastered: mergedWords,
        stage4Progress: {
          ...s4,
          masteryCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage4-level17', stage: 4, level: 17, xpEarned: 80, starsEarned: 3 });
  };

  const recordStage4SentenceRead = (sentenceId: string) => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const prev = s4.sentenceReadingIds ?? [];
      if (prev.includes(sentenceId)) return p;
      return {
        ...p,
        stage4Progress: {
          ...s4,
          sentenceReadingIds: [...prev, sentenceId],
        },
      };
    });
  };

  const completeStage4SentenceReading = () => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const wasDone = Boolean(s4.sentenceReadingCompleted);
      return {
        ...p,
        xp: p.xp + (wasDone ? 5 : 30),
        coins: p.coins + (wasDone ? 2 : 15),
        stage4Progress: {
          ...s4,
          sentenceReadingCompleted: true,
        },
      };
    });
  };

  const completeStage4BugPoem = () => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const wasDone = Boolean(s4.bugPoemCompleted);
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage4Progress: {
          ...s4,
          bugPoemCompleted: true,
        },
      };
    });
  };

  const completeStage4PoemReading = () => {
    updateActiveProfile((p) => {
      const s4 = p.stage4Progress ?? defaultStage4Progress();
      const wasDone = Boolean(s4.poemReadingCompleted);
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage4Progress: {
          ...s4,
          poemReadingCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage4-level33', stage: 4, level: 33, xpEarned: 50, starsEarned: 3 });
  };

  const completeStage5Sound = (sound: Stage5SoundId, thVariant?: 'unvoiced' | 'voiced') => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const prevVariants = s5.thVariantsExplored ?? [];
      const nextVariants =
        (sound as string) === 'th' && thVariant && !prevVariants.includes(thVariant)
          ? [...prevVariants, thVariant]
          : prevVariants;
      const canMarkThDone =
        (sound as string) !== 'th' || (nextVariants.includes('unvoiced') && nextVariants.includes('voiced'));
      const prevSounds = s5.completedSounds ?? [];
      const wasSoundDone = prevSounds.includes(sound);
      const nextSounds =
        canMarkThDone && !wasSoundDone ? [...prevSounds, sound] : prevSounds;
      const allDone = STAGE5_SOUND_ORDER.every((s) => nextSounds.includes(s));
      const newlyCompletedSound = canMarkThDone && !wasSoundDone;

      return {
        ...p,
        xp: p.xp + (newlyCompletedSound ? 20 : 0),
        coins: p.coins + (newlyCompletedSound ? 10 : 0),
        stage5Progress: {
          ...s5,
          thVariantsExplored: nextVariants,
          completedSounds: nextSounds,
          level1Completed: Boolean(s5.level1Completed) || allDone,
        },
      };
    });
  };

  const recordStage5WordExplored = (word: string) => {
    const clean = word.toLowerCase().trim();
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const prevWords = s5.exploredWords ?? [];
      const isNew = !prevWords.includes(clean);
      const nextWords = isNew ? [...prevWords, clean] : prevWords;
      const prevMastered = p.wordsMastered ?? [];
      const nextMastered = prevMastered.includes(clean) ? prevMastered : [...prevMastered, clean];
      const allDone = nextWords.length >= STAGE5_TOTAL_WORDS;

      return {
        ...p,
        xp: p.xp + (isNew ? 8 : 0),
        coins: p.coins + (isNew ? 4 : 0),
        wordsMastered: nextMastered,
        stage5Progress: {
          ...s5,
          exploredWords: nextWords,
          level2Completed: Boolean(s5.level2Completed) || allDone,
        },
      };
    });
  };

  const completeStage5Level2 = (onContinue?: () => void) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const wasDone = Boolean(s5.level2Completed);
      return {
        ...p,
        xp: p.xp + (wasDone ? 5 : 30),
        coins: p.coins + (wasDone ? 2 : 15),
        stage5Progress: {
          ...s5,
          level2Completed: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage5-level2', stage: 5, level: 2, xpEarned: 30, starsEarned: 3, onContinue });
  };

  const recordStage5WordBuilderQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const prevAct: Stage2PracticeActivityProgress = s5.wordBuilder ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (outcome.correctOnFirstAttempt ? 15 : 8),
        coins: p.coins + (outcome.correctOnFirstAttempt ? 8 : 4),
        stage5Progress: {
          ...s5,
          wordBuilder: {
            ...prevAct,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage5WordBuilder = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const prevAct: Stage2PracticeActivityProgress = s5.wordBuilder ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const wasDone = prevAct.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage5Progress: {
          ...s5,
          wordBuilder: {
            ...prevAct,
            completed: true,
            timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
            completedAt: prevAct.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage5-level3', stage: 5, level: 3, xpEarned: 50, starsEarned: 3 });
  };

  const recordStage5PictureQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const prevAct: Stage2PracticeActivityProgress = s5.pictureRecognition ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (outcome.correctOnFirstAttempt ? 15 : 8),
        coins: p.coins + (outcome.correctOnFirstAttempt ? 8 : 4),
        stage5Progress: {
          ...s5,
          pictureRecognition: {
            ...prevAct,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage5PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const prevAct: Stage2PracticeActivityProgress = s5.pictureRecognition ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const wasDone = prevAct.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        stage5Progress: {
          ...s5,
          pictureRecognition: {
            ...prevAct,
            completed: true,
            timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
            completedAt: prevAct.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage5-level4', stage: 5, level: 4, xpEarned: 60, starsEarned: 3 });
  };

  const completeStage5Poem = (level: 5 | 6 | 7) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const key =
        level === 5 ? 'poem5Completed' : level === 6 ? 'poem6Completed' : 'poem7Completed';
      const wasDone = Boolean(s5[key]);
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage5Progress: {
          ...s5,
          [key]: true,
        },
      };
    });
    triggerLevelCelebration({ key: `stage5-level${level}`, stage: 5, level, xpEarned: 50, starsEarned: 3 });
  };

  const completeStage5Activity = (
    sound: Stage5SoundId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const prevGraphemes = s5.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[sound] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedEntry: Stage2LetterProgress = {
        ...prevEntry,
        meetCompleted: prevEntry.meetCompleted || activity === 'meet',
        drawCompleted: prevEntry.drawCompleted || activity === 'draw',
        recognitionCompleted: prevEntry.recognitionCompleted || activity === 'recognition',
        attempts: prevEntry.attempts + (stats?.attempts ?? 0),
        recognitionAccuracy: Math.max(prevEntry.recognitionAccuracy, stats?.accuracy ?? 0),
        timeSpentMs: prevEntry.timeSpentMs + (stats?.timeSpentMs ?? 0),
      };
      const allDone =
        updatedEntry.meetCompleted &&
        updatedEntry.drawCompleted &&
        updatedEntry.recognitionCompleted;
      const completedSounds =
        allDone && !s5.completedSounds.includes(sound)
          ? [...s5.completedSounds, sound]
          : s5.completedSounds;
      return {
        ...p,
        xp: p.xp + 10,
        coins: p.coins + 3,
        stage5Progress: {
          ...s5,
          completedSounds,
          graphemes: {
            ...prevGraphemes,
            [sound]: updatedEntry,
          },
        },
      };
    });
  };

  const recordStage5TraceCase = (sound: Stage5SoundId, caseType: 'upper' | 'lower') => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const prevGraphemes = s5.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[sound] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const upperTraced = prevEntry.upperTraced || caseType === 'upper';
      const lowerTraced = prevEntry.lowerTraced || caseType === 'lower';
      const drawCompleted = prevEntry.drawCompleted || (upperTraced && lowerTraced);
      return {
        ...p,
        stage5Progress: {
          ...s5,
          graphemes: {
            ...prevGraphemes,
            [sound]: {
              ...prevEntry,
              upperTraced,
              lowerTraced,
              drawCompleted,
            },
          },
        },
      };
    });
  };

  const recordStage5WordCompleted = (
    groupId: Stage5WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const wl = s5.wordLearning ?? defaultStage5WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const alreadyDone = prevGroup.completedEntryIds.includes(entryId);
      const completedEntryIds = alreadyDone
        ? prevGroup.completedEntryIds
        : [...prevGroup.completedEntryIds, entryId];
      const lessonDone =
        Boolean(prevGroup.lessonCompleted) || completedEntryIds.length >= totalWordsInGroup;
      const practice = prevGroup.practice ?? {};
      const allPracticeDone = isStage5GroupPracticeComplete(practice);
      const nowComplete = prevGroup.completed || (lessonDone && allPracticeDone);
      const completedGroups =
        nowComplete && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;
      const globalWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      return {
        ...p,
        xp: p.xp + (alreadyDone ? 0 : 10),
        coins: p.coins + (alreadyDone ? 0 : 5),
        wordsMastered: globalWords,
        stage5Progress: {
          ...s5,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds,
                lessonCompleted: lessonDone,
                completed: nowComplete,
                completedAt: nowComplete
                  ? prevGroup.completedAt ?? new Date().toISOString()
                  : prevGroup.completedAt,
              },
            },
          },
        },
      };
    });
  };

  const recordStage5PracticeQuestion = (
    groupId: Stage5WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const wl = s5.wordLearning ?? defaultStage5WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        stage5Progress: {
          ...s5,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: {
                  ...prevPractice,
                  [activityId]: {
                    ...prevAct,
                    score: vals.reduce((sum, q) => sum + q.score, 0),
                    correctCount: vals.filter((q) => q.completed).length,
                    firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
                    retries: vals.reduce((sum, q) => sum + q.retries, 0),
                    timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
                    questions: nextQuestions,
                  },
                },
              },
            },
          },
        },
      };
    });
  };

  const completeStage5PracticeActivity = (
    groupId: Stage5WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    let willCompleteGroup = false;
    let wasGroupAlreadyDone = false;
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const wl = s5.wordLearning ?? defaultStage5WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextPractice: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>> = {
        ...prevPractice,
        [activityId]: {
          ...prevAct,
          completed: true,
          timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
          completedAt: prevAct.completedAt ?? new Date().toISOString(),
        },
      };
      wasGroupAlreadyDone = prevGroup.completed;
      const nowGroupDone = wasGroupAlreadyDone || isStage5GroupPracticeComplete(nextPractice);
      willCompleteGroup = nowGroupDone;
      const completedGroups =
        nowGroupDone && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;
      return {
        ...p,
        xp: p.xp + (prevAct.completed ? 5 : 25),
        coins: p.coins + (prevAct.completed ? 2 : 10),
        stage5Progress: {
          ...s5,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completed: nowGroupDone,
                completedAt: nowGroupDone
                  ? prevGroup.completedAt ?? new Date().toISOString()
                  : prevGroup.completedAt,
                practice: nextPractice,
              },
            },
          },
        },
      };
    });
    const levelNum = getGroupActivityLevel(STAGE5_WORD_GROUP_LEVELS, groupId, activityId);
    triggerLevelCelebration({
      key: `stage5-level${levelNum}`,
      stage: 5,
      level: levelNum,
      xpEarned: willCompleteGroup && !wasGroupAlreadyDone ? 60 : 20,
      starsEarned: 3,
    });
  };

  const recordStage5WeakWord = (word: string) => {
    const clean = word.trim().toLowerCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const prev = s5.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage5Progress: {
          ...s5,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage5Revision = (words: string[]) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const wasDone = Boolean(s5.revisionCompleted);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage5Progress: {
          ...s5,
          revisionCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage5-level18', stage: 5, level: 18, xpEarned: 60, starsEarned: 3 });
  };

  const completeStage5Mastery = (words: string[]) => {
    updateActiveProfile((p) => {
      const s5 = p.stage5Progress ?? defaultStage5Progress();
      const wasDone = Boolean(s5.masteryCompleted);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 20 : 80),
        coins: p.coins + (wasDone ? 10 : 40),
        wordsMastered: mergedWords,
        stage5Progress: {
          ...s5,
          masteryCompleted: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage5-level19', stage: 5, level: 19, xpEarned: 80, starsEarned: 3 });
  };

  const completeStage6Pattern = (pattern: Stage6VowelId) => {
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const prev = s6.completedPatterns ?? [];
      const isNew = !prev.includes(pattern);
      const next = isNew ? [...prev, pattern] : prev;
      const allDone = STAGE6_VOWEL_ORDER.every((v) => next.includes(v));
      return {
        ...p,
        xp: p.xp + (isNew ? 15 : 0),
        coins: p.coins + (isNew ? 8 : 0),
        stage6Progress: {
          ...s6,
          completedPatterns: next,
          level1Completed: Boolean(s6.level1Completed) || allDone,
        },
      };
    });
  };

  const recordStage6WordExplored = (word: string) => {
    const clean = word.toLowerCase().trim();
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const prev = s6.exploredWords ?? [];
      const isNew = !prev.includes(clean);
      const next = isNew ? [...prev, clean] : prev;
      const prevMastered = p.wordsMastered ?? [];
      const nextMastered = prevMastered.includes(clean) ? prevMastered : [...prevMastered, clean];
      const allDone = next.length >= STAGE6_TOTAL_WORDS;
      return {
        ...p,
        xp: p.xp + (isNew ? 8 : 0),
        coins: p.coins + (isNew ? 4 : 0),
        wordsMastered: nextMastered,
        stage6Progress: {
          ...s6,
          exploredWords: next,
          level2Completed: Boolean(s6.level2Completed) || allDone,
        },
      };
    });
  };

  const completeStage6Level2 = () => {
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const wasDone = Boolean(s6.level2Completed);
      return {
        ...p,
        xp: p.xp + (wasDone ? 5 : 35),
        coins: p.coins + (wasDone ? 2 : 18),
        stage6Progress: {
          ...s6,
          level2Completed: true,
        },
      };
    });
    triggerLevelCelebration({ key: 'stage6-level2', stage: 6, level: 2, xpEarned: 35, starsEarned: 3 });
  };

  const stage6ActivityKey = (level: 3 | 4 | 5) =>
    level === 3 ? 'missingVowel' : level === 4 ? 'pictureMatch' : 'listenAndType';

  const recordStage6ActivityQuestion = (
    level: 3 | 4 | 5,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    const key = stage6ActivityKey(level);
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const prevAct: Stage2PracticeActivityProgress = s6[key] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (outcome.correctOnFirstAttempt ? 15 : 8),
        coins: p.coins + (outcome.correctOnFirstAttempt ? 8 : 4),
        stage6Progress: {
          ...s6,
          [key]: {
            ...prevAct,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage6ActivityLevel = (level: 3 | 4 | 5, totalTimeSpentMs: number) => {
    const key = stage6ActivityKey(level);
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const prevAct: Stage2PracticeActivityProgress = s6[key] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const wasDone = prevAct.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage6Progress: {
          ...s6,
          [key]: {
            ...prevAct,
            completed: true,
            timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
            completedAt: prevAct.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: `stage6-level${level}`, stage: 6, level, xpEarned: 50, starsEarned: 3 });
  };

  const completeStage6Activity = (
    grapheme: Stage6VowelId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => {
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const prevGraphemes = s6.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[grapheme] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedEntry: Stage2LetterProgress = {
        ...prevEntry,
        meetCompleted: prevEntry.meetCompleted || activity === 'meet',
        drawCompleted: prevEntry.drawCompleted || activity === 'draw',
        recognitionCompleted: prevEntry.recognitionCompleted || activity === 'recognition',
        attempts: prevEntry.attempts + (stats?.attempts ?? 0),
        recognitionAccuracy: Math.max(prevEntry.recognitionAccuracy, stats?.accuracy ?? 0),
        timeSpentMs: prevEntry.timeSpentMs + (stats?.timeSpentMs ?? 0),
      };
      const allDone =
        updatedEntry.meetCompleted &&
        updatedEntry.drawCompleted &&
        updatedEntry.recognitionCompleted;
      const completedPatterns =
        allDone && !s6.completedPatterns.includes(grapheme)
          ? [...s6.completedPatterns, grapheme]
          : s6.completedPatterns;
      return {
        ...p,
        xp: p.xp + 10,
        coins: p.coins + 3,
        stage6Progress: {
          ...s6,
          completedPatterns,
          graphemes: {
            ...prevGraphemes,
            [grapheme]: updatedEntry,
          },
        },
      };
    });
  };

  const recordStage6TraceCase = (grapheme: Stage6VowelId, caseType: 'upper' | 'lower') => {
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const prevGraphemes = s6.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[grapheme] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const upperTraced = prevEntry.upperTraced || caseType === 'upper';
      const lowerTraced = prevEntry.lowerTraced || caseType === 'lower';
      const drawCompleted = prevEntry.drawCompleted || (upperTraced && lowerTraced);
      return {
        ...p,
        stage6Progress: {
          ...s6,
          graphemes: {
            ...prevGraphemes,
            [grapheme]: {
              ...prevEntry,
              upperTraced,
              lowerTraced,
              drawCompleted,
            },
          },
        },
      };
    });
  };

  const recordStage6WordCompleted = (
    groupId: Stage6WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const wl = s6.wordLearning ?? defaultStage6WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const alreadyDone = prevGroup.completedEntryIds.includes(entryId);
      const completedEntryIds = alreadyDone
        ? prevGroup.completedEntryIds
        : [...prevGroup.completedEntryIds, entryId];
      const lessonDone =
        Boolean(prevGroup.lessonCompleted) || completedEntryIds.length >= totalWordsInGroup;
      const practice = prevGroup.practice ?? {};
      const allPracticeDone = isStage6GroupPracticeComplete(practice);
      const nowComplete = prevGroup.completed || (lessonDone && allPracticeDone);
      const completedGroups =
        nowComplete && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;
      const globalWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      return {
        ...p,
        xp: p.xp + (alreadyDone ? 0 : 10),
        coins: p.coins + (alreadyDone ? 0 : 5),
        wordsMastered: globalWords,
        stage6Progress: {
          ...s6,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds,
                lessonCompleted: lessonDone,
                completed: nowComplete,
                completedAt: nowComplete
                  ? prevGroup.completedAt ?? new Date().toISOString()
                  : prevGroup.completedAt,
              },
            },
          },
        },
      };
    });
  };

  const recordStage6PracticeQuestion = (
    groupId: Stage6WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const wl = s6.wordLearning ?? defaultStage6WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        stage6Progress: {
          ...s6,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: {
                  ...prevPractice,
                  [activityId]: {
                    ...prevAct,
                    score: vals.reduce((sum, q) => sum + q.score, 0),
                    correctCount: vals.filter((q) => q.completed).length,
                    firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
                    retries: vals.reduce((sum, q) => sum + q.retries, 0),
                    timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
                    questions: nextQuestions,
                  },
                },
              },
            },
          },
        },
      };
    });
  };

  const completeStage6PracticeActivity = (
    groupId: Stage6WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    let willCompleteGroup = false;
    let wasGroupAlreadyDone = false;
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const wl = s6.wordLearning ?? defaultStage6WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextPractice: Partial<Record<Stage2PracticeActivityId, Stage2PracticeActivityProgress>> = {
        ...prevPractice,
        [activityId]: {
          ...prevAct,
          completed: true,
          timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
          completedAt: prevAct.completedAt ?? new Date().toISOString(),
        },
      };
      wasGroupAlreadyDone = prevGroup.completed;
      const nowGroupDone = wasGroupAlreadyDone || isStage6GroupPracticeComplete(nextPractice);
      willCompleteGroup = nowGroupDone;
      const completedGroups =
        nowGroupDone && !wl.completedGroups.includes(groupId)
          ? [...wl.completedGroups, groupId]
          : wl.completedGroups;
      return {
        ...p,
        xp: p.xp + (prevAct.completed ? 5 : 25),
        coins: p.coins + (prevAct.completed ? 2 : 10),
        stage6Progress: {
          ...s6,
          wordLearning: {
            completedGroups,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completed: nowGroupDone,
                completedAt: nowGroupDone
                  ? prevGroup.completedAt ?? new Date().toISOString()
                  : prevGroup.completedAt,
                practice: nextPractice,
              },
            },
          },
        },
      };
    });
    const levelNum = getGroupActivityLevel(STAGE6_WORD_GROUP_LEVELS, groupId, activityId);
    triggerLevelCelebration({
      key: `stage6-level${levelNum}`,
      stage: 6,
      level: levelNum,
      xpEarned: willCompleteGroup && !wasGroupAlreadyDone ? 60 : 20,
      starsEarned: 3,
    });
  };

  const recordStage6PictureQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const prevAct: Stage2PracticeActivityProgress = s6.pictureRecognition ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const nextQuestions = { ...prevAct.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        stage6Progress: {
          ...s6,
          pictureRecognition: {
            ...prevAct,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage6PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const prevAct: Stage2PracticeActivityProgress = s6.pictureRecognition ?? {
        completed: false,
        score: 0,
        correctCount: 0,
        firstAttemptCount: 0,
        retries: 0,
        timeSpentMs: 0,
        questions: {},
      };
      const wasDone = prevAct.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        stage6Progress: {
          ...s6,
          pictureRecognition: {
            ...prevAct,
            completed: true,
            timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
            completedAt: prevAct.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage6-level15', stage: 6, level: 15, xpEarned: 60, starsEarned: 3 });
  };

  const recordStage6WeakWord = (word: string) => {
    const clean = word.trim().toLowerCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const prev = s6.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage6Progress: {
          ...s6,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage6LevelFlag = (level: 13 | 14 | 16 | 17, words: string[] = []) => {
    const key =
      level === 13
        ? 'level13Completed'
        : level === 14
          ? 'level14Completed'
          : level === 16
            ? 'revisionCompleted'
            : 'masteryCompleted';
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const wasDone = Boolean(s6[key]);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage6Progress: {
          ...s6,
          [key]: true,
        },
      };
    });
    triggerLevelCelebration({ key: `stage6-level${level}`, stage: 6, level, xpEarned: 60, starsEarned: 3 });
  };

  const completeStage6Poem = (level: 6 | 7 | 8) => {
    updateActiveProfile((p) => {
      const s6 = p.stage6Progress ?? defaultStage6Progress();
      const key =
        level === 6 ? 'poem6Completed' : level === 7 ? 'poem7Completed' : 'poem8Completed';
      const wasDone = Boolean(s6[key]);
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage6Progress: {
          ...s6,
          [key]: true,
        },
      };
    });
    triggerLevelCelebration({ key: `stage6-level${level}`, stage: 6, level, xpEarned: 50, starsEarned: 3 });
  };


  const completeStage7LevelFlag = (level: 1 | 2 | 24 | 25 | 26, words: string[] = []) => {
    const key =
      level === 1
        ? 'level1Completed'
        : level === 2
          ? 'level2Completed'
          : level === 24
            ? 'level24Completed'
            : level === 25
              ? 'level25Completed'
              : 'masteryCompleted';
    updateActiveProfile((p) => {
      const s7 = p.stage7Progress ?? defaultStage7Progress();
      const wasDone = Boolean(s7[key]);
      const mergedWords = Array.from(
        new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())])
      );
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage7Progress: {
          ...s7,
          [key]: true,
        },
      };
    });
    triggerLevelCelebration({ key: `stage7-level${level}`, stage: 7, level, xpEarned: 60, starsEarned: 3 });
  };

  const recordStage7WordCompleted = (
    groupId: Stage7WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s7 = p.stage7Progress ?? defaultStage7Progress();
      const wl = s7.wordLearning ?? defaultStage7WordLearningProgress();
      const prevGroup = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const isNew = !prevGroup.completedEntryIds.includes(entryId);
      const nextIds = isNew
        ? [...prevGroup.completedEntryIds, entryId]
        : prevGroup.completedEntryIds;
      const groupCompleted = nextIds.length >= totalWordsInGroup;
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      return {
        ...p,
        xp: p.xp + (isNew ? 10 : 0),
        coins: p.coins + (isNew ? 5 : 0),
        wordsMastered: mergedWords,
        stage7Progress: {
          ...s7,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds: nextIds,
                completed: prevGroup.completed || groupCompleted,
                completedAt:
                  prevGroup.completed || groupCompleted
                    ? prevGroup.completedAt ?? new Date().toISOString()
                    : undefined,
              },
            },
          },
        },
      };
    });
  };

  const recordStage7PracticeQuestion = (
    groupId: Stage7WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s7 = p.stage7Progress ?? defaultStage7Progress();
      const wl = s7.wordLearning ?? defaultStage7WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prevAct.questions[outcome.questionId];
      const nextQuestions = {
        ...prevAct.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score: vals.reduce((sum, q) => sum + q.score, 0),
        correctCount: vals.filter((q) => q.completed).length,
        firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
        retries: vals.reduce((sum, q) => sum + q.retries, 0),
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage7Progress: {
          ...s7,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: {
                  ...prevPractice,
                  [activityId]: nextAct,
                },
              },
            },
          },
        },
      };
    });
  };

  const completeStage7PracticeActivity = (
    groupId: Stage7WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    updateActiveProfile((p) => {
      const s7 = p.stage7Progress ?? defaultStage7Progress();
      const wl = s7.wordLearning ?? defaultStage7WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const wasDone = prevAct.completed;
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        completed: true,
        timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
        completedAt: prevAct.completedAt ?? new Date().toISOString(),
      };
      return {
        ...p,
        xp: p.xp + (wasDone ? 5 : 25),
        coins: p.coins + (wasDone ? 2 : 12),
        stage7Progress: {
          ...s7,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: {
                  ...prevPractice,
                  [activityId]: nextAct,
                },
              },
            },
          },
        },
      };
    });
  };

  const recordStage7PictureQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s7 = p.stage7Progress ?? defaultStage7Progress();
      const prev: Stage2PracticeActivityProgress = s7.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prev.questions[outcome.questionId];
      const nextQuestions = {
        ...prev.questions,
        [outcome.questionId]: outcome,
      };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage7Progress: {
          ...s7,
          pictureRecognition: {
            ...prev,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prev.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage7PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s7 = p.stage7Progress ?? defaultStage7Progress();
      const prev: Stage2PracticeActivityProgress = s7.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const wasDone = prev.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage7Progress: {
          ...s7,
          pictureRecognition: {
            ...prev,
            completed: true,
            timeSpentMs: Math.max(prev.timeSpentMs, totalTimeSpentMs),
            completedAt: prev.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage7-level23', stage: 7, level: 23, xpEarned: 50, starsEarned: 3 });
  };

  const recordStage7WeakWord = (word: string) => {
    const clean = word.toLowerCase().trim();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s7 = p.stage7Progress ?? defaultStage7Progress();
      const prev = s7.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage7Progress: {
          ...s7,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage8Activity = (
    grapheme: Stage8PatternId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => {
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const prevGraphemes = s8.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[grapheme] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedEntry: Stage2LetterProgress = {
        ...prevEntry,
        meetCompleted: activity === 'meet' ? true : prevEntry.meetCompleted,
        drawCompleted: activity === 'draw' ? true : prevEntry.drawCompleted,
        recognitionCompleted: activity === 'recognition' ? true : prevEntry.recognitionCompleted,
        attempts: prevEntry.attempts + (stats?.attempts ?? (activity === 'recognition' ? 1 : 0)),
        recognitionAccuracy: stats?.accuracy ?? prevEntry.recognitionAccuracy,
        timeSpentMs: prevEntry.timeSpentMs + (stats?.timeSpentMs ?? 0),
      };
      return {
        ...p,
        xp: p.xp + 15,
        coins: p.coins + 8,
        stage8Progress: {
          ...s8,
          graphemes: { ...prevGraphemes, [grapheme]: updatedEntry },
        },
      };
    });
  };

  const recordStage8TraceCase = (grapheme: Stage8PatternId, caseType: 'upper' | 'lower') => {
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const prevGraphemes = s8.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[grapheme] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedEntry: Stage2LetterProgress = {
        ...prevEntry,
        upperTraced: caseType === 'upper' ? true : prevEntry.upperTraced,
        lowerTraced: caseType === 'lower' ? true : prevEntry.lowerTraced,
      };
      return {
        ...p,
        stage8Progress: {
          ...s8,
          graphemes: { ...prevGraphemes, [grapheme]: updatedEntry },
        },
      };
    });
  };

  const recordStage8WordCompleted = (
    groupId: Stage8WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const wl = s8.wordLearning ?? defaultStage8WordLearningProgress();
      const prevGroup = wl.groups[groupId] ?? { completedEntryIds: [], completed: false };
      const isNew = !prevGroup.completedEntryIds.includes(entryId);
      const nextIds = isNew
        ? [...prevGroup.completedEntryIds, entryId]
        : prevGroup.completedEntryIds;
      const groupCompleted = nextIds.length >= totalWordsInGroup;
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      return {
        ...p,
        xp: p.xp + (isNew ? 10 : 0),
        coins: p.coins + (isNew ? 5 : 0),
        wordsMastered: mergedWords,
        stage8Progress: {
          ...s8,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds: nextIds,
                completed: prevGroup.completed || groupCompleted,
                completedAt:
                  prevGroup.completed || groupCompleted
                    ? prevGroup.completedAt ?? new Date().toISOString()
                    : undefined,
              },
            },
          },
        },
      };
    });
  };

  const recordStage8PracticeQuestion = (
    groupId: Stage8WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const wl = s8.wordLearning ?? defaultStage8WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prevAct.questions[outcome.questionId];
      const nextQuestions = { ...prevAct.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score: vals.reduce((sum, q) => sum + q.score, 0),
        correctCount: vals.filter((q) => q.completed).length,
        firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
        retries: vals.reduce((sum, q) => sum + q.retries, 0),
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage8Progress: {
          ...s8,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: { ...prevPractice, [activityId]: nextAct },
              },
            },
          },
        },
      };
    });
  };

  const completeStage8PracticeActivity = (
    groupId: Stage8WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const wl = s8.wordLearning ?? defaultStage8WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const wasDone = prevAct.completed;
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        completed: true,
        timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
        completedAt: prevAct.completedAt ?? new Date().toISOString(),
      };
      return {
        ...p,
        xp: p.xp + (wasDone ? 5 : 25),
        coins: p.coins + (wasDone ? 2 : 12),
        stage8Progress: {
          ...s8,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: { ...prevPractice, [activityId]: nextAct },
              },
            },
          },
        },
      };
    });
  };

  const recordStage8PictureQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const prev: Stage2PracticeActivityProgress = s8.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prev.questions[outcome.questionId];
      const nextQuestions = { ...prev.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage8Progress: {
          ...s8,
          pictureRecognition: {
            ...prev,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prev.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage8PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const prev: Stage2PracticeActivityProgress = s8.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const wasDone = prev.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage8Progress: {
          ...s8,
          pictureRecognition: {
            ...prev,
            completed: true,
            timeSpentMs: Math.max(prev.timeSpentMs, totalTimeSpentMs),
            completedAt: prev.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage8-level15', stage: 8, level: 15, xpEarned: 50, starsEarned: 3 });
  };

  const recordStage8WeakWord = (word: string) => {
    const clean = word.toLowerCase().trim();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const prev = s8.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage8Progress: {
          ...s8,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage8LevelFlag = (level: 16 | 17 | 18 | 19 | 20 | 21, words: string[] = []) => {
    const key =
      level === 16
        ? 'level16Completed'
        : level === 17
          ? 'level17Completed'
          : level === 18
            ? 'level18Completed'
            : level === 19
              ? 'level19Completed'
              : level === 20
                ? 'level20Completed'
                : 'masteryCompleted';
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const wasDone = Boolean(s8[key]);
      const mergedWords = Array.from(
        new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())])
      );
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage8Progress: {
          ...s8,
          [key]: true,
        },
      };
    });
    triggerLevelCelebration({ key: `stage8-level${level}`, stage: 8, level, xpEarned: 60, starsEarned: 3 });
  };

  const recordWordConnectWord = (
    levelId: WordConnectLevelId,
    word: string,
    totalWordsInLevel: number
  ) => {
    const clean = word.toUpperCase().trim();
    updateActiveProfile((p) => {
      const s8 = p.stage8Progress ?? defaultStage8Progress();
      const wc: WordConnectProgress = s8.wordConnect ?? {
        completedLevels: [],
        foundWordsByLevel: {},
        starsByLevel: {},
        totalScore: 0,
      };
      const prevWords = wc.foundWordsByLevel[levelId] ?? [];
      const isNewWord = !prevWords.includes(clean);
      const nextWords = isNewWord ? [...prevWords, clean] : prevWords;
      const levelDone = nextWords.length >= totalWordsInLevel;
      const wasLevelDone = wc.completedLevels.includes(levelId);
      const nextCompletedLevels =
        levelDone && !wasLevelDone ? [...wc.completedLevels, levelId] : wc.completedLevels;
      const nextStars = levelDone ? 3 : wc.starsByLevel[levelId] ?? 0;

      return {
        ...p,
        xp: p.xp + (isNewWord ? 10 : 0) + (levelDone && !wasLevelDone ? 30 : 0),
        coins: p.coins + (isNewWord ? 5 : 0) + (levelDone && !wasLevelDone ? 15 : 0),
        stage8Progress: {
          ...s8,
          wordConnect: {
            completedLevels: nextCompletedLevels,
            foundWordsByLevel: {
              ...wc.foundWordsByLevel,
              [levelId]: nextWords,
            },
            starsByLevel: {
              ...wc.starsByLevel,
              [levelId]: nextStars,
            },
            totalScore: wc.totalScore + (isNewWord ? 10 : 0),
          },
        },
      };
    });
  };

  const completeStage10Activity = (
    grapheme: Stage10GraphemeId,
    activity: 'meet' | 'draw' | 'recognition',
    stats?: { attempts?: number; accuracy?: number; timeSpentMs?: number }
  ) => {
    updateActiveProfile((p) => {
      const s10 = p.stage10Progress ?? defaultStage10Progress();
      const prevGraphemes = s10.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[grapheme] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedEntry: Stage2LetterProgress = {
        ...prevEntry,
        meetCompleted: activity === 'meet' ? true : prevEntry.meetCompleted,
        drawCompleted: activity === 'draw' ? true : prevEntry.drawCompleted,
        recognitionCompleted: activity === 'recognition' ? true : prevEntry.recognitionCompleted,
        attempts: prevEntry.attempts + (stats?.attempts ?? (activity === 'recognition' ? 1 : 0)),
        recognitionAccuracy: stats?.accuracy ?? prevEntry.recognitionAccuracy,
        timeSpentMs: prevEntry.timeSpentMs + (stats?.timeSpentMs ?? 0),
      };
      return {
        ...p,
        xp: p.xp + 15,
        coins: p.coins + 8,
        stage10Progress: {
          ...s10,
          graphemes: { ...prevGraphemes, [grapheme]: updatedEntry },
        },
      };
    });
  };

  const recordStage10TraceCase = (grapheme: Stage10GraphemeId, caseType: 'upper' | 'lower') => {
    updateActiveProfile((p) => {
      const s10 = p.stage10Progress ?? defaultStage10Progress();
      const prevGraphemes = s10.graphemes ?? {};
      const prevEntry: Stage2LetterProgress = prevGraphemes[grapheme] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const updatedEntry: Stage2LetterProgress = {
        ...prevEntry,
        upperTraced: caseType === 'upper' ? true : prevEntry.upperTraced,
        lowerTraced: caseType === 'lower' ? true : prevEntry.lowerTraced,
      };
      return {
        ...p,
        stage10Progress: {
          ...s10,
          graphemes: { ...prevGraphemes, [grapheme]: updatedEntry },
        },
      };
    });
  };

  const recordStage10WordCompleted = (
    groupId: Stage10WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s10 = p.stage10Progress ?? defaultStage10Progress();
      const wl = s10.wordLearning ?? defaultStage10WordLearningProgress();
      const prevGroup = wl.groups[groupId] ?? { completedEntryIds: [], completed: false };
      const isNew = !prevGroup.completedEntryIds.includes(entryId);
      const nextIds = isNew
        ? [...prevGroup.completedEntryIds, entryId]
        : prevGroup.completedEntryIds;
      const groupCompleted = nextIds.length >= totalWordsInGroup;
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      return {
        ...p,
        xp: p.xp + (isNew ? 10 : 0),
        coins: p.coins + (isNew ? 5 : 0),
        wordsMastered: mergedWords,
        stage10Progress: {
          ...s10,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds: nextIds,
                completed: prevGroup.completed || groupCompleted,
                completedAt:
                  prevGroup.completed || groupCompleted
                    ? prevGroup.completedAt ?? new Date().toISOString()
                    : undefined,
              },
            },
          },
        },
      };
    });
  };

  const recordStage10PracticeQuestion = (
    groupId: Stage10WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s10 = p.stage10Progress ?? defaultStage10Progress();
      const wl = s10.wordLearning ?? defaultStage10WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prevAct.questions[outcome.questionId];
      const nextQuestions = { ...prevAct.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score: vals.reduce((sum, q) => sum + q.score, 0),
        correctCount: vals.filter((q) => q.completed).length,
        firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
        retries: vals.reduce((sum, q) => sum + q.retries, 0),
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage10Progress: {
          ...s10,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: { ...prevPractice, [activityId]: nextAct },
              },
            },
          },
        },
      };
    });
  };

  const completeStage10PracticeActivity = (
    groupId: Stage10WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    updateActiveProfile((p) => {
      const s10 = p.stage10Progress ?? defaultStage10Progress();
      const wl = s10.wordLearning ?? defaultStage10WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const wasDone = prevAct.completed;
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        completed: true,
        timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
        completedAt: prevAct.completedAt ?? new Date().toISOString(),
      };
      return {
        ...p,
        xp: p.xp + (wasDone ? 5 : 25),
        coins: p.coins + (wasDone ? 2 : 12),
        stage10Progress: {
          ...s10,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: { ...prevPractice, [activityId]: nextAct },
              },
            },
          },
        },
      };
    });
  };

  const recordStage10PictureQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s10 = p.stage10Progress ?? defaultStage10Progress();
      const prev: Stage2PracticeActivityProgress = s10.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prev.questions[outcome.questionId];
      const nextQuestions = { ...prev.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage10Progress: {
          ...s10,
          pictureRecognition: {
            ...prev,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prev.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage10PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s10 = p.stage10Progress ?? defaultStage10Progress();
      const prev: Stage2PracticeActivityProgress = s10.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const wasDone = prev.completed;
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        stage10Progress: {
          ...s10,
          pictureRecognition: {
            ...prev,
            completed: true,
            timeSpentMs: Math.max(prev.timeSpentMs, totalTimeSpentMs),
            completedAt: prev.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
    triggerLevelCelebration({ key: 'stage10-level21', stage: 10, level: 21, xpEarned: 50, starsEarned: 3 });
  };

  const recordStage10WeakWord = (word: string) => {
    const clean = word.toLowerCase().trim();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s10 = p.stage10Progress ?? defaultStage10Progress();
      const prev = s10.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage10Progress: {
          ...s10,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage10LevelFlag = (level: 22 | 23 | 24 | 25, words: string[] = []) => {
    const key =
      level === 22
        ? 'level22Completed'
        : level === 23
          ? 'level23Completed'
          : level === 24
            ? 'level24Completed'
            : 'masteryCompleted';
    updateActiveProfile((p) => {
      const s10 = p.stage10Progress ?? defaultStage10Progress();
      const wasDone = Boolean(s10[key]);
      const mergedWords = Array.from(
        new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())])
      );
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage10Progress: {
          ...s10,
          [key]: true,
        },
      };
    });
    triggerLevelCelebration({ key: `stage10-level${level}`, stage: 10, level, xpEarned: 60, starsEarned: 3 });
  };

  const recordStage11ContrastPairExplored = (pairId: string) => {
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const prev = s11.exploredContrastPairs ?? [];
      if (prev.includes(pairId)) return p;
      return {
        ...p,
        xp: p.xp + 10,
        coins: p.coins + 5,
        stage11Progress: {
          ...s11,
          exploredContrastPairs: [...prev, pairId],
        },
      };
    });
  };

  const recordStage11SplitDigraphExplored = (id: string) => {
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const prev = s11.exploredSplitDigraphs ?? [];
      if (prev.includes(id)) return p;
      return {
        ...p,
        xp: p.xp + 10,
        coins: p.coins + 5,
        stage11Progress: {
          ...s11,
          exploredSplitDigraphs: [...prev, id],
        },
      };
    });
  };

  const recordStage11TraceCase = (id: string, letterCase: 'upper' | 'lower') => {
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const prevMap = s11.tracing ?? {};
      const curr: Stage2LetterProgress = prevMap[id] ?? {
        meetCompleted: false,
        drawCompleted: false,
        recognitionCompleted: false,
        attempts: 0,
        recognitionAccuracy: 0,
        timeSpentMs: 0,
      };
      const upperTraced = letterCase === 'upper' ? true : curr.upperTraced;
      const lowerTraced = letterCase === 'lower' ? true : curr.lowerTraced;
      const drawCompleted = Boolean(curr.drawCompleted || (upperTraced && lowerTraced));
      const isNew =
        (letterCase === 'upper' && !curr.upperTraced) ||
        (letterCase === 'lower' && !curr.lowerTraced);
      return {
        ...p,
        xp: p.xp + (isNew ? 12 : 2),
        coins: p.coins + (isNew ? 5 : 1),
        stage11Progress: {
          ...s11,
          tracing: {
            ...prevMap,
            [id]: {
              ...curr,
              upperTraced,
              lowerTraced,
              drawCompleted,
            },
          },
        },
      };
    });
  };

  const recordStage11WordCompleted = (
    groupId: Stage11WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const wl = s11.wordLearning ?? defaultStage11WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const isNew = !prevGroup.completedEntryIds.includes(entryId);
      const nextEntries = isNew
        ? [...prevGroup.completedEntryIds, entryId]
        : prevGroup.completedEntryIds;
      const isNowDone = nextEntries.length >= totalWordsInGroup;
      const mergedWords = Array.from(
        new Set([...(p.wordsMastered ?? []), word.toLowerCase()])
      );
      return {
        ...p,
        xp: p.xp + (isNew ? 15 : 2),
        coins: p.coins + (isNew ? 6 : 1),
        wordsMastered: mergedWords,
        stage11Progress: {
          ...s11,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds: nextEntries,
                completed: prevGroup.completed || isNowDone,
                completedAt:
                  prevGroup.completed || isNowDone
                    ? prevGroup.completedAt ?? new Date().toISOString()
                    : undefined,
              },
            },
          },
        },
      };
    });
  };

  const recordStage11PracticeQuestion = (
    groupId: Stage11WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const wl = s11.wordLearning ?? defaultStage11WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prevAct.questions[outcome.questionId];
      const nextQuestions = { ...prevAct.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score: vals.reduce((sum, q) => sum + q.score, 0),
        correctCount: vals.filter((q) => q.completed).length,
        firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
        retries: vals.reduce((sum, q) => sum + q.retries, 0),
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage11Progress: {
          ...s11,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: { ...prevPractice, [activityId]: nextAct },
              },
            },
          },
        },
      };
    });
  };

  const completeStage11PracticeActivity = (
    groupId: Stage11WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const wl = s11.wordLearning ?? defaultStage11WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? {
        completedEntryIds: [],
        completed: false,
      };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const wasDone = prevAct.completed;
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        completed: true,
        timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
        completedAt: prevAct.completedAt ?? new Date().toISOString(),
      };
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 35),
        coins: p.coins + (wasDone ? 4 : 15),
        stage11Progress: {
          ...s11,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                practice: { ...prevPractice, [activityId]: nextAct },
              },
            },
          },
        },
      };
    });
  };

  const recordStage11PictureQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const prevPic: Stage2PracticeActivityProgress = s11.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prevPic.questions[outcome.questionId];
      const nextQuestions = { ...prevPic.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage11Progress: {
          ...s11,
          pictureRecognition: {
            ...prevPic,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevPic.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage11PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const prevPic: Stage2PracticeActivityProgress = s11.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      return {
        ...p,
        xp: p.xp + (prevPic.completed ? 10 : 40),
        coins: p.coins + (prevPic.completed ? 5 : 20),
        stage11Progress: {
          ...s11,
          pictureRecognition: {
            ...prevPic,
            completed: true,
            timeSpentMs: Math.max(prevPic.timeSpentMs, totalTimeSpentMs),
            completedAt: prevPic.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
  };

  const recordStage11WeakWord = (word: string) => {
    const clean = word.trim().toUpperCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const prev = s11.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage11Progress: {
          ...s11,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage11LevelFlag = (
    level: 1 | 2 | 3 | 18 | 20 | 21,
    words: string[] = []
  ) => {
    const key =
      level === 1
        ? 'level1Completed'
        : level === 2
          ? 'level2Completed'
          : level === 3
            ? 'level3Completed'
            : level === 18
              ? 'level18Completed'
              : level === 20
                ? 'level20Completed'
                : 'masteryCompleted';
    updateActiveProfile((p) => {
      const s11 = p.stage11Progress ?? defaultStage11Progress();
      const wasDone = Boolean(s11[key]);
      const mergedWords = Array.from(
        new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())])
      );
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage11Progress: {
          ...s11,
          [key]: true,
        },
      };
    });
    triggerLevelCelebration({ key: `stage11-level${level}`, stage: 11, level, xpEarned: 60, starsEarned: 3 });
  };

  const recordStage12SoundExplored = (soundKey: string) => {
    updateActiveProfile((p) => {
      const s12 = p.stage12Progress ?? defaultStage12Progress();
      const prev = s12.exploredSounds ?? [];
      if (prev.includes(soundKey)) return p;
      return {
        ...p,
        xp: p.xp + 10,
        coins: p.coins + 5,
        stage12Progress: { ...s12, exploredSounds: [...prev, soundKey] },
      };
    });
  };

  const recordStage12WordCompleted = (
    groupId: Stage12WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s12 = p.stage12Progress ?? defaultStage12Progress();
      const wl = s12.wordLearning ?? defaultStage12WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? { completedEntryIds: [], completed: false };
      const isNew = !prevGroup.completedEntryIds.includes(entryId);
      const nextEntries = isNew ? [...prevGroup.completedEntryIds, entryId] : prevGroup.completedEntryIds;
      const isNowDone = nextEntries.length >= totalWordsInGroup;
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      return {
        ...p,
        xp: p.xp + (isNew ? 15 : 2),
        coins: p.coins + (isNew ? 6 : 1),
        wordsMastered: mergedWords,
        stage12Progress: {
          ...s12,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds: nextEntries,
                completed: prevGroup.completed || isNowDone,
                completedAt: prevGroup.completed || isNowDone ? prevGroup.completedAt ?? new Date().toISOString() : undefined,
              },
            },
          },
        },
      };
    });
  };

  const recordStage12PracticeQuestion = (
    groupId: Stage12WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s12 = p.stage12Progress ?? defaultStage12Progress();
      const wl = s12.wordLearning ?? defaultStage12WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? { completedEntryIds: [], completed: false };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? { ...EMPTY_STAGE7_ACT, questions: {} };
      const prevQ = prevAct.questions[outcome.questionId];
      const nextQuestions = { ...prevAct.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score: vals.reduce((sum, q) => sum + q.score, 0),
        correctCount: vals.filter((q) => q.completed).length,
        firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
        retries: vals.reduce((sum, q) => sum + q.retries, 0),
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage12Progress: {
          ...s12,
          wordLearning: {
            ...wl,
            groups: { ...wl.groups, [groupId]: { ...prevGroup, practice: { ...prevPractice, [activityId]: nextAct } } },
          },
        },
      };
    });
  };

  const completeStage12PracticeActivity = (
    groupId: Stage12WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    updateActiveProfile((p) => {
      const s12 = p.stage12Progress ?? defaultStage12Progress();
      const wl = s12.wordLearning ?? defaultStage12WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? { completedEntryIds: [], completed: false };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? { ...EMPTY_STAGE7_ACT, questions: {} };
      const wasDone = prevAct.completed;
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        completed: true,
        timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
        completedAt: prevAct.completedAt ?? new Date().toISOString(),
      };
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 35),
        coins: p.coins + (wasDone ? 4 : 15),
        stage12Progress: {
          ...s12,
          wordLearning: {
            ...wl,
            groups: { ...wl.groups, [groupId]: { ...prevGroup, practice: { ...prevPractice, [activityId]: nextAct } } },
          },
        },
      };
    });
  };

  const recordStage12PictureQuestion = (outcome: Stage2PracticeQuestionOutcome, timeSpentDeltaMs = 0) => {
    updateActiveProfile((p) => {
      const s12 = p.stage12Progress ?? defaultStage12Progress();
      const prevPic: Stage2PracticeActivityProgress = s12.pictureRecognition ?? { ...EMPTY_STAGE7_ACT, questions: {} };
      const prevQ = prevPic.questions[outcome.questionId];
      const nextQuestions = { ...prevPic.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage12Progress: {
          ...s12,
          pictureRecognition: {
            ...prevPic,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevPic.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage12PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s12 = p.stage12Progress ?? defaultStage12Progress();
      const prevPic: Stage2PracticeActivityProgress = s12.pictureRecognition ?? { ...EMPTY_STAGE7_ACT, questions: {} };
      return {
        ...p,
        xp: p.xp + (prevPic.completed ? 10 : 40),
        coins: p.coins + (prevPic.completed ? 5 : 20),
        stage12Progress: {
          ...s12,
          pictureRecognition: {
            ...prevPic,
            completed: true,
            timeSpentMs: Math.max(prevPic.timeSpentMs, totalTimeSpentMs),
            completedAt: prevPic.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
  };

  const recordStage12WeakWord = (word: string) => {
    const clean = word.trim().toUpperCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s12 = p.stage12Progress ?? defaultStage12Progress();
      const prev = s12.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return { ...p, stage12Progress: { ...s12, weakWords: [...prev, clean] } };
    });
  };

  const completeStage12LevelFlag = (level: 1 | 2 | 26 | 27, words: string[] = []) => {
    const key =
      level === 1 ? 'level1Completed' : level === 2 ? 'level2Completed' : level === 26 ? 'level26Completed' : 'masteryCompleted';
    updateActiveProfile((p) => {
      const s12 = p.stage12Progress ?? defaultStage12Progress();
      const wasDone = Boolean(s12[key]);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage12Progress: { ...s12, [key]: true },
      };
    });
    triggerLevelCelebration({ key: `stage12-level${level}`, stage: 12, level, xpEarned: 60, starsEarned: 3 });
  };

  const recordStage13SoundExplored = (soundLabel: string) => {
    updateActiveProfile((p) => {
      const s13 = p.stage13Progress ?? defaultStage13Progress();
      const prev = s13.exploredSounds ?? [];
      if (prev.includes(soundLabel)) return p;
      return {
        ...p,
        xp: p.xp + 10,
        coins: p.coins + 5,
        stage13Progress: { ...s13, exploredSounds: [...prev, soundLabel] },
      };
    });
  };

  const recordStage13WordCompleted = (
    groupId: Stage13WordGroupId,
    entryId: string,
    word: string,
    totalWordsInGroup: number
  ) => {
    updateActiveProfile((p) => {
      const s13 = p.stage13Progress ?? defaultStage13Progress();
      const wl = s13.wordLearning ?? defaultStage13WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? { completedEntryIds: [], completed: false };
      const isNew = !prevGroup.completedEntryIds.includes(entryId);
      const nextEntries = isNew ? [...prevGroup.completedEntryIds, entryId] : prevGroup.completedEntryIds;
      const isNowDone = nextEntries.length >= totalWordsInGroup;
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), word.toLowerCase()]));
      return {
        ...p,
        xp: p.xp + (isNew ? 15 : 2),
        coins: p.coins + (isNew ? 6 : 1),
        wordsMastered: mergedWords,
        stage13Progress: {
          ...s13,
          wordLearning: {
            ...wl,
            groups: {
              ...wl.groups,
              [groupId]: {
                ...prevGroup,
                completedEntryIds: nextEntries,
                completed: prevGroup.completed || isNowDone,
                completedAt: prevGroup.completed || isNowDone ? prevGroup.completedAt ?? new Date().toISOString() : undefined,
              },
            },
          },
        },
      };
    });
  };

  const recordStage13PracticeQuestion = (
    groupId: Stage13WordGroupId,
    activityId: Stage2PracticeActivityId,
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s13 = p.stage13Progress ?? defaultStage13Progress();
      const wl = s13.wordLearning ?? defaultStage13WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? { completedEntryIds: [], completed: false };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? { ...EMPTY_STAGE7_ACT, questions: {} };
      const prevQ = prevAct.questions[outcome.questionId];
      const nextQuestions = { ...prevAct.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        score: vals.reduce((sum, q) => sum + q.score, 0),
        correctCount: vals.filter((q) => q.completed).length,
        firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
        retries: vals.reduce((sum, q) => sum + q.retries, 0),
        timeSpentMs: prevAct.timeSpentMs + Math.max(0, timeSpentDeltaMs),
        questions: nextQuestions,
      };
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage13Progress: {
          ...s13,
          wordLearning: {
            ...wl,
            groups: { ...wl.groups, [groupId]: { ...prevGroup, practice: { ...prevPractice, [activityId]: nextAct } } },
          },
        },
      };
    });
  };

  const completeStage13PracticeActivity = (
    groupId: Stage13WordGroupId,
    activityId: Stage2PracticeActivityId,
    totalTimeSpentMs: number
  ) => {
    updateActiveProfile((p) => {
      const s13 = p.stage13Progress ?? defaultStage13Progress();
      const wl = s13.wordLearning ?? defaultStage13WordLearningProgress();
      const prevGroup: Stage2WordGroupProgress = wl.groups[groupId] ?? { completedEntryIds: [], completed: false };
      const prevPractice = prevGroup.practice ?? {};
      const prevAct: Stage2PracticeActivityProgress = prevPractice[activityId] ?? { ...EMPTY_STAGE7_ACT, questions: {} };
      const wasDone = prevAct.completed;
      const nextAct: Stage2PracticeActivityProgress = {
        ...prevAct,
        completed: true,
        timeSpentMs: Math.max(prevAct.timeSpentMs, totalTimeSpentMs),
        completedAt: prevAct.completedAt ?? new Date().toISOString(),
      };
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 35),
        coins: p.coins + (wasDone ? 4 : 15),
        stage13Progress: {
          ...s13,
          wordLearning: {
            ...wl,
            groups: { ...wl.groups, [groupId]: { ...prevGroup, practice: { ...prevPractice, [activityId]: nextAct } } },
          },
        },
      };
    });
  };

  const recordStage13PictureQuestion = (outcome: Stage2PracticeQuestionOutcome, timeSpentDeltaMs = 0) => {
    updateActiveProfile((p) => {
      const s13 = p.stage13Progress ?? defaultStage13Progress();
      const prevPic: Stage2PracticeActivityProgress = s13.pictureRecognition ?? { ...EMPTY_STAGE7_ACT, questions: {} };
      const prevQ = prevPic.questions[outcome.questionId];
      const nextQuestions = { ...prevPic.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage13Progress: {
          ...s13,
          pictureRecognition: {
            ...prevPic,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevPic.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage13PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s13 = p.stage13Progress ?? defaultStage13Progress();
      const prevPic: Stage2PracticeActivityProgress = s13.pictureRecognition ?? { ...EMPTY_STAGE7_ACT, questions: {} };
      return {
        ...p,
        xp: p.xp + (prevPic.completed ? 10 : 40),
        coins: p.coins + (prevPic.completed ? 5 : 20),
        stage13Progress: {
          ...s13,
          pictureRecognition: {
            ...prevPic,
            completed: true,
            timeSpentMs: Math.max(prevPic.timeSpentMs, totalTimeSpentMs),
            completedAt: prevPic.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
  };

  const recordStage13WeakWord = (word: string) => {
    const clean = word.trim().toUpperCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s13 = p.stage13Progress ?? defaultStage13Progress();
      const prev = s13.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return { ...p, stage13Progress: { ...s13, weakWords: [...prev, clean] } };
    });
  };

  const completeStage13LevelFlag = (level: 1 | 2 | 28 | 29, words: string[] = []) => {
    const key =
      level === 1 ? 'level1Completed' : level === 2 ? 'level2Completed' : level === 28 ? 'level28Completed' : 'masteryCompleted';
    updateActiveProfile((p) => {
      const s13 = p.stage13Progress ?? defaultStage13Progress();
      const wasDone = Boolean(s13[key]);
      const mergedWords = Array.from(new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())]));
      return {
        ...p,
        xp: p.xp + (wasDone ? 15 : 60),
        coins: p.coins + (wasDone ? 5 : 30),
        wordsMastered: mergedWords,
        stage13Progress: { ...s13, [key]: true },
      };
    });
    triggerLevelCelebration({ key: `stage13-level${level}`, stage: 13, level, xpEarned: 60, starsEarned: 3 });
  };

  const completeStage14Level = (level: Stage14RoadmapLevelNumber, words: string[] = []) => {
    updateActiveProfile((p) => {
      const s14 = p.stage14Progress ?? defaultStage14Progress();
      const prev = s14.completedLevels ?? [];
      const wasDone = prev.includes(level);
      const nextCompleted = wasDone ? prev : [...prev, level];
      const mergedWords = Array.from(
        new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())])
      );
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        wordsMastered: mergedWords,
        stage14Progress: {
          ...s14,
          completedLevels: nextCompleted,
          masteryCompleted: level === 30 ? true : s14.masteryCompleted,
        },
      };
    });
    triggerLevelCelebration({
      key: `stage14-level${level}`,
      stage: 14,
      level,
      xpEarned: 50,
      starsEarned: 3,
    });
  };

  const recordStage14PictureQuestion = (
    outcome: Stage2PracticeQuestionOutcome,
    timeSpentDeltaMs = 0
  ) => {
    updateActiveProfile((p) => {
      const s14 = p.stage14Progress ?? defaultStage14Progress();
      const prevPic: Stage2PracticeActivityProgress = s14.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevQ = prevPic.questions[outcome.questionId];
      const nextQuestions = { ...prevPic.questions, [outcome.questionId]: outcome };
      const vals = Object.values(nextQuestions);
      return {
        ...p,
        xp: p.xp + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 10 : 5),
        coins: p.coins + (prevQ?.completed ? 0 : outcome.correctOnFirstAttempt ? 5 : 2),
        stage14Progress: {
          ...s14,
          pictureRecognition: {
            ...prevPic,
            score: vals.reduce((sum, q) => sum + q.score, 0),
            correctCount: vals.filter((q) => q.completed).length,
            firstAttemptCount: vals.filter((q) => q.correctOnFirstAttempt).length,
            retries: vals.reduce((sum, q) => sum + q.retries, 0),
            timeSpentMs: prevPic.timeSpentMs + Math.max(0, timeSpentDeltaMs),
            questions: nextQuestions,
          },
        },
      };
    });
  };

  const completeStage14PictureRecognition = (totalTimeSpentMs: number) => {
    updateActiveProfile((p) => {
      const s14 = p.stage14Progress ?? defaultStage14Progress();
      const prevPic: Stage2PracticeActivityProgress = s14.pictureRecognition ?? {
        ...EMPTY_STAGE7_ACT,
        questions: {},
      };
      const prevLevels = s14.completedLevels ?? [];
      return {
        ...p,
        xp: p.xp + (prevPic.completed ? 10 : 40),
        coins: p.coins + (prevPic.completed ? 5 : 20),
        stage14Progress: {
          ...s14,
          completedLevels: prevLevels.includes(27) ? prevLevels : [...prevLevels, 27],
          pictureRecognition: {
            ...prevPic,
            completed: true,
            timeSpentMs: Math.max(prevPic.timeSpentMs, totalTimeSpentMs),
            completedAt: prevPic.completedAt ?? new Date().toISOString(),
          },
        },
      };
    });
  };

  const recordStage14WeakWord = (word: string) => {
    const clean = word.trim().toUpperCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s14 = p.stage14Progress ?? defaultStage14Progress();
      const prev = s14.weakWords ?? [];
      if (prev.includes(clean)) return p;
      return {
        ...p,
        stage14Progress: {
          ...s14,
          weakWords: [...prev, clean],
        },
      };
    });
  };

  const completeStage15Level = (level: Stage15RoadmapLevelNumber, words: string[] = []) => {
    updateActiveProfile((p) => {
      const s15 = p.stage15Progress ?? defaultStage15Progress();
      const prev = s15.completedLevels ?? [];
      const wasDone = prev.includes(level);
      const nextCompleted = wasDone ? prev : [...prev, level];
      const mergedWords = Array.from(
        new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())])
      );
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        wordsMastered: mergedWords,
        stage15Progress: {
          ...s15,
          completedLevels: nextCompleted,
          masteryCompleted: level === 26 ? true : s15.masteryCompleted,
        },
      };
    });
    triggerLevelCelebration({
      key: `stage15-level${level}`,
      stage: 15,
      level,
      xpEarned: 50,
      starsEarned: 3,
    });
  };

  const recordStage15WordRevision = (
    word: string,
    correct: boolean,
    initialIntroduce = false
  ) => {
    const clean = word.trim().toUpperCase();
    if (!clean) return;
    updateActiveProfile((p) => {
      const s15 = p.stage15Progress ?? defaultStage15Progress();
      const prevMap = s15.wordRevisions ?? {};
      const nextRec = computeNextRevisionRecord(
        prevMap[clean],
        clean,
        correct,
        Date.now(),
        initialIntroduce
      );
      const prevWeak = s15.weakWords ?? [];
      const nextWeak =
        !correct && !prevWeak.includes(clean) ? [...prevWeak, clean] : prevWeak;
      return {
        ...p,
        xp: p.xp + (initialIntroduce ? 2 : correct ? 8 : 2),
        coins: p.coins + (initialIntroduce ? 1 : correct ? 4 : 1),
        stage15Progress: {
          ...s15,
          wordRevisions: {
            ...prevMap,
            [clean]: nextRec,
          },
          weakWords: nextWeak,
        },
      };
    });
  };

  const completeStage16Level = (level: Stage16RoadmapLevelNumber, words: string[] = []) => {
    updateActiveProfile((p) => {
      const s16 = p.stage16Progress ?? defaultStage16Progress();
      const prev = s16.completedLevels ?? [];
      const wasDone = prev.includes(level);
      const nextCompleted = wasDone ? prev : [...prev, level];
      const mergedWords = Array.from(
        new Set([...(p.wordsMastered ?? []), ...words.map((w) => w.toLowerCase())])
      );
      return {
        ...p,
        xp: p.xp + (wasDone ? 10 : 50),
        coins: p.coins + (wasDone ? 5 : 25),
        wordsMastered: mergedWords,
        stage16Progress: {
          ...s16,
          completedLevels: nextCompleted,
          masteryCompleted: level === 30 ? true : s16.masteryCompleted,
        },
      };
    });
    triggerLevelCelebration({
      key: `stage16-level${level}`,
      stage: 16,
      level,
      xpEarned: 50,
      starsEarned: 3,
    });
  };

  return (
    <AppContext.Provider
      value={{
        profiles: state.profiles,
        activeProfile,
        settings: state.settings,
        createProfile,
        selectProfile,
        signOutProfile,
        updateAvatar,
        toggleSetting,
        setVolume,
        isUnitUnlocked,
        isStageUnlocked,
        setCurrentUnit,
        completeUnitStep,
        completeUnitMastery,
        recordSkillAttempt,
        recordAdaptiveOutcome,
        claimDailyQuest,
        toggleTrickyWordMastered,
        saveStageAssessment,
        saveFinalAssessment,
        buyShopItem,
        recordSatpinLetter,
        recordSatpinTrace,
        recordSatpinWordGroupWord,
        completeSatpinWordLesson,
        completeSatpinOptionalActivity,
        completeSatpinStep,
        completeStage2Activity,
        recordStage2TraceCase,
        completeStage3Activity,
        recordStage3TraceCase,
        recordStage2WordCompleted,
        recordStage2PracticeQuestion,
        completeStage2PracticeActivity,
        recordStage2PictureAssessmentQuestion,
        completeStage2PictureAssessment,
        recordStage2WeakWord,
        completeStage2Revision,
        completeStage2Mastery,
        recordStage3WordCompleted,
        recordStage3PracticeQuestion,
        completeStage3PracticeActivity,
        recordStage3ImageLearnItem,
        completeStage3ImageLearn,
        recordStage3ImageChallengeQuestion,
        completeStage3ImageChallenge,
        recordStage3WeakWord,
        completeStage3Revision,
        completeStage3Mastery,
        completeStage4Activity,
        recordStage4TraceCase,
        recordStage4WordCompleted,
        recordStage4PracticeQuestion,
        completeStage4PracticeActivity,
        recordStage4ImageLearnItem,
        completeStage4ImageLearn,
        recordStage4ImageChallengeQuestion,
        completeStage4ImageChallenge,
        recordStage4WeakWord,
        completeStage4Revision,
        completeStage4Mastery,
        recordStage4SentenceRead,
        completeStage4SentenceReading,
        completeStage4BugPoem,
        completeStage4PoemReading,
        completeStage5Sound,
        recordStage5WordExplored,
        completeStage5Level2,
        recordStage5WordBuilderQuestion,
        completeStage5WordBuilder,
        recordStage5PictureQuestion,
        completeStage5PictureRecognition,
        completeStage5Poem,
        completeStage5Activity,
        recordStage5TraceCase,
        recordStage5WordCompleted,
        recordStage5PracticeQuestion,
        completeStage5PracticeActivity,
        recordStage5WeakWord,
        completeStage5Revision,
        completeStage5Mastery,
        completeStage6Pattern,
        recordStage6WordExplored,
        completeStage6Level2,
        recordStage6ActivityQuestion,
        completeStage6ActivityLevel,
        completeStage6Poem,
        completeStage6Activity,
        recordStage6TraceCase,
        recordStage6WordCompleted,
        recordStage6PracticeQuestion,
        completeStage6PracticeActivity,
        recordStage6PictureQuestion,
        completeStage6PictureRecognition,
        recordStage6WeakWord,
        completeStage6LevelFlag,
        completeStage7LevelFlag,
        recordStage7WordCompleted,
        recordStage7PracticeQuestion,
        completeStage7PracticeActivity,
        recordStage7PictureQuestion,
        completeStage7PictureRecognition,
        recordStage7WeakWord,
        completeStage8Activity,
        recordStage8TraceCase,
        recordStage8WordCompleted,
        recordStage8PracticeQuestion,
        completeStage8PracticeActivity,
        recordStage8PictureQuestion,
        completeStage8PictureRecognition,
        recordStage8WeakWord,
        completeStage8LevelFlag,
        recordWordConnectWord,
        completeStage9Activity,
        recordStage9TraceCase,
        recordStage9WordCompleted,
        recordStage9PracticeQuestion,
        completeStage9PracticeActivity,
        recordStage9PictureQuestion,
        completeStage9PictureRecognition,
        recordStage9WeakWord,
        completeStage9LevelFlag,
        recordWordSearchWord,
        completeStage10Activity,
        recordStage10TraceCase,
        recordStage10WordCompleted,
        recordStage10PracticeQuestion,
        completeStage10PracticeActivity,
        recordStage10PictureQuestion,
        completeStage10PictureRecognition,
        recordStage10WeakWord,
        completeStage10LevelFlag,
        recordStage11ContrastPairExplored,
        recordStage11SplitDigraphExplored,
        recordStage11TraceCase,
        recordStage11WordCompleted,
        recordStage11PracticeQuestion,
        completeStage11PracticeActivity,
        recordStage11PictureQuestion,
        completeStage11PictureRecognition,
        recordStage11WeakWord,
        completeStage11LevelFlag,
        recordStage12SoundExplored,
        recordStage12WordCompleted,
        recordStage12PracticeQuestion,
        completeStage12PracticeActivity,
        recordStage12PictureQuestion,
        completeStage12PictureRecognition,
        recordStage12WeakWord,
        completeStage12LevelFlag,
        recordStage13SoundExplored,
        recordStage13WordCompleted,
        recordStage13PracticeQuestion,
        completeStage13PracticeActivity,
        recordStage13PictureQuestion,
        completeStage13PictureRecognition,
        recordStage13WeakWord,
        completeStage13LevelFlag,
        completeStage14Level,
        recordStage14PictureQuestion,
        completeStage14PictureRecognition,
        recordStage14WeakWord,
        completeStage15Level,
        recordStage15WordRevision,
        completeStage16Level,
        recordReadingAdventureComplete,
        recordSongComplete,
        resetActiveProfileProgress,
        activeCelebration,
        triggerLevelCelebration,
        dismissCelebration,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
