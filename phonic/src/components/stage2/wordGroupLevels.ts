import type {
  Stage2PracticeActivityId,
  Stage2WordGroupId,
  Stage3WordGroupId,
  Stage4WordGroupId,
  Stage5WordGroupId,
  Stage6WordGroupId,
  Stage7WordGroupId,
  Stage8WordGroupId,
  Stage9WordGroupId,
  Stage10WordGroupId,
  Stage11WordGroupId,
  Stage12WordGroupId,
  Stage13WordGroupId,
} from '../../store/AppContext';

export type WordGroupActivityKind = 'blending' | Stage2PracticeActivityId;

export interface Stage2WordLevelDescriptor {
  level: number;
  groupId: Stage2WordGroupId;
  kind: 'blending' | 'activities';
  title: string;
  preview: string;
}

export interface WordGroupLevelDescriptor<TGroupId extends number = number> {
  level: number;
  groupId: TGroupId;
  kind: WordGroupActivityKind;
  title: string;
  preview: string;
}

const STANDARD_GROUP_ACTIVITIES: {
  kind: WordGroupActivityKind;
  title: string;
  preview: string;
}[] = [
  {
    kind: 'blending',
    title: 'Word Blending Activities',
    preview: 'Blend & Read 10 Words',
  },
  {
    kind: 'listenAndTap',
    title: 'Listen and Tap',
    preview: '5 Questions · Hear & Tap the Word',
  },
  {
    kind: 'missingLetter',
    title: 'Missing Letter',
    preview: '5 Questions · Complete the Word',
  },
  {
    kind: 'listenAndSpell',
    title: 'Listen and Spell',
    preview: '5 Questions · Active Spelling',
  },
  {
    kind: 'lookListenLearn',
    title: 'Look, Listen & Learn',
    preview: '10 Questions · Pictures & Audio',
  },
];

const STAGE3_GROUP4_ACTIVITIES: {
  kind: WordGroupActivityKind;
  title: string;
  preview: string;
}[] = [
  {
    kind: 'blending',
    title: 'Word Blending Activities',
    preview: 'Blend & Read 10 Words',
  },
  {
    kind: 'listenAndTap',
    title: 'Listen and Tap',
    preview: '5 Questions · Hear & Tap the Word',
  },
  {
    kind: 'missingLetter',
    title: 'Missing Letter',
    preview: '5 Questions · Complete the Word',
  },
  {
    kind: 'listenAndSpell',
    title: 'Listen and Spell',
    preview: '5 Questions · Active Spelling',
  },
  {
    kind: 'wordTransformation',
    title: 'Word Transformation',
    preview: '5 Questions · Transform the Word',
  },
  {
    kind: 'lookListenLearn',
    title: 'Look, Listen & Learn',
    preview: '10 Questions · Pictures & Audio',
  },
];

function buildGroupLevels<TGroupId extends number>(
  groupIds: readonly TGroupId[],
  startLevel: number,
  getActivities: (groupId: TGroupId) => typeof STANDARD_GROUP_ACTIVITIES
): WordGroupLevelDescriptor<TGroupId>[] {
  const result: WordGroupLevelDescriptor<TGroupId>[] = [];
  let level = startLevel;
  for (const groupId of groupIds) {
    for (const act of getActivities(groupId)) {
      result.push({
        level,
        groupId,
        kind: act.kind,
        title: `${act.title} · Group ${groupId}`,
        preview: act.preview,
      });
      level += 1;
    }
  }
  return result;
}

const STAGE2_GROUP_PREVIEWS: Record<Stage2WordGroupId, { meet: string; activities: string }> = {
  1: { meet: 'MAN · MAP · MAT · MAD', activities: 'Listen and Tap + Missing Letter' },
  2: { meet: 'DAD · GAP · GAS', activities: 'Listen and Tap + Missing Letter' },
  3: { meet: 'DID · DIM · DIP · DIG', activities: 'Listen and Tap + Missing Letter' },
  4: { meet: 'DOG · DOT · GOT · MOP', activities: 'Listen and Tap + Missing Letter' },
  5: { meet: 'PIG · POT · TOP · NOD', activities: 'Listen and Tap + Missing Letter' },
  6: { meet: 'NOT · ON · AND', activities: 'Listen and Tap + Missing Letter' },
};

