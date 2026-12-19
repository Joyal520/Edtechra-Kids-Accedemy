import React, { useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  Gamepad2,
  Gift,
  Lock,
  Play,
  Target,
} from 'lucide-react';
import type { AppRoute } from '../components/layout/AppShell';
import {
  isSatpinStageCompleted,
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
  useApp,
  type Stage2RoadmapLevelNumber,
  type Stage3RoadmapLevelNumber,
  type Stage4RoadmapLevelNumber,
  type Stage5RoadmapLevelNumber,
  type Stage6RoadmapLevelNumber,
  type Stage7RoadmapLevelNumber,
  type Stage8RoadmapLevelNumber,
  type Stage9RoadmapLevelNumber,
  type Stage10RoadmapLevelNumber,
  type Stage11RoadmapLevelNumber,
  type Stage12RoadmapLevelNumber,
  type Stage13RoadmapLevelNumber,
  type Stage14RoadmapLevelNumber,
  type Stage15RoadmapLevelNumber,
  type Stage16RoadmapLevelNumber,
} from '../store/AppContext';
import { STAGES } from '../curriculum';
import { SATPIN_ROADMAP_STEPS } from '../components/satpin/satpinData';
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
  STAGE11_WORD_GROUP_LEVELS,
  STAGE12_WORD_GROUP_LEVELS,
  STAGE13_WORD_GROUP_LEVELS,
} from '../components/stage2/wordGroupLevels';

interface HomeViewProps {
  onNavigate: (r: AppRoute) => void;
}

