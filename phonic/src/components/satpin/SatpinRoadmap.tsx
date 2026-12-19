import React from 'react';
import { Award, Check, Lock, Play, Sparkles, Star } from 'lucide-react';
import {
  isStage2LevelCompleted,
  isStage2LevelUnlocked,
  isStage3LevelCompleted,
  isStage3LevelUnlocked,
  isStage4LevelCompleted,
  isStage4LevelUnlocked,
  isStage5LevelCompleted,
  isStage5LevelUnlocked,
  isStage6LevelCompleted,
  isStage6LevelUnlocked,
  isStage7LevelCompleted,
  isStage7LevelUnlocked,
  isStage8LevelCompleted,
  isStage8LevelUnlocked,
  isStage9LevelCompleted,
  isStage9LevelUnlocked,
  isStage10LevelCompleted,
  isStage10LevelUnlocked,
  isStage11LevelCompleted,
  isStage11LevelUnlocked,
  isStage12LevelCompleted,
  isStage12LevelUnlocked,
  isStage13LevelCompleted,
  isStage13LevelUnlocked,
  isStage14LevelCompleted,
  isStage14LevelUnlocked,
  isStage15LevelCompleted,
  isStage15LevelUnlocked,
  isStage16LevelCompleted,
  isStage16LevelUnlocked,
  type SatpinProgress,
  type SatpinStepId,
  type Stage2AlphabetProgress,
  type Stage2RoadmapLevelNumber,
  type Stage3AlphabetProgress,
  type Stage3RoadmapLevelNumber,
  type Stage4AlphabetProgress,
  type Stage4RoadmapLevelNumber,
  type Stage5Progress,
  type Stage5RoadmapLevelNumber,
  type Stage6Progress,
  type Stage6RoadmapLevelNumber,
  type Stage7Progress,
  type Stage7RoadmapLevelNumber,
  type Stage8Progress,
  type Stage8RoadmapLevelNumber,
  type Stage9Progress,
  type Stage9RoadmapLevelNumber,
  type Stage10Progress,
  type Stage10RoadmapLevelNumber,
  type Stage11Progress,
  type Stage11RoadmapLevelNumber,
  type Stage12Progress,
  type Stage12RoadmapLevelNumber,
  type Stage13Progress,
  type Stage13RoadmapLevelNumber,
  type Stage14Progress,
  type Stage14RoadmapLevelNumber,
  type Stage15Progress,
  type Stage15RoadmapLevelNumber,
  type Stage16Progress,
  type Stage16RoadmapLevelNumber,
} from '../../store/AppContext';
import { SATPIN_ROADMAP_STEPS } from './satpinData';
import {
  STAGE2_WORD_GROUP_LEVELS,
  STAGE3_WORD_GROUP_LEVELS,
  STAGE4_WORD_GROUP_LEVELS,
  STAGE5_WORD_GROUP_LEVELS,
  STAGE6_WORD_GROUP_LEVELS,
  STAGE7_WORD_GROUP_LEVELS,
  STAGE8_WORD_GROUP_LEVELS,
  STAGE9_WORD_GROUP_LEVELS,
  STAGE10_WORD_GROUP_LEVELS,
} from '../stage2/wordGroupLevels';
import { BuddyOwl } from '../characters/BuddyOwl';

interface SatpinRoadmapProps {
  progress?: SatpinProgress;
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
  stars: number;
  unlockAll?: boolean;
  onSelectStep: (step: SatpinStepId) => void;
  onSelectStage2Level: (level: Stage2RoadmapLevelNumber) => void;
  onSelectStage3Level: (level: Stage3RoadmapLevelNumber) => void;
  onSelectStage4Level: (level: Stage4RoadmapLevelNumber) => void;
  onSelectStage5Level: (level: Stage5RoadmapLevelNumber) => void;
  onSelectStage6Level: (level: Stage6RoadmapLevelNumber) => void;
  onSelectStage7Level: (level: Stage7RoadmapLevelNumber) => void;
  onSelectStage8Level: (level: Stage8RoadmapLevelNumber) => void;
  onSelectStage9Level: (level: Stage9RoadmapLevelNumber) => void;
  onSelectStage10Level: (level: Stage10RoadmapLevelNumber) => void;
  onSelectStage11Level: (level: Stage11RoadmapLevelNumber) => void;
  onSelectStage12Level: (level: Stage12RoadmapLevelNumber) => void;
  onSelectStage13Level: (level: Stage13RoadmapLevelNumber) => void;
  onSelectStage14Level: (level: Stage14RoadmapLevelNumber) => void;
  onSelectStage15Level: (level: Stage15RoadmapLevelNumber) => void;
  onSelectStage16Level: (level: Stage16RoadmapLevelNumber) => void;
}

export const STAGE2_ROADMAP_LEVELS: {
  level: Stage2RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover M, D, G, O', preview: 'M m · D d · G g · O o' },
  { level: 2, title: 'Trace My Letters', preview: 'Trace M/m, D/d, G/g, O/o' },
  ...STAGE2_WORD_GROUP_LEVELS.map((d) => ({
    level: d.level as Stage2RoadmapLevelNumber,
    title: d.title,
    preview: d.preview,
  })),
  { level: 15, title: 'Picture Recognition', preview: 'MAN · MAP · DOG · PIG · MAT' },
  { level: 16, title: 'Growing Sounds Revision', preview: 'Cumulative Revision · All 22 Words' },
  { level: 17, title: 'Stage 2 Mastery', preview: 'Final Assessment · 10 Sounds' },
];

export const STAGE3_ROADMAP_LEVELS: {
  level: Stage3RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover More Sounds', preview: 'C c · K k · E e · U u' },
  { level: 2, title: 'Trace My Letters', preview: 'Trace C/c, K/k, E/e, U/u' },
  ...STAGE3_WORD_GROUP_LEVELS.map((d) => ({
    level: d.level as Stage3RoadmapLevelNumber,
    title: d.title,
    preview: d.preview,
  })),
  { level: 15, title: 'Picture Recognition', preview: 'CAT · KID · PEN · CUP · SUN' },
  { level: 16, title: 'More Sounds Revision', preview: 'All 14 Sounds & 24 Words' },
  { level: 17, title: 'Stage 3 Mastery', preview: 'Final Assessment · 14 Sounds' },
];

export const STAGE4_ROADMAP_LEVELS: {
  level: Stage4RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover New Sounds', preview: 'R r · H h · B b · F f · L l' },
  { level: 2, title: 'Trace My Letters', preview: 'Trace R/r, H/h, B/b, F/f, L/l' },
  ...STAGE4_WORD_GROUP_LEVELS.map((d) => ({
    level: d.level as Stage4RoadmapLevelNumber,
    title: d.title,
    preview: d.preview,
  })),
  { level: 15, title: 'Picture Recognition', preview: 'RAT · HAT · BAG · FAN · LEG' },
  { level: 16, title: 'More Consonants Revision', preview: 'All 19 Sounds & 24 Words' },
  { level: 17, title: 'Stage 4 Mastery', preview: 'Final Assessment · 19 Sounds' },
];

export const STAGE5_ROADMAP_LEVELS: {
  level: Stage5RoadmapLevelNumber;
  title: string;
  preview: string;
  comingSoon?: boolean;
}[] = [
  { level: 1, title: 'Discover Rare Letters', preview: 'J · V · W · Y · Z · X · QU' },
  { level: 2, title: 'Trace My Letters', preview: 'Trace J/j to QU/qu' },
  ...STAGE5_WORD_GROUP_LEVELS.map((d) => ({
    level: d.level as Stage5RoadmapLevelNumber,
    title: d.title,
    preview: d.preview,
  })),
  { level: 17, title: 'Picture Recognition', preview: 'JAM · VAN · WIG · ZIP · BOX · QUILT' },
  { level: 18, title: 'Rare Letters Revision', preview: 'All 26 Letters & 28 Words' },
  { level: 19, title: 'Stage 5 Mastery', preview: 'Final Assessment · All 26 Letters' },
];