/** Stage 2 Word Group Levels: Levels 3–14 (6 groups × 2 levels each) */
export const STAGE2_WORD_GROUP_LEVELS: Stage2WordLevelDescriptor[] = (
  [1, 2, 3, 4, 5, 6] as Stage2WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE2_GROUP_PREVIEWS[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as const,
      title: `Meet My Words – Group ${groupId}`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'activities' as const,
      title: `Group ${groupId} Activities`,
      preview: info.activities,
    },
  ];
});

const STAGE3_GROUP_PREVIEWS: Record<Stage3WordGroupId, { meet: string; activities: string }> = {
  1: { meet: 'CAT · CAN · CAP · CAB', activities: 'Listen and Tap + Missing Letter' },
  2: { meet: 'KIT · KID · KEG · KEN', activities: 'Listen and Tap + Missing Letter' },
  3: { meet: 'PET · PEN · TEN · NET', activities: 'Listen and Tap + Missing Letter' },
  4: { meet: 'CUP · CUT · CUB · BUG', activities: 'Listen and Tap + Missing Letter' },
  5: { meet: 'SUN · RUN · FUN · GUM', activities: 'Listen and Tap + Missing Letter' },
  6: { meet: 'MEN · MET · MUD · NUT', activities: 'Listen and Tap + Missing Letter' },
};

/** Stage 3 Word Group Levels: Levels 3–14 (6 groups × 2 levels each) */
export const STAGE3_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage3WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6] as Stage3WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE3_GROUP_PREVIEWS[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet My Words – Group ${groupId}`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `Group ${groupId} Activities`,
      preview: info.activities,
    },
  ];
});

const STAGE4_GROUP_PREVIEWS: Record<Stage4WordGroupId, { meet: string; activities: string }> = {
  1: { meet: 'RAM · RAN · RAT · RIP', activities: 'Listen and Tap + Missing Letter' },
  2: { meet: 'HAT · HAM · HIT · HEN', activities: 'Listen and Tap + Missing Letter' },
  3: { meet: 'BAT · BAG · BED · BIG', activities: 'Listen and Tap + Missing Letter' },
  4: { meet: 'FAN · FAT · FIT · FUN', activities: 'Listen and Tap + Missing Letter' },
  5: { meet: 'LAP · LEG · LIP · LOT', activities: 'Listen and Tap + Missing Letter' },
  6: { meet: 'RED · RUG · RUB · LOG', activities: 'Listen and Tap + Missing Letter' },
};

/** Stage 4 Word Group Levels: Levels 3–14 (6 groups × 2 levels each) */
export const STAGE4_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage4WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6] as Stage4WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE4_GROUP_PREVIEWS[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet My Words – Group ${groupId}`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `Group ${groupId} Activities`,
      preview: info.activities,
    },
  ];
});

const STAGE5_GROUP_PREVIEWS: Record<Stage5WordGroupId, { meet: string; activities: string }> = {
  1: { meet: 'JAM · JET · JIG · JOG', activities: 'Listen and Tap + Missing Letter' },
  2: { meet: 'VAN · VET · VEST · VANS', activities: 'Listen and Tap + Missing Letter' },
  3: { meet: 'WET · WIN · WIG · WAG', activities: 'Listen and Tap + Missing Letter' },
  4: { meet: 'YES · YET · YAM · YAP', activities: 'Listen and Tap + Missing Letter' },
  5: { meet: 'ZIP · ZAP · ZIG · ZAG', activities: 'Listen and Tap + Missing Letter' },
  6: { meet: 'SIX · MIX · FIX · BOX', activities: 'Listen and Tap + Missing Sound' },
  7: { meet: 'QUIT · QUIZ · QUIP · QUILT', activities: 'Listen and Tap + Missing Sound' },
};