type PathStageOption = 'stage1' | 'stage2' | 'stage3' | 'stage4' | 'stage5' | 'stage6' | 'stage7' | 'stage8' | 'stage9' | 'stage10' | 'stage11' | 'stage12' | 'stage13' | 'stage14' | 'stage15' | 'stage16';

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const { activeProfile, settings, isUnitUnlocked } = useApp();
  const [selectedStage, setSelectedStage] = useState<PathStageOption>('stage1');

  const satpinCompleted = activeProfile?.satpinProgress?.completedSteps ?? [];
  const satpinCurrent = activeProfile?.satpinProgress?.currentStep ?? 'letters';
  const s2 = activeProfile?.stage2Progress;
  const unlockAll = settings.unlockAllMode;

  const stage2LevelsList = Array.from({ length: 17 }, (_, i) => (i + 1) as Stage2RoadmapLevelNumber);
  const currentStage2Level =
    stage2LevelsList.find(
      (l) =>
        isStage2LevelUnlocked(l, s2, satpinCompleted, unlockAll) &&
        !isStage2LevelCompleted(l, s2)
    ) ?? 1;

  const handleContinueLearning = () => {
    if (!isSatpinStageCompleted(satpinCompleted)) {
      onNavigate({ name: 'satpin', step: satpinCurrent });
    } else {
      onNavigate({ name: 'stage2-alphabet', level: currentStage2Level });
    }
  };

  const currentStageLabel = !isSatpinStageCompleted(satpinCompleted)
    ? `Stage 1 · Level ${Math.min(SATPIN_ROADMAP_STEPS.length, satpinCompleted.length + 1)} of ${SATPIN_ROADMAP_STEPS.length}`
    : `Stage 2 · Level ${currentStage2Level} of 17`;

  // Real Today's Goal data from activeProfile
  const quest = activeProfile?.dailyQuest;
  const completedToday = quest?.completedCount ?? 0;
  const targetToday = quest?.targetCount ?? 3;
  const goalPct = Math.min(100, Math.round((completedToday / Math.max(1, targetToday)) * 100));

  const todayTasks = [
    {
      label: 'Watch today’s lesson',
      done: completedToday >= 1 || satpinCompleted.length > 0,
      onClick: () => onNavigate({ name: 'journey' }),
    },
    {
      label: 'Complete a practice activity',
      done: completedToday >= 2 || (activeProfile?.activityHistory?.length ?? 0) > 0,
      onClick: () => onNavigate({ name: 'games' }),
    },
    {
      label: 'Play a phonics game',
      done: completedToday >= 3,
      onClick: () => onNavigate({ name: 'games' }),
    },
  ];

  // Dynamic Learning Path Nodes for selected stage
  const pathNodes = useMemo(() => {
    if (selectedStage === 'stage1') {
      const letters = ['S', 'A', 'T', 'P', 'I', 'N'];
      const learned = activeProfile?.satpinProgress?.lettersLearned ?? [];
      return {
        title: 'Stage 1: Letter Sounds',
        items: letters.map((ch, idx) => {
          const done = learned.includes(ch) || satpinCompleted.includes('letters');
          const unlocked = unlockAll || idx === 0 || learned.includes(letters[idx - 1]);
          const current = !done && unlocked;
          return {
            id: `s1-${ch}`,
            label: ch,
            sublabel: 'Sound',
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'satpin', step: 'letters' }),
          };
        }),
      };
    }

    if (selectedStage === 'stage2') {
      const levels: { level: Stage2RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'M, D, G, O' },
        { level: 2, label: 'L2', sub: 'Trace' },
        ...STAGE2_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage2RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 15, label: 'L15', sub: 'Pictures' },
        { level: 16, label: 'L16', sub: 'Revision' },
        { level: 17, label: 'L17', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 2: Growing Sounds',
        items: levels.map((item) => {
          const done = isStage2LevelCompleted(item.level, s2);
          const unlocked = isStage2LevelUnlocked(item.level, s2, satpinCompleted, unlockAll);
          const current = unlocked && !done && item.level === currentStage2Level;
          return {
            id: `s2-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage2-alphabet', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage3') {
      const s3 = activeProfile?.stage3Progress;
      const stage3LevelsList = Array.from({ length: 17 }, (_, i) => (i + 1) as Stage3RoadmapLevelNumber);
      const currentStage3Level =
        stage3LevelsList.find(
          (l) => isStage3LevelUnlocked(l, s3, s2, unlockAll) && !isStage3LevelCompleted(l, s3)
        ) ?? 1;
      const levels: { level: Stage3RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'C, K, E, U' },
        { level: 2, label: 'L2', sub: 'Trace' },
        ...STAGE3_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage3RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 15, label: 'L15', sub: 'Pictures' },
        { level: 16, label: 'L16', sub: 'Revision' },
        { level: 17, label: 'L17', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 3: More Sounds',
        items: levels.map((item) => {
          const done = isStage3LevelCompleted(item.level, s3);
          const unlocked = isStage3LevelUnlocked(item.level, s3, s2, unlockAll);
          const current = unlocked && !done && item.level === currentStage3Level;
          return {
            id: `s3-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage3-alphabet', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage4') {
      const s3 = activeProfile?.stage3Progress;
      const s4 = activeProfile?.stage4Progress;
      const stage4LevelsList = Array.from({ length: 17 }, (_, i) => (i + 1) as Stage4RoadmapLevelNumber);
      const currentStage4Level =
        stage4LevelsList.find(
          (l) => isStage4LevelUnlocked(l, s4, s3, unlockAll) && !isStage4LevelCompleted(l, s4)
        ) ?? 1;
      const levels: { level: Stage4RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'R, H, B, F, L' },
        { level: 2, label: 'L2', sub: 'Trace' },
        ...STAGE4_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage4RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 15, label: 'L15', sub: 'Pictures' },
        { level: 16, label: 'L16', sub: 'Revision' },
        { level: 17, label: 'L17', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 4: More Consonant Sounds',
        items: levels.map((item) => {
          const done = isStage4LevelCompleted(item.level, s4);
          const unlocked = isStage4LevelUnlocked(item.level, s4, s3, unlockAll);
          const current = unlocked && !done && item.level === currentStage4Level;
          return {
            id: `s4-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage4-alphabet', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage5') {
      const s4 = activeProfile?.stage4Progress;
      const s5 = activeProfile?.stage5Progress;
      const stage5LevelsList = Array.from({ length: 19 }, (_, i) => (i + 1) as Stage5RoadmapLevelNumber);
      const currentStage5Level =
        stage5LevelsList.find(
          (l) => isStage5LevelUnlocked(l, s5, s4, unlockAll) && !isStage5LevelCompleted(l, s5)
        ) ?? 1;
      const levels: { level: Stage5RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'Rare Letters' },
        { level: 2, label: 'L2', sub: 'Trace' },
        ...STAGE5_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage5RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 17, label: 'L17', sub: 'Pictures' },
        { level: 18, label: 'L18', sub: 'Revision' },
        { level: 19, label: 'L19', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 5: Rare Letters',
        items: levels.map((item) => {
          const done = isStage5LevelCompleted(item.level, s5);
          const unlocked = isStage5LevelUnlocked(item.level, s5, s4, unlockAll);
          const current = unlocked && !done && item.level === currentStage5Level;
          return {
            id: `s5-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage5-digraphs', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage6') {
      const s5 = activeProfile?.stage5Progress;
      const s6 = activeProfile?.stage6Progress;
      const stage6LevelsList = Array.from({ length: 17 }, (_, i) => (i + 1) as Stage6RoadmapLevelNumber);
      const currentStage6Level =
        stage6LevelsList.find(
          (l) => isStage6LevelUnlocked(l, s6, s5, unlockAll) && !isStage6LevelCompleted(l, s6)
        ) ?? 1;
      const levels: { level: Stage6RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'Double Letters' },
        { level: 2, label: 'L2', sub: 'Trace' },
        ...STAGE6_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage6RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 13, label: 'L13', sub: 'Revise All' },
        { level: 14, label: 'L14', sub: 'Challenge' },
        { level: 15, label: 'L15', sub: 'Pictures' },
        { level: 16, label: 'L16', sub: 'Revision' },
        { level: 17, label: 'L17', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 6: Double Trouble',
        items: levels.map((item) => {
          const done = isStage6LevelCompleted(item.level, s6);
          const unlocked = isStage6LevelUnlocked(item.level, s6, s5, unlockAll);
          const current = unlocked && !done && item.level === currentStage6Level;
          return {
            id: `s6-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage6-vowels', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage7') {
      const s6 = activeProfile?.stage6Progress;
      const s7 = activeProfile?.stage7Progress;
      const stage7LevelsList = Array.from({ length: 26 }, (_, i) => (i + 1) as Stage7RoadmapLevelNumber);
      const currentStage7Level =
        stage7LevelsList.find(
          (l) => isStage7LevelUnlocked(l, s7, s6, unlockAll) && !isStage7LevelCompleted(l, s7)
        ) ?? 1;
      const levels: { level: Stage7RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'Blends' },
        { level: 2, label: 'L2', sub: 'Blend It' },
        ...STAGE7_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage7RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 23, label: 'L23', sub: 'Pictures' },
        { level: 24, label: 'L24', sub: 'Revision' },
        { level: 25, label: 'L25', sub: 'Suffixes' },
        { level: 26, label: 'L26', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 7: Blend Builders',
        items: levels.map((item) => {
          const done = isStage7LevelCompleted(item.level, s7);
          const unlocked = isStage7LevelUnlocked(item.level, s7, s6, unlockAll);
          const current = unlocked && !done && item.level === currentStage7Level;
          return {
            id: `s7-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage7-adventures', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage8') {
      const s7 = activeProfile?.stage7Progress;
      const s8 = activeProfile?.stage8Progress;
      const stage8LevelsList = Array.from({ length: 21 }, (_, i) => (i + 1) as Stage8RoadmapLevelNumber);
      const currentStage8Level =
        stage8LevelsList.find(
          (l) => isStage8LevelUnlocked(l, s8, s7, unlockAll) && !isStage8LevelCompleted(l, s8)
        ) ?? 1;
      const levels: { level: Stage8RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'Teams' },
        { level: 2, label: 'L2', sub: 'Trace' },
        ...STAGE8_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage8RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 15, label: 'L15', sub: 'Pictures' },
        { level: 16, label: 'L16', sub: 'Digraphs' },
        { level: 17, label: 'L17', sub: 'Challenge' },
        { level: 18, label: 'L18', sub: 'Revision' },
        { level: 19, label: 'L19', sub: 'Listen' },
        { level: 20, label: 'L20', sub: 'Read' },
        { level: 21, label: 'L21', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 8: Special Sound Teams',
        items: levels.map((item) => {
          const done = isStage8LevelCompleted(item.level, s8);
          const unlocked = isStage8LevelUnlocked(item.level, s8, s7, unlockAll);
          const current = unlocked && !done && item.level === currentStage8Level;
          return {
            id: `s8-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage8-magice', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage9') {
      const s8 = activeProfile?.stage8Progress;
      const s9 = activeProfile?.stage9Progress;
      const stage9LevelsList = Array.from({ length: 19 }, (_, i) => (i + 1) as Stage9RoadmapLevelNumber);
      const currentStage9Level =
        stage9LevelsList.find(
          (l) => isStage9LevelUnlocked(l, s9, s8, unlockAll) && !isStage9LevelCompleted(l, s9)
        ) ?? 1;
      const levels: { level: Stage9RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'Teams' },
        { level: 2, label: 'L2', sub: 'Trace' },
        ...STAGE9_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage9RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 15, label: 'L15', sub: 'Pictures' },
        { level: 16, label: 'L16', sub: 'Revision' },
        { level: 17, label: 'L17', sub: 'OO vs OO' },
        { level: 18, label: 'L18', sub: 'Challenge' },
        { level: 19, label: 'L19', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 9: Vowel Teams 1',
        items: levels.map((item) => {
          const done = isStage9LevelCompleted(item.level, s9);
          const unlocked = isStage9LevelUnlocked(item.level, s9, s8, unlockAll);
          const current = unlocked && !done && item.level === currentStage9Level;
          return {
            id: `s9-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage9-alternatives', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage10') {
      const s9 = activeProfile?.stage9Progress;
      const s10 = activeProfile?.stage10Progress;
      const stage10LevelsList = Array.from({ length: 25 }, (_, i) => (i + 1) as Stage10RoadmapLevelNumber);
      const currentStage10Level =
        stage10LevelsList.find(
          (l) => isStage10LevelUnlocked(l, s10, s9, unlockAll) && !isStage10LevelCompleted(l, s10)
        ) ?? 1;
      const levels: { level: Stage10RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'Patterns' },
        { level: 2, label: 'L2', sub: 'Trace' },
        ...STAGE10_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage10RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 21, label: 'L21', sub: 'Pictures' },
        { level: 22, label: 'L22', sub: 'R-Ctrl' },
        { level: 23, label: 'L23', sub: 'Diphthong' },
        { level: 24, label: 'L24', sub: 'Patterns' },
        { level: 25, label: 'L25', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 10: Vowel Teams 2',
        items: levels.map((item) => {
          const done = isStage10LevelCompleted(item.level, s10);
          const unlocked = isStage10LevelUnlocked(item.level, s10, s9, unlockAll);
          const current = unlocked && !done && item.level === currentStage10Level;
          return {
            id: `s10-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage10-vowels', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage11') {
      const s10 = activeProfile?.stage10Progress;
      const s11 = activeProfile?.stage11Progress;
      const stage11LevelsList = Array.from({ length: 21 }, (_, i) => (i + 1) as Stage11RoadmapLevelNumber);
      const currentStage11Level =
        stage11LevelsList.find(
          (l) => isStage11LevelUnlocked(l, s11, s10, unlockAll) && !isStage11LevelCompleted(l, s11)
        ) ?? 1;
      const levels: { level: Stage11RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'Magic E' },
        { level: 2, label: 'L2', sub: 'Digraphs' },
        { level: 3, label: 'L3', sub: 'Trace' },
        ...STAGE11_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage11RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 18, label: 'L18', sub: 'Contrast' },
        { level: 19, label: 'L19', sub: 'Pictures' },
        { level: 20, label: 'L20', sub: 'Revision' },
        { level: 21, label: 'L21', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 11: Magic E',
        items: levels.map((item) => {
          const done = isStage11LevelCompleted(item.level, s11);
          const unlocked = isStage11LevelUnlocked(item.level, s11, s10, unlockAll);
          const current = unlocked && !done && item.level === currentStage11Level;
          return {
            id: `s11-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage11-magice', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage12') {
      const s11 = activeProfile?.stage11Progress;
      const s12 = activeProfile?.stage12Progress;
      const stage12LevelsList = Array.from({ length: 27 }, (_, i) => (i + 1) as Stage12RoadmapLevelNumber);
      const currentStage12Level =
        stage12LevelsList.find(
          (l) => isStage12LevelUnlocked(l, s12, s11, unlockAll) && !isStage12LevelCompleted(l, s12)
        ) ?? 1;
      const levels: { level: Stage12RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'Discover' },
        { level: 2, label: 'L2', sub: 'Families' },
        ...STAGE12_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage12RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 25, label: 'L25', sub: 'Pictures' },
        { level: 26, label: 'L26', sub: 'Revision' },
        { level: 27, label: 'L27', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 12: Alternative Spellings',
        items: levels.map((item) => {
          const done = isStage12LevelCompleted(item.level, s12);
          const unlocked = isStage12LevelUnlocked(item.level, s12, s11, unlockAll);
          const current = unlocked && !done && item.level === currentStage12Level;
          return {
            id: `s12-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage12-vowels', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage13') {
      const s12 = activeProfile?.stage12Progress;
      const s13 = activeProfile?.stage13Progress;
      const stage13LevelsList = Array.from({ length: 29 }, (_, i) => (i + 1) as Stage13RoadmapLevelNumber);
      const currentStage13Level =
        stage13LevelsList.find(
          (l) => isStage13LevelUnlocked(l, s13, s12, unlockAll) && !isStage13LevelCompleted(l, s13)
        ) ?? 1;
      const levels: { level: Stage13RoadmapLevelNumber; label: string; sub: string }[] = [
        { level: 1, label: 'L1', sub: 'Discover' },
        { level: 2, label: 'L2', sub: 'Families' },
        ...STAGE13_WORD_GROUP_LEVELS.map((d) => ({
          level: d.level as Stage13RoadmapLevelNumber,
          label: `L${d.level}`,
          sub: d.kind === 'blending' ? `G${d.groupId} Words` : `G${d.groupId} Play`,
        })),
        { level: 27, label: 'L27', sub: 'Pictures' },
        { level: 28, label: 'L28', sub: 'Revision' },
        { level: 29, label: 'L29', sub: 'Mastery' },
      ];
      return {
        title: 'Stage 13: Alternative Consonant Spellings',
        items: levels.map((item) => {
          const done = isStage13LevelCompleted(item.level, s13);
          const unlocked = isStage13LevelUnlocked(item.level, s13, s12, unlockAll);
          const current = unlocked && !done && item.level === currentStage13Level;
          return {
            id: `s13-${item.level}`,
            label: item.label,
            sublabel: item.sub,
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage13-consonants', level: item.level }),
          };
        }),
      };
    }

    if (selectedStage === 'stage14') {
      const s13 = activeProfile?.stage13Progress;
      const s14 = activeProfile?.stage14Progress;
      const stage14LevelsList = Array.from({ length: 30 }, (_, i) => (i + 1) as Stage14RoadmapLevelNumber);
      const currentStage14Level =
        stage14LevelsList.find(
          (l) => isStage14LevelUnlocked(l, s14, s13, unlockAll) && !isStage14LevelCompleted(l, s14)
        ) ?? 1;
      return {
        title: 'Stage 14: Word Detective',
        items: stage14LevelsList.map((lvl) => {
          const done = isStage14LevelCompleted(lvl, s14);
          const unlocked = isStage14LevelUnlocked(lvl, s14, s13, unlockAll);
          const current = unlocked && !done && lvl === currentStage14Level;
          return {
            id: `s14-${lvl}`,
            label: `L${lvl}`,
            sublabel: lvl <= 5 ? 'Syllables' : lvl <= 7 ? 'Compound' : lvl <= 11 ? 'Prefixes' : lvl <= 17 ? 'Suffixes' : lvl <= 22 ? 'Rules' : lvl <= 25 ? 'Schwa' : 'Review',
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage14-detective', level: lvl }),
          };
        }),
      };
    }

    if (selectedStage === 'stage15') {
      const s14 = activeProfile?.stage14Progress;
      const s15 = activeProfile?.stage15Progress;
      const stage15LevelsList = Array.from({ length: 26 }, (_, i) => (i + 1) as Stage15RoadmapLevelNumber);
      const currentStage15Level =
        stage15LevelsList.find(
          (l) => isStage15LevelUnlocked(l, s15, s14, unlockAll) && !isStage15LevelCompleted(l, s15)
        ) ?? 1;
      return {
        title: 'Stage 15: Tricky Words',
        items: stage15LevelsList.map((lvl) => {
          const done = isStage15LevelCompleted(lvl, s15);
          const unlocked = isStage15LevelUnlocked(lvl, s15, s14, unlockAll);
          const current = unlocked && !done && lvl === currentStage15Level;
          return {
            id: `s15-${lvl}`,
            label: `L${lvl}`,
            sublabel: lvl <= 2 ? 'Intro' : lvl <= 18 ? `Group ${Math.floor((lvl - 3) / 2) + 1}` : 'Practice',
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage15-tricky', level: lvl }),
          };
        }),
      };
    }

    if (selectedStage === 'stage16') {
      const s15 = activeProfile?.stage15Progress;
      const s16 = activeProfile?.stage16Progress;
      const stage16LevelsList = Array.from({ length: 30 }, (_, i) => (i + 1) as Stage16RoadmapLevelNumber);
      const currentStage16Level =
        stage16LevelsList.find(
          (l) => isStage16LevelUnlocked(l, s16, s15, unlockAll) && !isStage16LevelCompleted(l, s16)
        ) ?? 1;
      return {
        title: 'Stage 16: Silent Letters',
        items: stage16LevelsList.map((lvl) => {
          const done = isStage16LevelCompleted(lvl, s16);
          const unlocked = isStage16LevelUnlocked(lvl, s16, s15, unlockAll);
          const current = unlocked && !done && lvl === currentStage16Level;
          return {
            id: `s16-${lvl}`,
            label: `L${lvl}`,
            sublabel: lvl <= 2 ? 'Intro' : lvl <= 24 ? `Group ${Math.floor((lvl - 3) / 2) + 1}` : 'Practice',
            done,
            current,
            unlocked,
            onClick: () => onNavigate({ name: 'stage16-silent', level: lvl }),
          };
        }),
      };
    }

    const stageNum = Number((selectedStage as string).replace('stage', ''));
    const bundle = STAGES.find((s) => s.theme.id === stageNum) ?? STAGES[0];
    return {
      title: `Stage ${bundle.theme.id}: ${bundle.theme.levelName}`,
      items: bundle.units.slice(0, 6).map((u) => {
        const done = Boolean(activeProfile?.unitProgress?.[u.unitNumber]?.mastered);
        const unlocked = isUnitUnlocked(u.unitNumber);
        const current = u.unitNumber === activeProfile?.currentUnit && !done;
        return {
          id: `u-${u.unitNumber}`,
          label: `U${u.unitNumber}`,
          sublabel: u.title.split(' ')[0],
          done,
          current,
          unlocked,
          onClick: () => onNavigate({ name: 'unit', unitNumber: u.unitNumber }),
        };
      }),
    };
  }, [selectedStage, activeProfile, s2, satpinCompleted, unlockAll, currentStage2Level]);

  const doneInSelectedStage = pathNodes.items.filter((n) => n.done).length;
  const stagePct = Math.round((doneInSelectedStage / Math.max(1, pathNodes.items.length)) * 100);

  const moduleCards = [
    {
      title: 'Lessons',
      subtitle: 'Learn new sounds',
      icon: <BookOpen className="w-7 h-7 text-violet-600" />,
      bg: 'bg-[rgba(245,243,255,0.88)] backdrop-blur-sm border-white/85 shadow-[0_6px_20px_rgba(23,37,84,0.06)]',
      iconBg: 'bg-white/95 text-violet-600',
      onClick: () => onNavigate({ name: 'journey' }),
    },
    {
      title: 'Practice',
      subtitle: 'Build your skills',
      icon: <Target className="w-7 h-7 text-blue-600" />,
      bg: 'bg-[rgba(240,249,255,0.88)] backdrop-blur-sm border-white/85 shadow-[0_6px_20px_rgba(23,37,84,0.06)]',
      iconBg: 'bg-white/95 text-blue-600',
      onClick: () => onNavigate({ name: 'stage2-alphabet', level: 4 }),
    },
    {
      title: 'Games',
      subtitle: 'Learn with fun',
      icon: <Gamepad2 className="w-7 h-7 text-rose-500" />,
      bg: 'bg-[rgba(255,247,237,0.88)] backdrop-blur-sm border-white/85 shadow-[0_6px_20px_rgba(23,37,84,0.06)]',
      iconBg: 'bg-white/95 text-rose-500',
      onClick: () => onNavigate({ name: 'games' }),
    },
    {
      title: 'Progress',
      subtitle: 'See how you grow',
      icon: <BarChart3 className="w-7 h-7 text-emerald-600" />,
      bg: 'bg-[rgba(236,253,245,0.88)] backdrop-blur-sm border-white/85 shadow-[0_6px_20px_rgba(23,37,84,0.06)]',
      iconBg: 'bg-white/95 text-emerald-600',
      onClick: () => onNavigate({ name: 'rewards' }),
    },
    {
      title: 'Rewards',
      subtitle: 'Unlock achievements',
      icon: <Gift className="w-7 h-7 text-amber-600" />,
      bg: 'bg-[rgba(254,252,232,0.88)] backdrop-blur-sm border-white/85 shadow-[0_6px_20px_rgba(23,37,84,0.06)]',
      iconBg: 'bg-white/95 text-amber-600',
      onClick: () => onNavigate({ name: 'rewards' }),
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. OPEN WATERCOLOR HERO (BLENDS INTO THE ILLUSTRATED WORLD) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-center gap-4 pt-1 sm:pt-3">
        <div className="lg:col-span-7 home-hero-surface rounded-3xl p-6 sm:p-8 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-sky-200/80 text-[#2563EB] text-xs font-extrabold uppercase tracking-wider shadow-xs">
            {currentStageLabel}
          </span>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#172554] leading-[1.12] tracking-tight">
            Learn to Read with Phonics
          </h1>

          <p className="text-sm sm:text-base font-medium text-slate-700 max-w-md leading-relaxed">
            Step by step. Sound by sound. Become a confident reader.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleContinueLearning}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#22C55E] hover:bg-emerald-500 active:scale-95 text-white font-display text-base sm:text-lg font-extrabold shadow-lg shadow-emerald-600/25 transition"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Continue Learning</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ name: 'journey' })}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/90 hover:bg-white border border-slate-200/80 text-[#172554] font-bold text-sm transition"
            >
              <span>View Full Roadmap</span>
            </button>
          </div>
        </div>

        {/* Open Scenic Window on Desktop/Tablet so the Girl, Cliff & Castle remain clearly visible */}
        <div className="hidden lg:block lg:col-span-5 min-h-[210px]" aria-hidden="true" />
      </section>

      {/* 2. MIDDLE GRID: MY LEARNING PATH (LEFT) + TODAY'S GOAL & YOUR PROGRESS (RIGHT) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: My Learning Path + Module Cards */}
        <div className="lg:col-span-8 space-y-5">
          {/* Interactive Learning Path Card */}
          <section className="rounded-3xl home-surface p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#172554]">
                  My Learning Path
                </h2>
                <p className="text-xs font-bold text-slate-500">
                  {doneInSelectedStage} / {pathNodes.items.length} lessons completed ({stagePct}%)
                </p>
              </div>

              <div className="relative">
                <select
                  aria-label="Select Stage"
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value as PathStageOption)}
                  className="appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-3.5 pr-9 py-2 text-xs sm:text-sm font-bold text-[#172554] hover:border-blue-400 cursor-pointer"
                >
                  <option value="stage1">Stage 1: Letter Sounds</option>
                  <option value="stage2">Stage 2: More Sounds &amp; Words</option>
                  <option value="stage3">Stage 3: Blending &amp; Digraphs</option>
                  <option value="stage4">Stage 4: CVC &amp; Blends</option>
                  <option value="stage5">Stage 5: Vowel Teams</option>
                  <option value="stage6">Stage 6: Advanced Phonics</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Connected Horizontal Nodes (Desktop/Tablet) / Clean Grid (Mobile) */}
            <div className="relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-2 py-2 overflow-x-auto no-scrollbar">
              {pathNodes.items.map((node, idx) => (
                <React.Fragment key={node.id}>
                  <button
                    type="button"
                    disabled={!node.unlocked}
                    onClick={node.onClick}
                    className="flex flex-col items-center gap-1.5 min-w-[56px] group"
                  >
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-display text-base sm:text-lg font-extrabold transition ${
                        node.done
                          ? 'bg-[#22C55E] text-white shadow-sm group-hover:scale-105'
                          : node.current
                            ? 'bg-gradient-to-br from-violet-500 to-[#2563EB] text-white ring-4 ring-violet-100 scale-110 shadow-md'
                            : node.unlocked
                              ? 'bg-sky-50 text-[#2563EB] border-2 border-sky-200 group-hover:border-blue-400'
                              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {node.done ? (
                        <Check className="w-6 h-6 stroke-[3]" />
                      ) : node.current ? (
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      ) : !node.unlocked ? (
                        <Lock className="w-4 h-4" />
                      ) : (
                        <span>{node.label}</span>
                      )}
                    </div>
                    <span className="font-display text-xs font-extrabold text-[#172554]">
                      {node.label}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {node.sublabel}
                    </span>
                  </button>

                  {idx < pathNodes.items.length - 1 && (
                    <div
                      className={`hidden sm:block flex-1 h-1 rounded-full min-w-[12px] -mt-8 ${
                        node.done ? 'bg-[#22C55E]' : 'bg-slate-200'
                      }`}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </section>

          {/* Learning Module Cards */}
          <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {moduleCards.map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={card.onClick}
                className={`rounded-3xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md flex flex-col items-center text-center gap-2.5 ${card.bg}`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xs ${card.iconBg}`}
                >
                  {card.icon}
                </div>
                <div>
                  <div className="font-display text-sm sm:text-base font-extrabold text-[#172554]">
                    {card.title}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 leading-tight mt-0.5">
                    {card.subtitle}
                  </div>
                </div>
              </button>
            ))}
          </section>
        </div>

        {/* Right: Today's Goal + Your Progress */}
        <div className="lg:col-span-4 space-y-5">
          {/* Today's Goal */}
          <section className="rounded-3xl home-surface p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </div>
                <h2 className="font-display text-base sm:text-lg font-extrabold text-[#172554]">
                  Today’s Goal
                </h2>
              </div>
              <span className="text-xs font-extrabold text-slate-500 tabular-nums">
                {completedToday} of {targetToday} completed
              </span>
            </div>

            <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-[#22C55E] rounded-full transition-all duration-300"
                style={{ width: `${goalPct}%` }}
              />
            </div>

            <div className="space-y-2">
              {todayTasks.map((t) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={t.onClick}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white/75 hover:bg-white/95 border border-white/70 text-left transition"
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      t.done
                        ? 'bg-[#22C55E] text-white'
                        : 'border-2 border-slate-300 bg-white'
                    }`}
                  >
                    {t.done && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-bold ${
                      t.done ? 'text-slate-700' : 'text-[#172554]'
                    }`}
                  >
                    {t.label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Your Progress */}
          <section className="rounded-3xl home-surface p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Award className="w-4 h-4" />
                </div>
                <h2 className="font-display text-base sm:text-lg font-extrabold text-[#172554]">
                  Your Progress
                </h2>
              </div>
              <span className="font-display text-lg font-extrabold text-[#14B8A6] tabular-nums">
                {stagePct}%
              </span>
            </div>

            <div className="text-xs font-bold text-slate-500">
              {pathNodes.title}
            </div>

            <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#2563EB] to-[#14B8A6] rounded-full transition-all duration-500"
                style={{ width: `${stagePct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs font-bold text-slate-500 pt-1">
              <span>{activeProfile?.wordsMastered?.length ?? 0} words mastered</span>
              <span>{activeProfile?.earnedBadges?.length ?? 0} badges</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