export const STAGE6_ROADMAP_LEVELS: {
  level: Stage6RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover Double Letters', preview: 'FF · LL · SS · ZZ · CK' },
  { level: 2, title: 'Trace My Double Letters', preview: 'FF/ff · LL/ll · SS/ss · ZZ/zz · CK/ck' },
  ...STAGE6_WORD_GROUP_LEVELS.map((l) => ({
    level: l.level as Stage6RoadmapLevelNumber,
    title: l.title,
    preview: l.preview,
  })),
  { level: 13, title: 'Double Letter Revision', preview: 'Revise FF, LL, SS, ZZ & CK' },
  { level: 14, title: 'Sound and Spelling Challenge', preview: '5 Mixed Grapheme Questions' },
  { level: 15, title: 'Picture Recognition', preview: 'PUFF · BELL · KISS · DUCK · SOCK' },
  { level: 16, title: 'Double Trouble Revision', preview: 'Cumulative Revision' },
  { level: 17, title: 'Stage 6 Mastery', preview: 'Final Assessment · 10 Questions' },
];

export const STAGE7_ROADMAP_LEVELS: {
  level: Stage7RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover Consonant Blends', preview: 'Initial & Final Blends · Individual Sounds' },
  { level: 2, title: "Let's Blend Sounds", preview: 'STOP · FROG · HAND · PLANT' },
  ...STAGE7_WORD_GROUP_LEVELS.map((l) => ({
    level: l.level as Stage7RoadmapLevelNumber,
    title: l.title,
    preview: l.preview,
  })),
  { level: 23, title: 'Picture Recognition', preview: 'STOP · FROG · HAND · PLANT · BOXES' },
  { level: 24, title: 'Blend Builders Revision', preview: 'Revise CCVC, CVCC & CCVCC' },
  { level: 25, title: 'Suffix Challenge', preview: 'Practise -s, -es and -ing' },
  { level: 26, title: 'Stage 7 Mastery', preview: 'Final Assessment · 15 Questions' },
];

export const STAGE8_ROADMAP_LEVELS: {
  level: Stage8RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover Special Sound Teams', preview: 'SH · CH · TH · NG · NK · WH' },
  { level: 2, title: 'Trace My Sound Teams', preview: 'SH/sh · CH/ch · TH/th · NG/ng · NK/nk · WH/wh' },
  ...STAGE8_WORD_GROUP_LEVELS.map((l) => ({
    level: l.level as Stage8RoadmapLevelNumber,
    title: l.title,
    preview: l.preview,
  })),
  { level: 15, title: 'Picture Recognition', preview: 'SHIP · FISH · CHIP · THIN · RING · PINK' },
  { level: 16, title: 'Digraph Revision', preview: 'SH · CH · TH (Unvoiced/Voiced) · NG · NK · WH' },
  { level: 17, title: 'Sound Team Challenge', preview: '5 Mixed Recognition Questions' },
  { level: 18, title: 'Special Sound Team Revision', preview: 'Cumulative Revision' },
  { level: 19, title: 'Listening Challenge', preview: '10 Audio-Based Questions' },
  { level: 20, title: 'Reading Challenge', preview: '10 Word Recognition Questions' },
  { level: 21, title: 'Stage 8 Mastery', preview: 'Final Assessment · 15 Questions' },
];

export const STAGE9_ROADMAP_LEVELS: {
  level: Stage9RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover Vowel Teams', preview: 'AI · EE · IGH · OA · OO' },
  { level: 2, title: 'Trace My Vowel Teams', preview: 'AI/ai · EE/ee · IGH/igh · OA/oa · OO/oo' },
  ...STAGE9_WORD_GROUP_LEVELS.map((l) => ({
    level: l.level as Stage9RoadmapLevelNumber,
    title: l.title,
    preview: l.preview,
  })),
  { level: 15, title: 'Picture Recognition', preview: 'RAIN · TREE · NIGHT · BOAT · BOOK' },
  { level: 16, title: 'Vowel Team Revision', preview: 'AI · EE · IGH · OA · OO Long & Short' },
  { level: 17, title: 'Long and Short OO Challenge', preview: 'Compare 12 OO Words' },
  { level: 18, title: 'Reading and Listening Challenge', preview: '10 Mixed Vowel-Team Questions' },
  { level: 19, title: 'Stage 9 Mastery', preview: 'Final Assessment · 15 Questions' },
];

export const STAGE10_ROADMAP_LEVELS: {
  level: Stage10RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover New Vowel Patterns', preview: 'AR · OR · UR · ER · OW · OI · EAR · AIR · URE' },
  { level: 2, title: 'Trace My Vowel Patterns', preview: 'Trace All 9 Patterns' },
  ...STAGE10_WORD_GROUP_LEVELS.map((l) => ({
    level: l.level as Stage10RoadmapLevelNumber,
    title: l.title,
    preview: l.preview,
  })),
  { level: 21, title: 'Picture Recognition', preview: 'CAR · HORSE · COW · COIN · CHAIR' },
  { level: 22, title: 'R-Controlled Revision', preview: 'AR · OR · UR · ER' },
  { level: 23, title: 'Diphthong Challenge', preview: 'OW and OI' },
  { level: 24, title: 'Vowel Pattern Revision', preview: 'EAR · AIR · URE' },
  { level: 25, title: 'Stage 10 Mastery', preview: 'Final Assessment · 18 Questions' },
];

/** Organic curved SVG pathway connector that blends with the watercolor world. */
const WindingConnector: React.FC<{ active: boolean; curveDir?: 'left' | 'right' }> = ({
  active,
  curveDir = 'right',
}) => {
  const cx1 = curveDir === 'right' ? 92 : 28;
  const cx2 = curveDir === 'right' ? 28 : 92;
  const strokeMain = active ? '#FDE68A' : '#FEF9C3';
  const strokeEdge = active ? '#86EFAC' : 'rgba(255,255,255,0.85)';

  return (
    <div className="flex justify-center -my-2 pointer-events-none select-none" aria-hidden="true">
      <svg width="120" height="44" viewBox="0 0 120 44" fill="none" className="overflow-visible">
        <path
          d={`M 60 0 C ${cx1} 14, ${cx2} 30, 60 44`}
          stroke={strokeEdge}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d={`M 60 0 C ${cx1} 14, ${cx2} 30, 60 44`}
          stroke={strokeMain}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={active ? undefined : '8 7'}
        />
      </svg>
    </div>
  );
};

interface StageBannerProps {
  stageLabel: string;
  title: string;
  subtitle: string;
  doneCount: number;
  totalCount: number;
  accentClass: string;
}

const StageBanner: React.FC<StageBannerProps> = ({
  stageLabel,
  title,
  subtitle,
  doneCount,
  totalCount,
  accentClass,
}) => {
  const isComplete = doneCount >= totalCount && totalCount > 0;
  return (
    <div className="w-full max-w-lg mx-auto roadmap-surface rounded-3xl px-5 py-4 flex items-center justify-between gap-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${accentClass}`}
          >
            {stageLabel}
          </span>
          {isComplete && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
              <Award className="w-3.5 h-3.5" />
              <span>Stage Complete!</span>
            </span>
          )}
        </div>
        <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#172554] mt-1 truncate">
          {title}
        </h2>
        <p className="text-xs font-bold text-slate-600 truncate">{subtitle}</p>
      </div>
      <div className="shrink-0 px-3.5 py-2 rounded-2xl bg-white/90 border border-slate-200/80 text-center">
        <div className="font-display text-sm sm:text-base font-extrabold text-[#172554] tabular-nums">
          {doneCount}/{totalCount}
        </div>
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Done</div>
      </div>
    </div>
  );
};