/** Stage 5 Word Group Levels: Levels 3–16 (7 groups × 2 levels each) */
export const STAGE5_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage5WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6, 7] as Stage5WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE5_GROUP_PREVIEWS[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet My Words – Group ${groupId}`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `Group ${groupId} Activities`,
      preview: info.activities,
    },
  ];
});

const STAGE6_GROUP_PREVIEWS: Record<Stage6WordGroupId, { meet: string; activities: string }> = {
  1: { meet: 'PUFF · HUFF · OFF · CUFF', activities: 'Listen and Tap + Missing Sound' },
  2: { meet: 'BELL · HILL · DOLL · FULL', activities: 'Listen and Tap + Missing Sound' },
  3: { meet: 'KISS · MISS · BOSS · MESS', activities: 'Listen and Tap + Missing Sound' },
  4: { meet: 'BUZZ · FIZZ · JAZZ · FUZZ', activities: 'Listen and Tap + Missing Sound' },
  5: { meet: 'DUCK · NECK · SOCK · LOCK', activities: 'Listen and Tap + Missing Sound' },
};

/** Stage 6 Word Group Levels: Levels 3–12 (5 groups × 2 levels each) */
export const STAGE6_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage6WordGroupId>[] = (
  [1, 2, 3, 4, 5] as Stage6WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE6_GROUP_PREVIEWS[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet ${['FF', 'LL', 'SS', 'ZZ', 'CK'][idx]}`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `${['FF', 'LL', 'SS', 'ZZ', 'CK'][idx]} Activities`,
      preview: info.activities,
    },
  ];
});

export function getStage6WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage6WordGroupId> | undefined {
  return STAGE6_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

const STAGE7_GROUP_META: Record<
  Stage7WordGroupId,
  { meetTitle: string; actTitle: string; meet: string; activities: string }
> = {
  1: { meetTitle: 'Meet CCVC – Group 1', actTitle: 'CCVC Group 1 Activities', meet: 'STOP · STEP · SPIN · SNAP · SKIP · SWIM', activities: 'Listen and Tap + Missing Sound' },
  2: { meetTitle: 'Meet CCVC – Group 2', actTitle: 'CCVC Group 2 Activities', meet: 'FROG · GRIP · DRUM · CLAP · FLAG · PLAN', activities: 'Listen and Tap + Missing Sound' },
  3: { meetTitle: 'Meet CCVC – Group 3', actTitle: 'CCVC Group 3 Activities', meet: 'SLIP · TRIP · CRAB · TWIN · GLAD', activities: 'Listen and Tap + Missing Sound' },
  4: { meetTitle: 'Meet CVCC – Group 1', actTitle: 'CVCC Group 1 Activities', meet: 'HAND · MILK · TENT · JUMP · NEST · LAMP', activities: 'Listen and Tap + Missing Sound' },
  5: { meetTitle: 'Meet CVCC – Group 2', actTitle: 'CVCC Group 2 Activities', meet: 'BELT · GIFT · HELP · SAND · DESK · TUSK', activities: 'Listen and Tap + Missing Sound' },
  6: { meetTitle: 'Meet CCVCC – Group 1', actTitle: 'CCVCC Group 1 Activities', meet: 'PLANT · STAMP · BLEND · CRISP · TRUST', activities: 'Listen and Tap + Missing Sound' },
  7: { meetTitle: 'Meet CCVCC – Group 2', actTitle: 'CCVCC Group 2 Activities', meet: 'STAND · CLAMP · FROST · GRUNT', activities: 'Listen and Tap + Missing Sound' },
  8: { meetTitle: 'Meet Suffix -s', actTitle: 'Suffix -s Activities', meet: 'CATS · DOGS · KICKS · TENTS · JUMPS', activities: 'Listen and Tap + Missing Ending' },
  9: { meetTitle: 'Meet Suffix -es', actTitle: 'Suffix -es Activities', meet: 'BOXES · KISSES', activities: 'Listen and Tap + Missing Ending' },
  10: { meetTitle: 'Meet Suffix -ing', actTitle: 'Suffix -ing Activities', meet: 'JUMPING · HELPING', activities: 'Listen and Tap + Missing Ending' },
};

/** Stage 7 Word Group Levels: Levels 3–22 (10 groups × 2 levels each) */
export const STAGE7_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage7WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as Stage7WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE7_GROUP_META[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: info.meetTitle,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: info.actTitle,
      preview: info.activities,
    },
  ];
});

export function getStage7WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage7WordGroupId> | undefined {
  return STAGE7_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

const STAGE8_GROUP_META: Record<
  Stage8WordGroupId,
  { grapheme: string; meet: string; activities: string }
> = {
  1: { grapheme: 'SH', meet: 'SHIP · SHOP · SHED · FISH · SHELL', activities: 'Listen and Tap + Missing Sound' },
  2: { grapheme: 'CH', meet: 'CHIP · CHIN · CHAT · MUCH · LUNCH', activities: 'Listen and Tap + Missing Sound' },
  3: { grapheme: 'TH', meet: 'THIN · BATH (Unvoiced) · THIS · THAT (Voiced)', activities: 'Listen and Tap + Sound Recognition' },
  4: { grapheme: 'NG', meet: 'RING · SING · SONG · LONG · KING', activities: 'Listen and Tap + Missing Sound' },
  5: { grapheme: 'NK', meet: 'BANK · PINK · THINK · SINK · TRUNK', activities: 'Listen and Tap + Missing Sound' },
  6: { grapheme: 'WH', meet: 'WHEN · WHIP · WHICH', activities: 'Listen and Tap + Missing Sound' },
};

/** Stage 8 Word Group Levels: Levels 3–14 (6 groups × 2 levels each) */
export const STAGE8_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage8WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6] as Stage8WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE8_GROUP_META[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet ${info.grapheme}`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `${info.grapheme} Activities`,
      preview: info.activities,
    },
  ];
});

export function getStage8WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage8WordGroupId> | undefined {
  return STAGE8_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

const STAGE9_GROUP_META: Record<
  Stage9WordGroupId,
  { grapheme: string; meet: string; activities: string }
> = {
  1: { grapheme: 'AI', meet: 'RAIN · TAIL · WAIT · PAINT · SNAIL', activities: 'Listen and Tap + Missing Sound' },
  2: { grapheme: 'EE', meet: 'FEET · SEE · TREE · GREEN · SLEEP · SEEM', activities: 'Listen and Tap + Missing Sound' },
  3: { grapheme: 'IGH', meet: 'HIGH · NIGHT · LIGHT · RIGHT · FIGHT · SIGH', activities: 'Listen and Tap + Missing Sound' },
  4: { grapheme: 'OA', meet: 'BOAT · SOAP · COAT · ROAD · GOAT · TOAST', activities: 'Listen and Tap + Missing Sound' },
  5: { grapheme: 'OO Long', meet: 'MOON · ZOO · FOOD · SPOON · BROOM · ROOF', activities: 'Listen and Tap + Missing Sound' },
  6: { grapheme: 'OO Short', meet: 'BOOK · LOOK · GOOD · WOOD · FOOT · COOK', activities: 'Listen and Tap + Missing Sound' },
};

/** Stage 9 Word Group Levels: Levels 3–14 (6 groups × 2 levels each) */
export const STAGE9_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage9WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6] as Stage9WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE9_GROUP_META[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet ${info.grapheme}`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `${info.grapheme} Activities`,
      preview: info.activities,
    },
  ];
});