interface RoadmapNodeCardProps {
  badgeLabel: string;
  title: string;
  preview: string;
  nodeLabel: React.ReactNode;
  isDone: boolean;
  isCurrent: boolean;
  isUnlocked: boolean;
  isComingSoon?: boolean;
  offsetClass?: string;
  onClick: () => void;
}

const RoadmapNodeCard: React.FC<RoadmapNodeCardProps> = ({
  badgeLabel,
  title,
  preview,
  nodeLabel,
  isDone,
  isCurrent,
  isUnlocked,
  isComingSoon = false,
  offsetClass = '',
  onClick,
}) => {
  return (
    <button
      type="button"
      disabled={!isUnlocked || isComingSoon}
      onClick={onClick}
      className={`w-full max-w-md flex items-center gap-4 p-3.5 sm:p-4 rounded-3xl text-left transition-all duration-200 roadmap-surface ${offsetClass} ${
        isComingSoon
          ? 'opacity-65 cursor-not-allowed'
          : isCurrent
            ? 'ring-4 ring-blue-300/60 scale-[1.02] hover:scale-[1.03]'
            : isDone
              ? 'hover:scale-[1.01]'
              : isUnlocked
                ? 'hover:scale-[1.01]'
                : 'opacity-70 cursor-not-allowed'
      }`}
    >
      {/* Circular World Node */}
      <div
        className={`relative shrink-0 rounded-full flex items-center justify-center font-display font-extrabold shadow-md transition-transform ${
          isCurrent
            ? 'w-16 h-16 sm:w-[70px] sm:h-[70px] bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white ring-4 ring-white animate-current-node'
            : isDone
              ? 'w-14 h-14 sm:w-16 sm:h-16 bg-[#22C55E] text-white ring-4 ring-emerald-100'
              : isUnlocked && !isComingSoon
                ? 'w-14 h-14 sm:w-16 sm:h-16 bg-amber-400 text-white ring-4 ring-amber-100'
                : 'w-14 h-14 sm:w-16 sm:h-16 bg-slate-200/90 text-slate-500 ring-4 ring-white/70'
        }`}
      >
        {isDone ? (
          <Check className="w-7 h-7 stroke-[3]" />
        ) : !isUnlocked || isComingSoon ? (
          <Lock className="w-5 h-5" />
        ) : isCurrent ? (
          <BuddyOwl size={44} mood="happy" />
        ) : (
          <span className="text-lg sm:text-xl">{nodeLabel}</span>
        )}
      </div>

      {/* Card Body */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-[#172554] text-[10px] font-extrabold uppercase tracking-wider">
            {badgeLabel}
          </span>
          {isComingSoon && (
            <span className="px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-extrabold uppercase tracking-wider">
              Coming Soon
            </span>
          )}
          {isDone && (
            <span className="text-xs font-extrabold text-emerald-700">✓ Completed</span>
          )}
          {isCurrent && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-extrabold uppercase tracking-wider">
              Start Here
            </span>
          )}
        </div>
        <div className="font-display text-base sm:text-lg font-extrabold text-[#172554] mt-0.5 truncate">
          {title}
        </div>
        <div className="text-xs sm:text-sm font-semibold text-slate-600 truncate">{preview}</div>
      </div>
    </button>
  );
};

export const STAGE11_ROADMAP_LEVELS: {
  level: Stage11RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover Magic E', preview: 'CAP→CAPE · KIT→KITE · HOP→HOPE · CUB→CUBE · TUB→TUBE' },
  { level: 2, title: 'Meet the Split Digraphs', preview: 'A-E · E-E · I-E · O-E · U-E' },
  { level: 3, title: 'Trace My Magic E Patterns', preview: 'Trace A-E, E-E, I-E, O-E, U-E' },
  { level: 4, title: 'Meet A-E', preview: 'CAKE · MAKE · NAME · GAME · SNAKE · BRAVE' },
  { level: 5, title: 'A-E Activities', preview: 'Listen and Tap + Missing Sound' },
  { level: 6, title: 'Meet E-E', preview: 'THESE · THEME · PETE · COMPLETE' },
  { level: 7, title: 'E-E Activities', preview: 'Listen and Tap + Missing Sound' },
  { level: 8, title: 'Meet I-E', preview: 'BIKE · TIME · FIVE · WHITE · SHINE · SLIDE' },
  { level: 9, title: 'I-E Activities', preview: 'Listen and Tap + Missing Sound' },
  { level: 10, title: 'Meet O-E', preview: 'HOME · BONE · NOSE · STONE · DROVE' },
  { level: 11, title: 'O-E Activities', preview: 'Listen and Tap + Missing Sound' },
  { level: 12, title: 'Meet U-E', preview: 'CUBE · TUNE · HUGE · RUDE · FLUTE' },
  { level: 13, title: 'U-E Activities', preview: 'Listen and Tap + Missing Sound' },
  { level: 14, title: 'Meet UE', preview: 'BLUE · GLUE · CLUE · TRUE · CUE' },
  { level: 15, title: 'UE Activities', preview: 'Listen and Tap + Missing Sound' },
  { level: 16, title: 'Meet EW', preview: 'NEW · FLEW · GREW · CHEW' },
  { level: 17, title: 'EW Activities', preview: 'Listen and Tap + Missing Sound' },
  { level: 18, title: 'Magic E Contrast Challenge', preview: 'Short vowel vs Magic E' },
  { level: 19, title: 'Picture Recognition', preview: 'CAKE · SNAKE · BIKE · HOME · CUBE · BLUE · CHAIR' },
  { level: 20, title: 'Magic E Revision', preview: 'A-E · E-E · I-E · O-E · U-E · UE · EW' },
  { level: 21, title: 'Stage 11 Mastery', preview: '20-question final assessment' },
];

export const STAGE12_ROADMAP_LEVELS: {
  level: Stage12RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover Alternative Spellings', preview: 'RAIN · DAY · CAKE + EAT · BREAK · BREAD' },
  { level: 2, title: 'One Sound, Many Spellings', preview: '/ai/ · /ee/ · /igh/ · /oa/ · Long /oo/' },
  { level: 3, title: 'Meet the /ai/ Spellings', preview: 'RAIN · DAY · CAKE · THEY · EIGHT · BREAK' },
  { level: 4, title: '/ai/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 5, title: 'Meet the /ee/ Spellings', preview: 'FEET · EAT · ME · HAPPY · KEY · FIELD' },
  { level: 6, title: '/ee/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 7, title: 'Meet the /igh/ Spellings', preview: 'NIGHT · PIE · MY · BIKE · FIND' },
  { level: 8, title: '/igh/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 9, title: 'Meet the /oa/ Spellings', preview: 'BOAT · SNOW · NO · TOE · HOME' },
  { level: 10, title: '/oa/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 11, title: 'Meet the Long /oo/ Spellings', preview: 'MOON · BLUE · NEW · RUDE · SOUP' },
  { level: 12, title: 'Long /oo/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 13, title: 'Meet the /ow/ Spellings', preview: 'COW · OUT' },
  { level: 14, title: '/ow/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 15, title: 'Meet the /or/ Spellings', preview: 'FORK · SAW · HAUL · ALL · MORE · DOOR · FOUR' },
  { level: 16, title: '/or/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 17, title: 'Meet the /ur/ Spellings', preview: 'TURN · GIRL · HER · LEARN · WORD' },
  { level: 18, title: '/ur/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 19, title: 'Meet the /air/ Spellings', preview: 'HAIR · CARE · BEAR · THERE' },
  { level: 20, title: '/air/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 21, title: 'Meet the /ear/ Spellings', preview: 'HEAR · HERE · DEER' },
  { level: 22, title: '/ear/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 23, title: 'Meet the /oi/ Spellings', preview: 'COIN · BOY' },
  { level: 24, title: '/oi/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 25, title: 'Picture Recognition', preview: 'RAIN · CAKE · FEET · PIE · BOAT · MOON · COW · FORK · HAIR · DEER · COIN' },
  { level: 26, title: 'Alternative Spelling Revision', preview: 'Same sound & same spelling comparisons' },
  { level: 27, title: 'Stage 12 Mastery', preview: 'Final assessment across all 11 groups' },
];

export const STAGE13_ROADMAP_LEVELS: {
  level: Stage13RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Discover Alternative Consonant Spellings', preview: 'JAM · GIANT · AGE · BRIDGE + SUN/CITY · FAN/PHONE' },
  { level: 2, title: 'One Sound, Many Spellings', preview: '/j/ · /s/ · /f/ · /n/ · /r/ · /m/ · /k/ · /ch/ · /sh/ · /zh/ · /z/ · /l/' },
  { level: 3, title: 'Meet the /j/ Spellings', preview: 'JAM · GIANT · AGE · BRIDGE' },
  { level: 4, title: '/j/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 5, title: 'Meet the /s/ Spellings', preview: 'SUN · CITY · FACE · MISS' },
  { level: 6, title: '/s/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 7, title: 'Meet the /f/ Spellings', preview: 'FAN · PHONE' },
  { level: 8, title: '/f/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 9, title: 'Meet the /n/ Spellings', preview: 'NET · KNEE · GNAT' },
  { level: 10, title: '/n/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 11, title: 'Meet the /r/ Spellings', preview: 'RED · WRAP' },
  { level: 12, title: '/r/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 13, title: 'Meet the /m/ Spellings', preview: 'MAN · LAMB' },
  { level: 14, title: '/m/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 15, title: 'Meet the /k/ Spellings', preview: 'CAT · KIT · DUCK · SCHOOL · CHEQUE' },
  { level: 16, title: '/k/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 17, title: 'Meet the /ch/ Spellings', preview: 'CHIP · CATCH · PICTURE' },
  { level: 18, title: '/ch/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 19, title: 'Meet the /sh/ Spellings', preview: 'SHIP · STATION · SPECIAL · MISSION' },
  { level: 20, title: '/sh/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 21, title: 'Meet the /zh/ Spellings', preview: 'VISION · TREASURE' },
  { level: 22, title: '/zh/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 23, title: 'Meet the /z/ Spellings', preview: 'ZIP · DOGS · CHEESE · SNEEZE' },
  { level: 24, title: '/z/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 25, title: 'Meet the /l/ Spellings', preview: 'LEG · TABLE · ANIMAL' },
  { level: 26, title: '/l/ Activities', preview: 'Listen and Tap + Missing Spelling' },
  { level: 27, title: 'Picture Recognition', preview: 'JAM · GIANT · BRIDGE · SUN · PHONE · KNEE · WRAP · LAMB · DUCK · CHIP · SHIP · VISION · ZIP · TABLE' },
  { level: 28, title: 'Alternative Consonant Revision', preview: 'All 12 consonant groups + sound comparison' },
  { level: 29, title: 'Stage 13 Mastery', preview: 'Final assessment across all 12 groups' },
];

export const STAGE14_ROADMAP_LEVELS: {
  level: Stage14RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Welcome, Word Detective!', preview: 'RABBIT · SUNSET · UNHAPPY · HOPPING' },
  { level: 2, title: 'Discover Word Structure', preview: 'Syllables · Compounds · Prefixes · Suffixes · Rules · Schwa' },
  { level: 3, title: 'Syllable Detectives', preview: 'RAB-BIT · PIC-NIC · SUN-SET · UN-DER-GROUND' },
  { level: 4, title: 'Count the Syllables', preview: '1, 2 or 3 syllables' },
  { level: 5, title: 'Break the Word', preview: 'Syllable tile builder' },
  { level: 6, title: 'Compound Word Builders', preview: 'SUNSET · RAINBOW · FOOTBALL · CUPCAKE · BEDROOM' },
  { level: 7, title: 'Find the Hidden Words', preview: 'TOOTHBRUSH · PLAYGROUND · BUTTERFLY · STARFISH · NOTEBOOK' },
  { level: 8, title: 'Prefix Power', preview: 'UN- · RE- · DIS- · MIS- · PRE-' },
  { level: 9, title: 'Meet UN-, RE- and DIS-', preview: 'UNHAPPY · REPLAY · DISLIKE' },
  { level: 10, title: 'Meet MIS- and PRE-', preview: 'MISREAD · PREVIEW' },
  { level: 11, title: 'Prefix Activities', preview: 'Meanings & word building' },
  { level: 12, title: 'Suffix Power', preview: 'Word endings that grow words' },
  { level: 13, title: 'Meet -S, -ES and -ING', preview: 'CATS · BOXES · JUMPING' },
  { level: 14, title: 'Meet -ED, -ER and -EST', preview: 'JUMPED · TEACHER · TALLEST' },
  { level: 15, title: 'Meet -FUL, -LESS and -LY', preview: 'HELPFUL · CARELESS · QUICKLY' },
  { level: 16, title: 'Meet -MENT and -NESS', preview: 'ENJOYMENT · KINDNESS' },
  { level: 17, title: 'Suffix Activities', preview: 'Build words with suffixes' },
  { level: 18, title: 'Spelling Rule Detectives', preview: 'HOPPING · HOPING · HAPPIER' },
  { level: 19, title: 'Double the Final Consonant', preview: 'HOPPING · RUNNING · SITTING · BIGGER · HOTTER' },
  { level: 20, title: 'Drop the Silent E', preview: 'HOPING · MAKING · WRITING · SMILING' },
  { level: 21, title: 'Change Y to I', preview: 'HAPPIER · HAPPIEST · BABIES (vs PLAYING)' },
  { level: 22, title: 'Spelling Rule Challenge', preview: 'Apply the 3 spelling rules' },
  { level: 23, title: 'Discover the Schwa', preview: 'ABOUT · ANIMAL · PENCIL' },
  { level: 24, title: 'Hear the Hidden Vowel', preview: 'ABOUT · ANIMAL · PENCIL · SOFA · BANANA' },
  { level: 25, title: 'Schwa Detectives', preview: 'Unstressed syllable challenge' },
  { level: 26, title: 'Word Building Challenge', preview: 'Combine bases, affixes & rules' },
  { level: 27, title: 'Picture Recognition', preview: 'RABBIT · RAINBOW · FOOTBALL · CUPCAKE · BEDROOM · BUTTERFLY · ANIMAL · PENCIL' },
  { level: 28, title: 'Word Structure Revision', preview: 'Review all 6 word-detective skills' },
  { level: 29, title: 'Word Detective Challenge', preview: 'Mixed word-structure quiz' },
  { level: 30, title: 'Stage 14 Mastery', preview: 'Final Word Detective assessment' },
];

export const STAGE15_ROADMAP_LEVELS: {
  level: Stage15RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Welcome, Word Detectives!', preview: 'THE · SAID · WAS · YOU' },
  { level: 2, title: 'Discover Tricky Words', preview: 'Regular parts vs tricky parts' },
  { level: 3, title: 'Tricky Words Group 1', preview: 'THE · I · IS · TO · NO' },
  { level: 4, title: 'Group 1 Activities', preview: 'Look, Listen & Remember + Find the Tricky Part' },
  { level: 5, title: 'Tricky Words Group 2', preview: 'GO · INTO · HE · SHE · WE' },
  { level: 6, title: 'Group 2 Activities', preview: 'Look, Listen & Remember + Find the Tricky Part' },
  { level: 7, title: 'Tricky Words Group 3', preview: 'ME · BE · WAS · YOU · THEY' },
  { level: 8, title: 'Group 3 Activities', preview: 'Look, Listen & Remember + Find the Tricky Part' },
  { level: 9, title: 'Tricky Words Group 4', preview: 'ALL · ARE · MY · HER · SAID' },
  { level: 10, title: 'Group 4 Activities', preview: 'Look, Listen & Remember + Find the Tricky Part' },
  { level: 11, title: 'Tricky Words Group 5', preview: 'HAVE · LIKE · SOME · COME · WERE' },
  { level: 12, title: 'Group 5 Activities', preview: 'Look, Listen & Remember + Find the Tricky Part' },
  { level: 13, title: 'Tricky Words Group 6', preview: 'THERE · LITTLE · ONE · DO · SO' },
  { level: 14, title: 'Group 6 Activities', preview: 'Look, Listen & Remember + Find the Tricky Part' },
  { level: 15, title: 'Tricky Words Group 7', preview: 'WHAT · WHEN · WHERE · WHO · WHY' },
  { level: 16, title: 'Group 7 Activities', preview: 'Look, Listen & Remember + Find the Tricky Part' },
  { level: 17, title: 'Tricky Words Group 8', preview: 'COULD · WOULD · SHOULD · YOUR · THEIR' },
  { level: 18, title: 'Group 8 Activities', preview: 'Look, Listen & Remember + Find the Tricky Part' },
  { level: 19, title: 'Find the Tricky Part', preview: 'Spot unusual spellings' },
  { level: 20, title: 'Build the Word', preview: 'Tile spelling builder' },
  { level: 21, title: 'Listen and Choose', preview: 'SAID vs SAD vs SIDE vs SAIL' },
  { level: 22, title: 'Complete the Sentence', preview: 'A1 reading context' },
  { level: 23, title: 'Tricky Words Reading', preview: 'Tap-to-hear short passages' },
  { level: 24, title: 'Tricky Words Spelling', preview: 'Listen and spell' },
  { level: 25, title: 'Tricky Words Revision', preview: 'All 8 groups mixed' },
  { level: 26, title: 'Stage 15 Mastery', preview: 'Final tricky words assessment' },
];

export const STAGE16_ROADMAP_LEVELS: {
  level: Stage16RoadmapLevelNumber;
  title: string;
  preview: string;
}[] = [
  { level: 1, title: 'Welcome, Silent Letter Detectives!', preview: 'KNEE · WRITE · LAMB · WALK · LISTEN' },
  { level: 2, title: 'Discover Silent Letters', preview: 'Written letters vs spoken sounds' },
  { level: 3, title: 'Meet Silent K', preview: 'KNEE · KNIFE · KNOW · KNOCK · KNOT · KNIT' },
  { level: 4, title: 'Silent K Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 5, title: 'Meet Silent W', preview: 'WRITE · WRONG · WRIST · WRAP · WREN · ANSWER' },
  { level: 6, title: 'Silent W Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 7, title: 'Meet Silent G', preview: 'GNAT · GNOME · SIGN · DESIGN · ALIGN · FOREIGN' },
  { level: 8, title: 'Silent G Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 9, title: 'Meet Silent B', preview: 'LAMB · THUMB · COMB · CLIMB · BOMB · DEBT' },
  { level: 10, title: 'Silent B Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 11, title: 'Meet Silent L', preview: 'WALK · TALK · CALM · HALF · COULD · WOULD · SHOULD' },
  { level: 12, title: 'Silent L Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 13, title: 'Meet Silent H', preview: 'HONEST · HOUR · HONOUR · HEIR' },
  { level: 14, title: 'Silent H Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 15, title: 'Meet Silent T', preview: 'LISTEN · CASTLE · WHISTLE · FASTEN · CHRISTMAS' },
  { level: 16, title: 'Silent T Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 17, title: 'Meet Silent N', preview: 'AUTUMN · COLUMN · SOLEMN · DAMN · HYMN' },
  { level: 18, title: 'Silent N Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 19, title: 'Meet Silent P', preview: 'PSALM · PSYCHOLOGY · PNEUMONIA · PSYCHIC' },
  { level: 20, title: 'Silent P Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 21, title: 'Meet Silent S and C', preview: 'ISLAND · AISLE · SCISSORS · MUSCLE · SCENT' },
  { level: 22, title: 'Silent S and C Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 23, title: 'Meet Silent D', preview: 'WEDNESDAY · HANDSOME · HANDKERCHIEF' },
  { level: 24, title: 'Silent D Activities', preview: 'Listen & Tap + Find Silent Letter' },
  { level: 25, title: 'Find the Silent Letter', preview: 'Mixed silent-letter quiz' },
  { level: 26, title: 'Listen and Choose', preview: 'WRITE vs RIGHT · KNEE vs NEED' },
  { level: 27, title: 'Build the Word', preview: 'Tile builder with silent letters' },
  { level: 28, title: 'Silent Letter Reading', preview: 'Tap-to-hear short passages' },
  { level: 29, title: 'Silent Letter Revision', preview: 'Review all 12 silent-letter patterns' },
  { level: 30, title: 'Stage 16 Mastery', preview: 'Final Silent Letters assessment' },
];

export const SatpinRoadmap: React.FC<SatpinRoadmapProps> = ({
  progress,
  stage2Progress,
  stage3Progress,
  stage4Progress,
  stage5Progress,
  stage6Progress,
  stage7Progress,
  stage8Progress,
  stage9Progress,
  stage10Progress,
  stage11Progress,
  stage12Progress,
  stage13Progress,
  stage14Progress,
  stage15Progress,
  stage16Progress,
  stars,
  unlockAll = false,
  onSelectStep,
  onSelectStage2Level,
  onSelectStage3Level,
  onSelectStage4Level,
  onSelectStage5Level,
  onSelectStage6Level,
  onSelectStage7Level,
  onSelectStage8Level,
  onSelectStage9Level,
  onSelectStage10Level,
  onSelectStage11Level,
  onSelectStage12Level,
  onSelectStage13Level,
  onSelectStage14Level,
  onSelectStage15Level,
  onSelectStage16Level,
}) => {
  const completedSteps = progress?.completedSteps ?? [];
  const currentStep = progress?.currentStep ?? 'letters';
  const stage1Done = SATPIN_ROADMAP_STEPS.every((s) => completedSteps.includes(s.id));

  const stage2DoneCount = STAGE2_ROADMAP_LEVELS.filter((l) =>
    isStage2LevelCompleted(l.level, stage2Progress)
  ).length;
  const stage3DoneCount = STAGE3_ROADMAP_LEVELS.filter((l) =>
    isStage3LevelCompleted(l.level, stage3Progress)
  ).length;
  const stage4DoneCount = STAGE4_ROADMAP_LEVELS.filter((l) =>
    isStage4LevelCompleted(l.level, stage4Progress)
  ).length;
  const stage5ActiveLevels = STAGE5_ROADMAP_LEVELS.filter((l) => !l.comingSoon);
  const stage5DoneCount = stage5ActiveLevels.filter((l) =>
    isStage5LevelCompleted(l.level, stage5Progress)
  ).length;
  const stage6DoneCount = STAGE6_ROADMAP_LEVELS.filter((l) =>
    isStage6LevelCompleted(l.level, stage6Progress)
  ).length;
  const stage7DoneCount = STAGE7_ROADMAP_LEVELS.filter((l) =>
    isStage7LevelCompleted(l.level, stage7Progress)
  ).length;
  const stage8DoneCount = STAGE8_ROADMAP_LEVELS.filter((l) =>
    isStage8LevelCompleted(l.level, stage8Progress)
  ).length;
  const stage9DoneCount = STAGE9_ROADMAP_LEVELS.filter((l) =>
    isStage9LevelCompleted(l.level, stage9Progress)
  ).length;
  const stage10DoneCount = STAGE10_ROADMAP_LEVELS.filter((l) =>
    isStage10LevelCompleted(l.level, stage10Progress)
  ).length;
  const stage11DoneCount = STAGE11_ROADMAP_LEVELS.filter((l) =>
    isStage11LevelCompleted(l.level, stage11Progress)
  ).length;
  const stage12DoneCount = STAGE12_ROADMAP_LEVELS.filter((l) =>
    isStage12LevelCompleted(l.level, stage12Progress)
  ).length;
  const stage13DoneCount = STAGE13_ROADMAP_LEVELS.filter((l) =>
    isStage13LevelCompleted(l.level, stage13Progress)
  ).length;
  const stage14DoneCount = STAGE14_ROADMAP_LEVELS.filter((l) =>
    isStage14LevelCompleted(l.level, stage14Progress)
  ).length;
  const stage15DoneCount = STAGE15_ROADMAP_LEVELS.filter((l) =>
    isStage15LevelCompleted(l.level, stage15Progress)
  ).length;
  const stage16DoneCount = STAGE16_ROADMAP_LEVELS.filter((l) =>
    isStage16LevelCompleted(l.level, stage16Progress)
  ).length;

  const totalDoneCount =
    completedSteps.length +
    stage2DoneCount +
    stage3DoneCount +
    stage4DoneCount +
    stage5DoneCount +
    stage6DoneCount +
    stage7DoneCount +
    stage8DoneCount +
    stage9DoneCount +
    stage10DoneCount +
    stage11DoneCount +
    stage12DoneCount +
    stage13DoneCount +
    stage14DoneCount +
    stage15DoneCount +
    stage16DoneCount;
  const totalLevels =
    SATPIN_ROADMAP_STEPS.length +
    STAGE2_ROADMAP_LEVELS.length +
    STAGE3_ROADMAP_LEVELS.length +
    STAGE4_ROADMAP_LEVELS.length +
    stage5ActiveLevels.length +
    STAGE6_ROADMAP_LEVELS.length +
    STAGE7_ROADMAP_LEVELS.length +
    STAGE8_ROADMAP_LEVELS.length +
    STAGE9_ROADMAP_LEVELS.length +
    STAGE10_ROADMAP_LEVELS.length +
    STAGE11_ROADMAP_LEVELS.length +
    STAGE12_ROADMAP_LEVELS.length +
    STAGE13_ROADMAP_LEVELS.length +
    STAGE14_ROADMAP_LEVELS.length +
    STAGE15_ROADMAP_LEVELS.length +
    STAGE16_ROADMAP_LEVELS.length;

  const currentStage2Level =
    STAGE2_ROADMAP_LEVELS.find(
      (l) =>
        isStage2LevelUnlocked(l.level, stage2Progress, completedSteps, unlockAll) &&
        !isStage2LevelCompleted(l.level, stage2Progress)
    )?.level ?? 1;

  const currentStage3Level =
    STAGE3_ROADMAP_LEVELS.find(
      (l) =>
        isStage3LevelUnlocked(l.level, stage3Progress, stage2Progress, unlockAll) &&
        !isStage3LevelCompleted(l.level, stage3Progress)
    )?.level ?? 1;

  const currentStage4Level =
    STAGE4_ROADMAP_LEVELS.find(
      (l) =>
        isStage4LevelUnlocked(l.level, stage4Progress, stage3Progress, unlockAll) &&
        !isStage4LevelCompleted(l.level, stage4Progress)
    )?.level ?? 1;

  const currentStage5Level =
    stage5ActiveLevels.find(
      (l) =>
        isStage5LevelUnlocked(l.level, stage5Progress, stage4Progress, unlockAll) &&
        !isStage5LevelCompleted(l.level, stage5Progress)
    )?.level ?? 1;

  const currentStage6Level =
    STAGE6_ROADMAP_LEVELS.find(
      (l) =>
        isStage6LevelUnlocked(l.level, stage6Progress, stage5Progress, unlockAll) &&
        !isStage6LevelCompleted(l.level, stage6Progress)
    )?.level ?? 1;

  const currentStage7Level =
    STAGE7_ROADMAP_LEVELS.find(
      (l) =>
        isStage7LevelUnlocked(l.level, stage7Progress, stage6Progress, unlockAll) &&
        !isStage7LevelCompleted(l.level, stage7Progress)
    )?.level ?? 1;

  const currentStage8Level =
    STAGE8_ROADMAP_LEVELS.find(
      (l) =>
        isStage8LevelUnlocked(l.level, stage8Progress, stage7Progress, unlockAll) &&
        !isStage8LevelCompleted(l.level, stage8Progress)
    )?.level ?? 1;

  const currentStage9Level =
    STAGE9_ROADMAP_LEVELS.find(
      (l) =>
        isStage9LevelUnlocked(l.level, stage9Progress, stage8Progress, unlockAll) &&
        !isStage9LevelCompleted(l.level, stage9Progress)
    )?.level ?? 1;

  const currentStage10Level =
    STAGE10_ROADMAP_LEVELS.find(
      (l) =>
        isStage10LevelUnlocked(l.level, stage10Progress, stage9Progress, unlockAll) &&
        !isStage10LevelCompleted(l.level, stage10Progress)
    )?.level ?? 1;

  const currentStage11Level =
    STAGE11_ROADMAP_LEVELS.find(
      (l) =>
        isStage11LevelUnlocked(l.level, stage11Progress, stage10Progress, unlockAll) &&
        !isStage11LevelCompleted(l.level, stage11Progress)
    )?.level ?? 1;

  const currentStage12Level =
    STAGE12_ROADMAP_LEVELS.find(
      (l) =>
        isStage12LevelUnlocked(l.level, stage12Progress, stage11Progress, unlockAll) &&
        !isStage12LevelCompleted(l.level, stage12Progress)
    )?.level ?? 1;

  const currentStage13Level =
    STAGE13_ROADMAP_LEVELS.find(
      (l) =>
        isStage13LevelUnlocked(l.level, stage13Progress, stage12Progress, unlockAll) &&
        !isStage13LevelCompleted(l.level, stage13Progress)
    )?.level ?? 1;

  const currentStage14Level =
    STAGE14_ROADMAP_LEVELS.find(
      (l) =>
        isStage14LevelUnlocked(l.level, stage14Progress, stage13Progress, unlockAll) &&
        !isStage14LevelCompleted(l.level, stage14Progress)
    )?.level ?? 1;

  const currentStage15Level =
    STAGE15_ROADMAP_LEVELS.find(
      (l) =>
        isStage15LevelUnlocked(l.level, stage15Progress, stage14Progress, unlockAll) &&
        !isStage15LevelCompleted(l.level, stage15Progress)
    )?.level ?? 1;

  const currentStage16Level =
    STAGE16_ROADMAP_LEVELS.find(
      (l) =>
        isStage16LevelUnlocked(l.level, stage16Progress, stage15Progress, unlockAll) &&
        !isStage16LevelCompleted(l.level, stage16Progress)
    )?.level ?? 1;

  const handleContinue = () => {
    if (!stage1Done) {
      onSelectStep(currentStep);
    } else if (stage2DoneCount < STAGE2_ROADMAP_LEVELS.length) {
      onSelectStage2Level(currentStage2Level);
    } else if (stage3DoneCount < STAGE3_ROADMAP_LEVELS.length) {
      onSelectStage3Level(currentStage3Level);
    } else if (stage4DoneCount < STAGE4_ROADMAP_LEVELS.length) {
      onSelectStage4Level(currentStage4Level);
    } else if (stage5DoneCount < stage5ActiveLevels.length) {
      onSelectStage5Level(currentStage5Level);
    } else if (stage6DoneCount < STAGE6_ROADMAP_LEVELS.length) {
      onSelectStage6Level(currentStage6Level);
    } else if (stage7DoneCount < STAGE7_ROADMAP_LEVELS.length) {
      onSelectStage7Level(currentStage7Level);
    } else if (stage8DoneCount < STAGE8_ROADMAP_LEVELS.length) {
      onSelectStage8Level(currentStage8Level);
    } else if (stage9DoneCount < STAGE9_ROADMAP_LEVELS.length) {
      onSelectStage9Level(currentStage9Level);
    } else if (stage10DoneCount < STAGE10_ROADMAP_LEVELS.length) {
      onSelectStage10Level(currentStage10Level);
    } else if (stage11DoneCount < STAGE11_ROADMAP_LEVELS.length) {
      onSelectStage11Level(currentStage11Level);
    } else if (stage12DoneCount < STAGE12_ROADMAP_LEVELS.length) {
      onSelectStage12Level(currentStage12Level);
    } else if (stage13DoneCount < STAGE13_ROADMAP_LEVELS.length) {
      onSelectStage13Level(currentStage13Level);
    } else if (stage14DoneCount < STAGE14_ROADMAP_LEVELS.length) {
      onSelectStage14Level(currentStage14Level);
    } else if (stage15DoneCount < STAGE15_ROADMAP_LEVELS.length) {
      onSelectStage15Level(currentStage15Level);
    } else {
      onSelectStage16Level(currentStage16Level);
    }
  };

  const getOffset = (idx: number) =>
    idx % 3 === 1 ? 'md:-translate-x-8' : idx % 3 === 2 ? 'md:translate-x-8' : '';

  return (
    <div className="space-y-7">
      {/* Translucent Adventure Header */}
      <div className="roadmap-header-glass rounded-[2rem] p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/90 text-amber-900 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Watercolor Learning World</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#172554]">
            Your Learning Adventure
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-slate-600">
            Follow the winding path through all stages toward the Magic Castle!
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-50/95 border border-amber-200 text-amber-900 font-extrabold text-sm">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{stars} Stars</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50/95 border border-emerald-200 text-emerald-800 font-extrabold text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>
              {totalDoneCount}/{totalLevels} Done
            </span>
          </div>
          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-extrabold text-sm shadow-md shadow-emerald-500/25 transition"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Continue</span>
          </button>
        </div>
      </div>

      {/* Continuous Winding Path Across the Watercolor World */}
      <div className="relative mx-auto max-w-2xl py-2 flex flex-col items-center">
        {/* STAGE 1 */}
        <StageBanner
          stageLabel="Stage 1"
          title="First Sounds · SATPIN"
          subtitle="Meet S, A, T, P, I, N and blend your first words"
          doneCount={completedSteps.length}
          totalCount={SATPIN_ROADMAP_STEPS.length}
          accentClass="bg-sky-100 text-sky-800"
        />

        {SATPIN_ROADMAP_STEPS.map((step, idx) => {
          const isDone = completedSteps.includes(step.id);
          const prevDone = idx === 0 || completedSteps.includes(SATPIN_ROADMAP_STEPS[idx - 1].id);
          const isUnlocked = unlockAll || isDone || prevDone || step.id === currentStep;
          const isCurrent = step.id === currentStep && !isDone;
          return (
            <React.Fragment key={step.id}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={step.levelLabel}
                title={step.title}
                preview={step.preview}
                nodeLabel={idx + 1}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => onSelectStep(step.id)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 2 */}
        <WindingConnector active={stage1Done || unlockAll} curveDir="right" />
        <StageBanner
          stageLabel="Stage 2"
          title="Growing Sounds"
          subtitle="M · D · G · O"
          doneCount={stage2DoneCount}
          totalCount={STAGE2_ROADMAP_LEVELS.length}
          accentClass="bg-blue-100 text-blue-800"
        />

        {STAGE2_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage2LevelCompleted(item.level, stage2Progress);
          const isUnlocked = isStage2LevelUnlocked(item.level, stage2Progress, completedSteps, unlockAll);
          const isCurrent = stage1Done && isUnlocked && !isDone && item.level === currentStage2Level;
          return (
            <React.Fragment key={`s2-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'left' : 'right'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage2Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 3 */}
        <WindingConnector active={stage2DoneCount >= STAGE2_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 3"
          title="More Sounds"
          subtitle="C · K · E · U"
          doneCount={stage3DoneCount}
          totalCount={STAGE3_ROADMAP_LEVELS.length}
          accentClass="bg-teal-100 text-teal-800"
        />

        {STAGE3_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage3LevelCompleted(item.level, stage3Progress);
          const isUnlocked = isStage3LevelUnlocked(item.level, stage3Progress, stage2Progress, unlockAll);
          const isCurrent =
            stage2DoneCount >= STAGE2_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage3Level;
          return (
            <React.Fragment key={`s3-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage3Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 4 */}
        <WindingConnector active={stage3DoneCount >= STAGE3_ROADMAP_LEVELS.length || unlockAll} curveDir="right" />
        <StageBanner
          stageLabel="Stage 4"
          title="More Consonant Sounds"
          subtitle="R · H · B · F · L"
          doneCount={stage4DoneCount}
          totalCount={STAGE4_ROADMAP_LEVELS.length}
          accentClass="bg-indigo-100 text-indigo-800"
        />

        {STAGE4_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage4LevelCompleted(item.level, stage4Progress);
          const isUnlocked = isStage4LevelUnlocked(item.level, stage4Progress, stage3Progress, unlockAll);
          const isCurrent =
            stage3DoneCount >= STAGE3_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage4Level;
          return (
            <React.Fragment key={`s4-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'left' : 'right'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage4Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 5 */}
        <WindingConnector active={stage4DoneCount >= STAGE4_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 5"
          title="Rare Letters"
          subtitle="J · V · W · Y · Z · X · QU"
          doneCount={stage5DoneCount}
          totalCount={stage5ActiveLevels.length}
          accentClass="bg-amber-100 text-amber-900"
        />

        {STAGE5_ROADMAP_LEVELS.map((item, idx) => {
          const isComingSoon = Boolean(item.comingSoon);
          const isDone = !isComingSoon && isStage5LevelCompleted(item.level, stage5Progress);
          const isUnlocked =
            !isComingSoon &&
            isStage5LevelUnlocked(item.level, stage5Progress, stage4Progress, unlockAll);
          const isCurrent =
            !isComingSoon &&
            stage4DoneCount >= STAGE4_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage5Level;
          return (
            <React.Fragment key={`s5-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                isComingSoon={isComingSoon}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && !isComingSoon && onSelectStage5Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 6 */}
        <WindingConnector active={stage5DoneCount >= stage5ActiveLevels.length || unlockAll} curveDir="right" />
        <StageBanner
          stageLabel="Stage 6"
          title="Double Trouble ✨"
          subtitle="FF · LL · SS · ZZ · CK"
          doneCount={stage6DoneCount}
          totalCount={STAGE6_ROADMAP_LEVELS.length}
          accentClass="bg-sky-100 text-sky-900"
        />

        {STAGE6_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage6LevelCompleted(item.level, stage6Progress);
          const isUnlocked = isStage6LevelUnlocked(item.level, stage6Progress, stage5Progress, unlockAll);
          const isCurrent =
            stage5DoneCount >= stage5ActiveLevels.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage6Level;
          return (
            <React.Fragment key={`s6-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'left' : 'right'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage6Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 7 */}
        <WindingConnector active={stage6DoneCount >= STAGE6_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 7"
          title="Blend Builders 🧩"
          subtitle="CCVC · CVCC · CCVCC · -s · -es · -ing"
          doneCount={stage7DoneCount}
          totalCount={STAGE7_ROADMAP_LEVELS.length}
          accentClass="bg-orange-100 text-orange-900"
        />

        {STAGE7_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage7LevelCompleted(item.level, stage7Progress);
          const isUnlocked = isStage7LevelUnlocked(item.level, stage7Progress, stage6Progress, unlockAll);
          const isCurrent =
            stage6DoneCount >= STAGE6_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage7Level;
          return (
            <React.Fragment key={`s7-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage7Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 8 */}
        <WindingConnector active={stage7DoneCount >= STAGE7_ROADMAP_LEVELS.length || unlockAll} curveDir="right" />
        <StageBanner
          stageLabel="Stage 8"
          title="Special Sound Teams ✨"
          subtitle="SH · CH · TH · NG · NK · WH"
          doneCount={stage8DoneCount}
          totalCount={STAGE8_ROADMAP_LEVELS.length}
          accentClass="bg-violet-100 text-violet-900"
        />

        {STAGE8_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage8LevelCompleted(item.level, stage8Progress);
          const isUnlocked = isStage8LevelUnlocked(item.level, stage8Progress, stage7Progress, unlockAll);
          const isCurrent =
            stage7DoneCount >= STAGE7_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage8Level;
          return (
            <React.Fragment key={`s8-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'left' : 'right'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage8Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 9 */}
        <WindingConnector active={stage8DoneCount >= STAGE8_ROADMAP_LEVELS.length || unlockAll} curveDir="right" />
        <StageBanner
          stageLabel="Stage 9"
          title="Vowel Teams 1 🌈"
          subtitle="AI · EE · IGH · OA · OO (Long & Short)"
          doneCount={stage9DoneCount}
          totalCount={STAGE9_ROADMAP_LEVELS.length}
          accentClass="bg-teal-100 text-teal-900"
        />

        {STAGE9_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage9LevelCompleted(item.level, stage9Progress);
          const isUnlocked = isStage9LevelUnlocked(item.level, stage9Progress, stage8Progress, unlockAll);
          const isCurrent =
            stage8DoneCount >= STAGE8_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage9Level;

          return (
            <React.Fragment key={`s9-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'left' : 'right'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage9Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 10 */}
        <WindingConnector active={stage9DoneCount >= STAGE9_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 10"
          title="Vowel Teams 2 🌟"
          subtitle="10A (AR·OR) · 10B (UR·ER) · 10C (OW·OI) · 10D (EAR·AIR) · 10E (URE)"
          doneCount={stage10DoneCount}
          totalCount={STAGE10_ROADMAP_LEVELS.length}
          accentClass="bg-rose-100 text-rose-900"
        />

        {STAGE10_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage10LevelCompleted(item.level, stage10Progress);
          const isUnlocked = isStage10LevelUnlocked(item.level, stage10Progress, stage9Progress, unlockAll);
          const isCurrent =
            stage9DoneCount >= STAGE9_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage10Level;
          return (
            <React.Fragment key={`s10-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage10Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 11 */}
        <WindingConnector active={stage10DoneCount >= STAGE10_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 11"
          title="Magic E ✨"
          subtitle="Split Digraphs (A-E · E-E · I-E · O-E · U-E) + UE & EW"
          doneCount={stage11DoneCount}
          totalCount={STAGE11_ROADMAP_LEVELS.length}
          accentClass="bg-violet-100 text-violet-900"
        />

        {STAGE11_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage11LevelCompleted(item.level, stage11Progress);
          const isUnlocked = isStage11LevelUnlocked(item.level, stage11Progress, stage10Progress, unlockAll);
          const isCurrent =
            stage10DoneCount >= STAGE10_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage11Level;
          return (
            <React.Fragment key={`s11-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage11Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 12 */}
        <WindingConnector active={stage11DoneCount >= STAGE11_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 12"
          title="Alternative Spellings 🌈"
          subtitle="One Sound, Many Spellings · Same Spelling, Different Sounds"
          doneCount={stage12DoneCount}
          totalCount={STAGE12_ROADMAP_LEVELS.length}
          accentClass="bg-sky-100 text-sky-900"
        />

        {STAGE12_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage12LevelCompleted(item.level, stage12Progress);
          const isUnlocked = isStage12LevelUnlocked(item.level, stage12Progress, stage11Progress, unlockAll);
          const isCurrent =
            stage11DoneCount >= STAGE11_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage12Level;
          return (
            <React.Fragment key={`s12-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage12Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 13 */}
        <WindingConnector active={stage12DoneCount >= STAGE12_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 13"
          title="Alternative Consonant Spellings 🎯"
          subtitle="12 Consonant Sound Teams & Silent Letters"
          doneCount={stage13DoneCount}
          totalCount={STAGE13_ROADMAP_LEVELS.length}
          accentClass="bg-emerald-100 text-emerald-900"
        />

        {STAGE13_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage13LevelCompleted(item.level, stage13Progress);
          const isUnlocked = isStage13LevelUnlocked(item.level, stage13Progress, stage12Progress, unlockAll);
          const isCurrent =
            stage12DoneCount >= STAGE12_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage13Level;
          return (
            <React.Fragment key={`s13-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage13Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 14 */}
        <WindingConnector active={stage13DoneCount >= STAGE13_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 14"
          title="Word Detective 🔍"
          subtitle="Syllables · Compounds · Prefixes · Suffixes · Spelling Rules · Schwa"
          doneCount={stage14DoneCount}
          totalCount={STAGE14_ROADMAP_LEVELS.length}
          accentClass="bg-indigo-100 text-indigo-900"
        />

        {STAGE14_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage14LevelCompleted(item.level, stage14Progress);
          const isUnlocked = isStage14LevelUnlocked(item.level, stage14Progress, stage13Progress, unlockAll);
          const isCurrent =
            stage13DoneCount >= STAGE13_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage14Level;
          return (
            <React.Fragment key={`s14-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage14Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 15 */}
        <WindingConnector active={stage14DoneCount >= STAGE14_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 15"
          title="Tricky Words ⭐"
          subtitle="8 Core Groups + 300-Word High-Frequency Collection & Spaced Revision"
          doneCount={stage15DoneCount}
          totalCount={STAGE15_ROADMAP_LEVELS.length}
          accentClass="bg-rose-100 text-rose-900"
        />

        {STAGE15_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage15LevelCompleted(item.level, stage15Progress);
          const isUnlocked = isStage15LevelUnlocked(item.level, stage15Progress, stage14Progress, unlockAll);
          const isCurrent =
            stage14DoneCount >= STAGE14_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage15Level;
          return (
            <React.Fragment key={`s15-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage15Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* STAGE 16 */}
        <WindingConnector active={stage15DoneCount >= STAGE15_ROADMAP_LEVELS.length || unlockAll} curveDir="left" />
        <StageBanner
          stageLabel="Stage 16"
          title="Silent Letters 🤫"
          subtitle="K · W · G · B · L · H · T · N · P · S · C · D"
          doneCount={stage16DoneCount}
          totalCount={STAGE16_ROADMAP_LEVELS.length}
          accentClass="bg-teal-100 text-teal-900"
        />

        {STAGE16_ROADMAP_LEVELS.map((item, idx) => {
          const isDone = isStage16LevelCompleted(item.level, stage16Progress);
          const isUnlocked = isStage16LevelUnlocked(item.level, stage16Progress, stage15Progress, unlockAll);
          const isCurrent =
            stage15DoneCount >= STAGE15_ROADMAP_LEVELS.length &&
            isUnlocked &&
            !isDone &&
            item.level === currentStage16Level;
          return (
            <React.Fragment key={`s16-${item.level}`}>
              <WindingConnector active={isDone || isUnlocked} curveDir={idx % 2 === 0 ? 'right' : 'left'} />
              <RoadmapNodeCard
                badgeLabel={`Level ${item.level}`}
                title={item.title}
                preview={item.preview}
                nodeLabel={item.level}
                isDone={isDone}
                isCurrent={isCurrent}
                isUnlocked={isUnlocked}
                offsetClass={getOffset(idx)}
                onClick={() => isUnlocked && onSelectStage16Level(item.level)}
              />
            </React.Fragment>
          );
        })}

        {/* Castle Milestone */}
        <WindingConnector active={stage16DoneCount >= STAGE16_ROADMAP_LEVELS.length} curveDir="left" />
        <div className="roadmap-surface rounded-3xl px-6 py-4 text-center max-w-sm">
          <div className="text-2xl mb-1" aria-hidden="true">
            🏰
          </div>
          <div className="font-display text-base font-extrabold text-[#172554]">
            Magic Reading Castle
          </div>
          <div className="text-xs font-semibold text-slate-600">
            Every lesson brings you one step closer!
          </div>
        </div>
      </div>
    </div>
  );
};