export function getStage9WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage9WordGroupId> | undefined {
  return STAGE9_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

const STAGE10_GROUP_META: Record<
  Stage10WordGroupId,
  { unit: string; grapheme: string; meet: string; activities: string }
> = {
  1: { unit: '10A', grapheme: 'AR', meet: 'CAR · FARM · PARK · SHARK · START', activities: 'Listen and Tap + Missing Sound' },
  2: { unit: '10A', grapheme: 'OR', meet: 'FORK · CORN · STORM · HORSE · SPORT', activities: 'Listen and Tap + Missing Sound' },
  3: { unit: '10B', grapheme: 'UR', meet: 'TURN · BURN · HURT · NURSE · CURL · PURSE', activities: 'Listen and Tap + Missing Sound' },
  4: { unit: '10B', grapheme: 'ER', meet: 'LETTER · FARMER · WATER · FINGER · NUMBER', activities: 'Listen and Tap + Missing Sound' },
  5: { unit: '10C', grapheme: 'OW', meet: 'COW · DOWN · TOWN · BROWN · OWL · NOW · HOW', activities: 'Listen and Tap + Missing Sound' },
  6: { unit: '10C', grapheme: 'OI', meet: 'COIN · BOIL · SOIL · OIL · POINT · JOIN', activities: 'Listen and Tap + Missing Sound' },
  7: { unit: '10D', grapheme: 'EAR', meet: 'EAR · HEAR · NEAR · DEAR · YEAR', activities: 'Listen and Tap + Missing Sound' },
  8: { unit: '10D', grapheme: 'AIR', meet: 'AIR · HAIR · FAIR · CHAIR · STAIR', activities: 'Listen and Tap + Missing Sound' },
  9: { unit: '10E', grapheme: 'URE', meet: 'SURE · PURE · CURE', activities: 'Listen and Tap + Missing Sound' },
};

/** Stage 10 Word Group Levels: Levels 3–20 (9 groups × 2 levels each across Units 10A–10E) */
export const STAGE10_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage10WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6, 7, 8, 9] as Stage10WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE10_GROUP_META[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet ${info.grapheme}`,
      preview: `${info.unit} · ${info.meet}`,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `${info.grapheme} Activities`,
      preview: info.activities,
    },
  ];
});

export function getStage10WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage10WordGroupId> | undefined {
  return STAGE10_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

const STAGE11_GROUP_META: Record<
  Stage11WordGroupId,
  { grapheme: string; meet: string; activities: string }
> = {
  1: { grapheme: 'A-E', meet: 'CAKE · MAKE · NAME · GAME · SNAKE · BRAVE', activities: 'Listen and Tap + Missing Sound' },
  2: { grapheme: 'E-E', meet: 'THESE · THEME · PETE · COMPLETE', activities: 'Listen and Tap + Missing Sound' },
  3: { grapheme: 'I-E', meet: 'BIKE · TIME · FIVE · WHITE · SHINE · SLIDE', activities: 'Listen and Tap + Missing Sound' },
  4: { grapheme: 'O-E', meet: 'HOME · BONE · NOSE · STONE · DROVE', activities: 'Listen and Tap + Missing Sound' },
  5: { grapheme: 'U-E', meet: 'CUBE · TUNE · HUGE · RUDE · FLUTE', activities: 'Listen and Tap + Missing Sound' },
  6: { grapheme: 'UE', meet: 'BLUE · GLUE · CLUE · TRUE · CUE', activities: 'Listen and Tap + Missing Sound' },
  7: { grapheme: 'EW', meet: 'NEW · FLEW · GREW · CHEW', activities: 'Listen and Tap + Missing Sound' },
};

/** Stage 11 Word Group Levels: Levels 4–17 (7 groups × 2 levels each) */
export const STAGE11_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage11WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6, 7] as Stage11WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 4 + idx * 2;
  const info = STAGE11_GROUP_META[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet ${info.grapheme}`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `${info.grapheme} Activities`,
      preview: info.activities,
    },
  ];
});

export function getStage11WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage11WordGroupId> | undefined {
  return STAGE11_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

const STAGE12_GROUP_META: Record<
  Stage12WordGroupId,
  { sound: string; meet: string; activities: string }
> = {
  1: { sound: '/ai/', meet: 'RAIN · DAY · CAKE · THEY · EIGHT · BREAK', activities: 'Listen and Tap + Missing Spelling' },
  2: { sound: '/ee/', meet: 'FEET · EAT · ME · HAPPY · KEY · FIELD', activities: 'Listen and Tap + Missing Spelling' },
  3: { sound: '/igh/', meet: 'NIGHT · PIE · MY · BIKE · FIND', activities: 'Listen and Tap + Missing Spelling' },
  4: { sound: '/oa/', meet: 'BOAT · SNOW · NO · TOE · HOME', activities: 'Listen and Tap + Missing Spelling' },
  5: { sound: 'Long /oo/', meet: 'MOON · BLUE · NEW · RUDE · SOUP', activities: 'Listen and Tap + Missing Spelling' },
  6: { sound: '/ow/', meet: 'COW · OUT', activities: 'Listen and Tap + Missing Spelling' },
  7: { sound: '/or/', meet: 'FORK · SAW · HAUL · ALL · MORE · DOOR · FOUR', activities: 'Listen and Tap + Missing Spelling' },
  8: { sound: '/ur/', meet: 'TURN · GIRL · HER · LEARN · WORD', activities: 'Listen and Tap + Missing Spelling' },
  9: { sound: '/air/', meet: 'HAIR · CARE · BEAR · THERE', activities: 'Listen and Tap + Missing Spelling' },
  10: { sound: '/ear/', meet: 'HEAR · HERE · DEER', activities: 'Listen and Tap + Missing Spelling' },
  11: { sound: '/oi/', meet: 'COIN · BOY', activities: 'Listen and Tap + Missing Spelling' },
};

/** Stage 12 Word Group Levels: Levels 3–24 (11 groups × 2 levels each) */
export const STAGE12_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage12WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as Stage12WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE12_GROUP_META[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet the ${info.sound} Spellings`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `${info.sound} Activities`,
      preview: info.activities,
    },
  ];
});

export function getStage12WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage12WordGroupId> | undefined {
  return STAGE12_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

const STAGE13_GROUP_META: Record<
  Stage13WordGroupId,
  { sound: string; meet: string; activities: string }
> = {
  1: { sound: '/j/', meet: 'JAM · GIANT · AGE · BRIDGE', activities: 'Listen and Tap + Missing Spelling' },
  2: { sound: '/s/', meet: 'SUN · CITY · FACE · MISS', activities: 'Listen and Tap + Missing Spelling' },
  3: { sound: '/f/', meet: 'FAN · PHONE', activities: 'Listen and Tap + Missing Spelling' },
  4: { sound: '/n/', meet: 'NET · KNEE · GNAT', activities: 'Listen and Tap + Missing Spelling' },
  5: { sound: '/r/', meet: 'RED · WRAP', activities: 'Listen and Tap + Missing Spelling' },
  6: { sound: '/m/', meet: 'MAN · LAMB', activities: 'Listen and Tap + Missing Spelling' },
  7: { sound: '/k/', meet: 'CAT · KIT · DUCK · SCHOOL · CHEQUE', activities: 'Listen and Tap + Missing Spelling' },
  8: { sound: '/ch/', meet: 'CHIP · CATCH · PICTURE', activities: 'Listen and Tap + Missing Spelling' },
  9: { sound: '/sh/', meet: 'SHIP · STATION · SPECIAL · MISSION', activities: 'Listen and Tap + Missing Spelling' },
  10: { sound: '/zh/', meet: 'VISION · TREASURE', activities: 'Listen and Tap + Missing Spelling' },
  11: { sound: '/z/', meet: 'ZIP · DOGS · CHEESE · SNEEZE', activities: 'Listen and Tap + Missing Spelling' },
  12: { sound: '/l/', meet: 'LEG · TABLE · ANIMAL', activities: 'Listen and Tap + Missing Spelling' },
};

/** Stage 13 Word Group Levels: Levels 3–26 (12 groups × 2 levels each) */
export const STAGE13_WORD_GROUP_LEVELS: WordGroupLevelDescriptor<Stage13WordGroupId>[] = (
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as Stage13WordGroupId[]
).flatMap((groupId, idx) => {
  const baseLevel = 3 + idx * 2;
  const info = STAGE13_GROUP_META[groupId];
  return [
    {
      level: baseLevel,
      groupId,
      kind: 'blending' as WordGroupActivityKind,
      title: `Meet the ${info.sound} Spellings`,
      preview: info.meet,
    },
    {
      level: baseLevel + 1,
      groupId,
      kind: 'listenAndTap' as WordGroupActivityKind,
      title: `${info.sound} Activities`,
      preview: info.activities,
    },
  ];
});

export function getStage13WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage13WordGroupId> | undefined {
  return STAGE13_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

export function getStage5WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage5WordGroupId> | undefined {
  return STAGE5_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

export function getStage2WordLevelDescriptor(
  level: number
): Stage2WordLevelDescriptor | undefined {
  return STAGE2_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

export function getStage3WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage3WordGroupId> | undefined {
  return STAGE3_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

export function getStage4WordLevelDescriptor(
  level: number
): WordGroupLevelDescriptor<Stage4WordGroupId> | undefined {
  return STAGE4_WORD_GROUP_LEVELS.find((d) => d.level === level);
}

export function getGroupStartLevel<TGroupId extends number>(
  levels: { level: number; groupId: TGroupId; kind: WordGroupActivityKind | 'activities' }[],
  groupId: TGroupId
): number {
  return levels.find((d) => d.groupId === groupId && d.kind === 'blending')?.level ?? 4;
}

export function getGroupActivityLevel<TGroupId extends number>(
  levels: { level: number; groupId: TGroupId; kind: WordGroupActivityKind | 'activities' }[],
  groupId: TGroupId,
  kind: WordGroupActivityKind | 'activities'
): number {
  return (
    levels.find((d) => d.groupId === groupId && (d.kind === kind || d.kind === 'activities'))?.level ??
    getGroupStartLevel(levels, groupId)
  );
}
