export type ReadingLevelId = 1 | 2 | 3 | 4 | 5;

export interface ReadingWordAuditEntry {
  word: string;
  pattern: string;
  stageIntroduced: number;
  decodableStatus: 'Decodable' | 'Tricky Word';
  trickyWordStatus: boolean;
  reason: string;
}

export interface ReadingQuestion {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'wh' | 'sequence';
  prompt: string;
  options: string[];
  correctIndex: number;
}

export interface ReadingMaterial {
  id: string;
  level: ReadingLevelId;
  kind: 'passage' | 'story';
  title: string;
  theme: string;
  emoji: string;
  accentGradient: string;
  lines: string[];
  questions: ReadingQuestion[];
  audit: ReadingWordAuditEntry[];
}

export interface ReadingLevelMeta {
  id: ReadingLevelId;
  title: string;
  subtitle: string;
  phonicsCoverage: string;
  maxStage: number;
  emoji: string;
  badgeClass: string;
}

export const READING_LEVELS: ReadingLevelMeta[] = [
  {
    id: 1,
    title: 'Tiny Reading Adventures',
    subtitle: 'Stages 1–3 · Short Vowels & CVC',
    phonicsCoverage: 'SATPIN, Stage 2 & 3 CVC words, Stage 1–3 tricky words',
    maxStage: 3,
    emoji: '🌱',
    badgeClass: 'bg-emerald-100 text-emerald-900',
  },
  {
    id: 2,
    title: 'Curious Readers',
    subtitle: 'Stages 1–4 · Blends & CVCC/CCVC',
    phonicsCoverage: 'Consonant blends, Stage 4 sounds (j, v, w, x, y, z, qu, ng)',
    maxStage: 4,
    emoji: '🔍',
    badgeClass: 'bg-sky-100 text-sky-900',
  },
  {
    id: 3,
    title: 'Sound Team Readers',
    subtitle: 'Stages 1–5 · SH, CH, TH, WH',
    phonicsCoverage: 'Digraphs SH, CH, TH, WH and consonant blends',
    maxStage: 5,
    emoji: '🎨',
    badgeClass: 'bg-violet-100 text-violet-900',
  },
  {
    id: 4,
    title: 'Vowel Adventure Readers',
    subtitle: 'Stages 1–8 · Vowel Teams & Magic E',
    phonicsCoverage: 'AI, AY, EE, EA, OA, OW, IE, OI, OU, OO, OY, AU, AW & Magic E',
    maxStage: 8,
    emoji: '🌈',
    badgeClass: 'bg-amber-100 text-amber-900',
  },
  {
    id: 5,
    title: 'Confident Readers',
    subtitle: 'Stages 1–10 · Alternative Spellings & Fluency',
    phonicsCoverage: 'All Stages 1–10 patterns, alternative spellings & tricky words',
    maxStage: 10,
    emoji: '🏆',
    badgeClass: 'bg-teal-100 text-teal-900',
  },
];

const TRICKY_STAGE_MAP: Record<string, number> = {
  a: 1,
  the: 2,
  to: 2,
  i: 2,
  no: 2,
  go: 2,
  into: 2,
  he: 3,
  she: 3,
  we: 3,
  me: 3,
  be: 3,
  was: 3,
  you: 3,
  they: 3,
  all: 3,
  are: 3,
  my: 3,
  her: 3,
  by: 3,
  said: 4,
  so: 4,
  have: 4,
  like: 4,
  some: 4,
  come: 4,
  were: 4,
  there: 4,
  little: 4,
  one: 4,
  do: 4,
  when: 4,
  out: 4,
  what: 4,
  oh: 5,
  their: 5,
  people: 5,
  could: 5,
  called: 5,
  mr: 5,
  mrs: 5,
  looked: 5,
  asked: 5,
  water: 5,
  once: 5,
  friend: 5,
  school: 5,
  where: 5,
  any: 5,
  many: 5,
  eye: 5,
  who: 5,
  through: 5,
  because: 6,
  different: 6,
  beautiful: 6,
  favourite: 6,
  every: 6,
  whole: 6,
  again: 6,
  though: 6,
  thought: 6,
  bought: 6,
  enough: 6,
  island: 6,
  pretty: 6,
  great: 6,
  listen: 6,
  castle: 6,
  answer: 6,
  busy: 6,
  climb: 6,
};

const STAGE1_LETTERS = new Set(['s', 'a', 't', 'p', 'i', 'n']);
const STAGE2_LETTERS = new Set(['c', 'k', 'e', 'h', 'r', 'm', 'd']);
const STAGE3_LETTERS = new Set(['g', 'o', 'u', 'l', 'f', 'b']);
const STAGE4_LETTERS = new Set(['j', 'v', 'w', 'x', 'y', 'z', 'q']);

function classifyWord(rawWord: string, maxStage: number): ReadingWordAuditEntry {
  const clean = rawWord.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) {
    return {
      word: rawWord,
      pattern: 'Punctuation',
      stageIntroduced: 1,
      decodableStatus: 'Decodable',
      trickyWordStatus: false,
      reason: 'Non-alphabetic token',
    };
  }

  if (clean in TRICKY_STAGE_MAP) {
    const st = TRICKY_STAGE_MAP[clean];
    return {
      word: rawWord,
      pattern: 'Tricky Word',
      stageIntroduced: st,
      decodableStatus: 'Tricky Word',
      trickyWordStatus: true,
      reason: `Approved Stage ${st} tricky word`,
    };
  }

  // Stage 9 alternative spellings (e.g., final y = /ee/ in happy, ey in key, ei in eight)
  if (clean === 'happy' || clean === 'eight' || clean === 'key' || clean === 'hello') {
    const st = clean === 'hello' ? 10 : 9;
    return {
      word: rawWord,
      pattern: 'Alternative Spelling',
      stageIntroduced: Math.min(maxStage, st),
      decodableStatus: 'Decodable',
      trickyWordStatus: false,
      reason: `Taught in Stage ${Math.min(maxStage, st)} alternative spellings / fluency`,
    };
  }

  // Stage 8 Magic E
  if (/[aeiou][bcdfghjklmnpqrstvwxyz]e(s)?$/.test(clean) && clean.length >= 4) {
    return {
      word: rawWord,
      pattern: 'Magic E',
      stageIntroduced: 8,
      decodableStatus: 'Decodable',
      trickyWordStatus: false,
      reason: 'Silent E changes vowel to long sound (Stage 8)',
    };
  }

  // Stage 6-7 Vowel teams
  if (/(ai|ay|ee|ea|oa|ow|ie|oi|ou|oo|oy|au|aw)/.test(clean)) {
    const st = /(oo|oy|au|aw)/.test(clean) ? 7 : 6;
    return {
      word: rawWord,
      pattern: 'Vowel Team',
      stageIntroduced: st,
      decodableStatus: 'Decodable',
      trickyWordStatus: false,
      reason: `Long/team vowel pattern taught in Stage ${st}`,
    };
  }

  // Stage 5 Digraphs
  if (/(sh|ch|th|wh)/.test(clean)) {
    return {
      word: rawWord,
      pattern: 'Digraph (SH/CH/TH/WH)',
      stageIntroduced: 5,
      decodableStatus: 'Decodable',
      trickyWordStatus: false,
      reason: 'Consonant digraph taught in Stage 5',
    };
  }

  // Stage 4 letters or blends (CVCC/CCVC/ng/nk)
  const chars = clean.split('');
  const hasStage4Char = chars.some((c) => STAGE4_LETTERS.has(c));
  const hasBlendOrNg = /(ng|nk|fl|sl|cr|gr|tr|dr|st|sp|bl|cl|br|fr|sw|sk|nd|nt|mp|ft|lt|lk|ss|ll|ff|zz)/.test(
    clean
  );
  if (hasStage4Char || hasBlendOrNg || clean.length >= 4) {
    return {
      word: rawWord,
      pattern: hasBlendOrNg ? 'Blend / CVCC / CCVC' : 'Stage 4 Sound',
      stageIntroduced: Math.min(maxStage, 4),
      decodableStatus: 'Decodable',
      trickyWordStatus: false,
      reason: 'Consonant blend or Stage 4 letter taught by Stage 4',
    };
  }

  // Stages 1-3 CVC / VC
  let st = 1;
  for (const c of chars) {
    if (STAGE3_LETTERS.has(c)) st = Math.max(st, 3);
    else if (STAGE2_LETTERS.has(c)) st = Math.max(st, 2);
    else if (!STAGE1_LETTERS.has(c)) st = Math.max(st, 4);
  }
  return {
    word: rawWord,
    pattern: 'CVC / Short Vowel',
    stageIntroduced: st,
    decodableStatus: 'Decodable',
    trickyWordStatus: false,
    reason: `Short-vowel decodable using Stage 1–${st} letters`,
  };
}

function buildAudit(lines: string[], maxStage: number): ReadingWordAuditEntry[] {
  const seen = new Set<string>();
  const entries: ReadingWordAuditEntry[] = [];
  for (const line of lines) {
    for (const token of line.split(/\s+/)) {
      const clean = token.toLowerCase().replace(/[^a-z]/g, '');
      if (!clean || seen.has(clean)) continue;
      seen.add(clean);
      entries.push(classifyWord(clean, maxStage));
    }
  }
  return entries;
}

function makeItem(
  item: Omit<ReadingMaterial, 'audit'>
): ReadingMaterial {
  const meta = READING_LEVELS.find((l) => l.id === item.level)!;
  return {
    ...item,
    audit: buildAudit(item.lines, meta.maxStage),
  };
}

export const READING_MATERIALS: ReadingMaterial[] = [
  // =========================================================================
  // LEVEL 1 — Tiny Reading Adventures (Stages 1–3)
  // =========================================================================
  makeItem({
    id: 'l1-p1',
    level: 1,
    kind: 'passage',
    title: 'The Tin Pan',
    theme: 'Kitchen Rhythm',
    emoji: '🥁',
    accentGradient: 'from-emerald-100 to-teal-50',
    lines: [
      'Sam has a pan.',
      'The pan is in a tin.',
      'Sam can tap the pan.',
      'The tin is on a mat.',
      'Sam has a tin pan.',
    ],
    questions: [
      { id: 'l1-p1-q1', type: 'wh', prompt: 'Who has a pan?', options: ['Sam', 'Ben', 'Tim'], correctIndex: 0 },
      { id: 'l1-p1-q2', type: 'wh', prompt: 'Where is the tin?', options: ['On a mat', 'In a tub', 'On a bed'], correctIndex: 0 },
      { id: 'l1-p1-q3', type: 'true-false', prompt: 'True or False: Sam can tap the pan.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l1-p2',
    level: 1,
    kind: 'passage',
    title: 'The Mud Mess',
    theme: 'Garden Discovery',
    emoji: '🐞',
    accentGradient: 'from-amber-100 to-lime-50',
    lines: [
      'A bug is in mud.',
      'The bug can dig.',
      'The bug digs a big pit.',
      'The bug is in the pit.',
      'The bug has fun.',
    ],
    questions: [
      { id: 'l1-p2-q1', type: 'wh', prompt: 'What is in the mud?', options: ['A bug', 'A cup', 'A pen'], correctIndex: 0 },
      { id: 'l1-p2-q2', type: 'multiple-choice', prompt: 'What does the bug dig?', options: ['A big pit', 'A red bag', 'A tin pan'], correctIndex: 0 },
      { id: 'l1-p2-q3', type: 'true-false', prompt: 'True or False: The bug is sad in the pit.', options: ['False', 'True'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l1-p3',
    level: 1,
    kind: 'passage',
    title: 'The Red Bag',
    theme: 'Packing Up',
    emoji: '🎒',
    accentGradient: 'from-rose-100 to-amber-50',
    lines: [
      'Ben has a red bag.',
      'The bag is big.',
      'Ben can fit a tin in it.',
      'The tin is in the bag.',
      'Ben has a big bag.',
    ],
    questions: [
      { id: 'l1-p3-q1', type: 'wh', prompt: 'What colour is the bag?', options: ['Red', 'Tan', 'Hot'], correctIndex: 0 },
      { id: 'l1-p3-q2', type: 'wh', prompt: 'What does Ben fit in the bag?', options: ['A tin', 'A pot', 'A log'], correctIndex: 0 },
      { id: 'l1-p3-q3', type: 'true-false', prompt: 'True or False: The bag is big.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l1-p4',
    level: 1,
    kind: 'passage',
    title: 'The Nap',
    theme: 'Funny Accident',
    emoji: '😴',
    accentGradient: 'from-sky-100 to-indigo-50',
    lines: [
      'A man can nap.',
      'The man is on a mat.',
      'A bug is on the man.',
      'The man can sit.',
      'The bug can run.',
    ],
    questions: [
      { id: 'l1-p4-q1', type: 'wh', prompt: 'Where is the man?', options: ['On a mat', 'In a pit', 'In a tub'], correctIndex: 0 },
      { id: 'l1-p4-q2', type: 'wh', prompt: 'What lands on the man?', options: ['A bug', 'A pin', 'A bun'], correctIndex: 0 },
      { id: 'l1-p4-q3', type: 'sequence', prompt: 'What happens at the end?', options: ['The bug runs', 'The man naps', 'The mat tips'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l1-p5',
    level: 1,
    kind: 'passage',
    title: 'The Big Pot',
    theme: 'Cooking Adventure',
    emoji: '🍲',
    accentGradient: 'from-orange-100 to-amber-50',
    lines: [
      'A big pot is hot.',
      'The pot is on a mat.',
      'A lid is on the pot.',
      'Gus taps the lid.',
      'The pot is hot.',
    ],
    questions: [
      { id: 'l1-p5-q1', type: 'wh', prompt: 'What is on the pot?', options: ['A lid', 'A pin', 'A mug'], correctIndex: 0 },
      { id: 'l1-p5-q2', type: 'wh', prompt: 'Who taps the lid?', options: ['Gus', 'Sam', 'Ben'], correctIndex: 0 },
      { id: 'l1-p5-q3', type: 'true-false', prompt: 'True or False: The big pot is hot.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l1-s1',
    level: 1,
    kind: 'story',
    title: 'The Tin and the Pin',
    theme: 'Lost & Found',
    emoji: '📌',
    accentGradient: 'from-emerald-100 to-sky-50',
    lines: [
      'Sam has a pin.',
      'The pin is in a tin.',
      'The tin is on a mat.',
      'Sam can tap the tin.',
      'The tin can tip.',
      'The pin is in the mud.',
      'Sam can dig.',
      'Sam has the pin.',
      'The pin is in the tin.',
      'Sam has fun.',
    ],
    questions: [
      { id: 'l1-s1-q1', type: 'wh', prompt: 'Where is the pin at the start?', options: ['In a tin', 'In a bag', 'On a pot'], correctIndex: 0 },
      { id: 'l1-s1-q2', type: 'multiple-choice', prompt: 'Why does the tin tip?', options: ['Sam taps the tin', 'A bug digs it', 'Gus lifts it'], correctIndex: 0 },
      { id: 'l1-s1-q3', type: 'wh', prompt: 'Where does the pin fall?', options: ['In the mud', 'In a cup', 'On a lid'], correctIndex: 0 },
      { id: 'l1-s1-q4', type: 'sequence', prompt: 'How does Sam get the pin back?', options: ['He digs in the mud', 'He naps on the mat', 'He taps a pot'], correctIndex: 0 },
      { id: 'l1-s1-q5', type: 'true-false', prompt: 'True or False: At the end, the pin is back in the tin.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),

  // =========================================================================
  // LEVEL 2 — Curious Readers (Stages 1–4)
  // =========================================================================
  makeItem({
    id: 'l2-p1',
    level: 2,
    kind: 'passage',
    title: 'The Lost Flag',
    theme: 'Weather & Rescue',
    emoji: '🚩',
    accentGradient: 'from-sky-100 to-cyan-50',
    lines: [
      'A flag is on a hill.',
      'The wind can flap the flag.',
      'The flag slips.',
      'Ben can get the flag.',
      'Ben has the flag.',
    ],
    questions: [
      { id: 'l2-p1-q1', type: 'wh', prompt: 'Where is the flag at first?', options: ['On a hill', 'On a desk', 'In a shed'], correctIndex: 0 },
      { id: 'l2-p1-q2', type: 'multiple-choice', prompt: 'What makes the flag flap?', options: ['The wind', 'A crab', 'A drum'], correctIndex: 0 },
      { id: 'l2-p1-q3', type: 'wh', prompt: 'Who gets the flag?', options: ['Ben', 'Sam', 'Gus'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l2-p2',
    level: 2,
    kind: 'passage',
    title: 'The Sand Trap',
    theme: 'Beach Nature',
    emoji: '🦀',
    accentGradient: 'from-amber-100 to-orange-50',
    lines: [
      'A crab is in the sand.',
      'The crab can grab a twig.',
      'The twig is in a trap.',
      'The crab gets the twig.',
      'The crab can swim.',
    ],
    questions: [
      { id: 'l2-p2-q1', type: 'wh', prompt: 'Where is the crab?', options: ['In the sand', 'On a hill', 'In a box'], correctIndex: 0 },
      { id: 'l2-p2-q2', type: 'wh', prompt: 'What does the crab grab?', options: ['A twig', 'A flag', 'A gift'], correctIndex: 0 },
      { id: 'l2-p2-q3', type: 'true-false', prompt: 'True or False: The crab can swim.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l2-p3',
    level: 2,
    kind: 'passage',
    title: 'The Drum',
    theme: 'Music Fun',
    emoji: '🥁',
    accentGradient: 'from-violet-100 to-pink-50',
    lines: [
      'A drum is in a tent.',
      'A man can bang the drum.',
      'The drum goes bang.',
      'The man can stop.',
      'The drum is still.',
    ],
    questions: [
      { id: 'l2-p3-q1', type: 'wh', prompt: 'Where is the drum?', options: ['In a tent', 'In the sand', 'On a hill'], correctIndex: 0 },
      { id: 'l2-p3-q2', type: 'multiple-choice', prompt: 'What sound does the drum make?', options: ['Bang', 'Snap', 'Plop'], correctIndex: 0 },
      { id: 'l2-p3-q3', type: 'sequence', prompt: 'What happens after the man stops?', options: ['The drum is still', 'The tent flaps', 'The man runs'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l2-p4',
    level: 2,
    kind: 'passage',
    title: 'The Gift Box',
    theme: 'Surprise Gift',
    emoji: '🎁',
    accentGradient: 'from-pink-100 to-rose-50',
    lines: [
      'A box is on a desk.',
      'The box has a gift.',
      'Ben can lift the box.',
      'The gift is in the box.',
      'Ben is glad.',
    ],
    questions: [
      { id: 'l2-p4-q1', type: 'wh', prompt: 'Where is the box?', options: ['On a desk', 'In a tent', 'In the grass'], correctIndex: 0 },
      { id: 'l2-p4-q2', type: 'wh', prompt: 'What is inside the box?', options: ['A gift', 'A crab', 'A frog'], correctIndex: 0 },
      { id: 'l2-p4-q3', type: 'multiple-choice', prompt: 'How does Ben feel?', options: ['Glad', 'Sad', 'Cross'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l2-p5',
    level: 2,
    kind: 'passage',
    title: 'The Windmill',
    theme: 'Inventions & Machines',
    emoji: '🌬️',
    accentGradient: 'from-cyan-100 to-emerald-50',
    lines: [
      'A windmill can spin.',
      'The wind is strong.',
      'The windmill spins fast.',
      'The wind stops.',
      'The windmill is still.',
    ],
    questions: [
      { id: 'l2-p5-q1', type: 'wh', prompt: 'What makes the windmill spin fast?', options: ['Strong wind', 'A frog', 'A gift'], correctIndex: 0 },
      { id: 'l2-p5-q2', type: 'true-false', prompt: 'True or False: The windmill keeps spinning when the wind stops.', options: ['False', 'True'], correctIndex: 0 },
      { id: 'l2-p5-q3', type: 'sequence', prompt: 'What happens last?', options: ['The windmill is still', 'The wind is strong', 'The windmill spins fast'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l2-s1',
    level: 2,
    kind: 'story',
    title: 'The Lost Lamp',
    theme: 'Mystery Hunt',
    emoji: '🔦',
    accentGradient: 'from-sky-100 to-indigo-50',
    lines: [
      'Ben has a red lamp.',
      'The lamp is on a desk.',
      'Ben runs to the desk.',
      'The lamp is not on it.',
      'Ben spots a black flag.',
      'The flag is on a hill.',
      'Ben runs up the hill.',
      'The lamp is in the grass.',
      'Ben gets his lamp.',
      'Ben is glad.',
    ],
    questions: [
      { id: 'l2-s1-q1', type: 'wh', prompt: 'What is Ben looking for?', options: ['His red lamp', 'A black drum', 'A sand crab'], correctIndex: 0 },
      { id: 'l2-s1-q2', type: 'wh', prompt: 'Where did Ben expect the lamp to be?', options: ['On a desk', 'In a tent', 'In a pond'], correctIndex: 0 },
      { id: 'l2-s1-q3', type: 'multiple-choice', prompt: 'What clue does Ben spot on the hill?', options: ['A black flag', 'A windmill', 'A gift box'], correctIndex: 0 },
      { id: 'l2-s1-q4', type: 'wh', prompt: 'Where does Ben find the lamp?', options: ['In the grass', 'On the desk', 'In the sand'], correctIndex: 0 },
      { id: 'l2-s1-q5', type: 'true-false', prompt: 'True or False: Ben is glad when he gets his lamp.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),

  // =========================================================================
  // LEVEL 3 — Sound Team Readers (Stages 1–5)
  // =========================================================================
  makeItem({
    id: 'l3-p1',
    level: 3,
    kind: 'passage',
    title: 'The Shell Shop',
    theme: 'Seaside Shop',
    emoji: '🐚',
    accentGradient: 'from-violet-100 to-fuchsia-50',
    lines: [
      'A shell is in a shop.',
      'Chad has a shell.',
      'The shell is pink.',
      'Chad can shut the shop.',
      'Chad has the shell.',
    ],
    questions: [
      { id: 'l3-p1-q1', type: 'wh', prompt: 'What is in the shop?', options: ['A shell', 'A chess set', 'A brush'], correctIndex: 0 },
      { id: 'l3-p1-q2', type: 'multiple-choice', prompt: 'What colour is the shell?', options: ['Pink', 'Black', 'Red'], correctIndex: 0 },
      { id: 'l3-p1-q3', type: 'wh', prompt: 'Who shuts the shop?', options: ['Chad', 'Ben', 'Sam'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l3-p2',
    level: 3,
    kind: 'passage',
    title: 'The Chess Club',
    theme: 'Games & Strategy',
    emoji: '♟️',
    accentGradient: 'from-indigo-100 to-sky-50',
    lines: [
      'Chad has a chess set.',
      'He sets up the chess men.',
      'The chess set is on a shelf.',
      'Chad has a plan.',
      'The chess club is fun.',
    ],
    questions: [
      { id: 'l3-p2-q1', type: 'wh', prompt: 'Where is the chess set?', options: ['On a shelf', 'In a chest', 'In a shed'], correctIndex: 0 },
      { id: 'l3-p2-q2', type: 'multiple-choice', prompt: 'What does Chad set up?', options: ['The chess men', 'A lunch box', 'A thick brush'], correctIndex: 0 },
      { id: 'l3-p2-q3', type: 'true-false', prompt: 'True or False: The chess club is fun.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l3-p3',
    level: 3,
    kind: 'passage',
    title: 'The Lunch Box',
    theme: 'Food Adventure',
    emoji: '🥪',
    accentGradient: 'from-amber-100 to-emerald-50',
    lines: [
      'A lunch box is on a bench.',
      'The lunch has chips.',
      'Chad has a sandwich.',
      'The lunch is fresh.',
      'Chad has lunch.',
    ],
    questions: [
      { id: 'l3-p3-q1', type: 'wh', prompt: 'Where is the lunch box?', options: ['On a bench', 'On a shelf', 'In a shop'], correctIndex: 0 },
      { id: 'l3-p3-q2', type: 'multiple-choice', prompt: 'What is in the lunch?', options: ['Chips and a sandwich', 'Jam and a bun', 'A shell and a cup'], correctIndex: 0 },
      { id: 'l3-p3-q3', type: 'true-false', prompt: 'True or False: The lunch is fresh.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l3-p4',
    level: 3,
    kind: 'passage',
    title: 'The White Bell',
    theme: 'Sound & Music',
    emoji: '🔔',
    accentGradient: 'from-slate-100 to-sky-50',
    lines: [
      'A bell is in a shop.',
      'The bell is thick.',
      'Chad can ring the bell.',
      'The bell has a crisp ring.',
      'Chad has fun.',
    ],
    questions: [
      { id: 'l3-p4-q1', type: 'wh', prompt: 'Where is the bell?', options: ['In a shop', 'In a shed', 'On a bench'], correctIndex: 0 },
      { id: 'l3-p4-q2', type: 'multiple-choice', prompt: 'Who rings the bell?', options: ['Chad', 'Gus', 'Ben'], correctIndex: 0 },
      { id: 'l3-p4-q3', type: 'true-false', prompt: 'True or False: The bell has a crisp ring.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l3-p5',
    level: 3,
    kind: 'passage',
    title: 'The Thick Brush',
    theme: 'Art Mess',
    emoji: '🖌️',
    accentGradient: 'from-rose-100 to-violet-50',
    lines: [
      'A thick brush is in a shed.',
      'The brush has red ink.',
      'Chad can dab the brush.',
      'The brush is wet.',
      'The shed has a mess.',
    ],
    questions: [
      { id: 'l3-p5-q1', type: 'wh', prompt: 'Where is the thick brush?', options: ['In a shed', 'In a shop', 'On a shelf'], correctIndex: 0 },
      { id: 'l3-p5-q2', type: 'multiple-choice', prompt: 'What is on the brush?', options: ['Red ink', 'Sand', 'Mud'], correctIndex: 0 },
      { id: 'l3-p5-q3', type: 'sequence', prompt: 'What happens at the end?', options: ['The shed has a mess', 'Chad shuts the shop', 'Chad has lunch'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l3-s1',
    level: 3,
    kind: 'story',
    title: 'The Hidden Chest',
    theme: 'Treasure Hunt',
    emoji: '🧰',
    accentGradient: 'from-violet-100 to-amber-50',
    lines: [
      'Chad has a chest.',
      'The chest is in a shed.',
      'The chest has a shell.',
      'The shell is thick.',
      'Chad shuts the chest.',
      'He has a plan.',
      'He gets a brush.',
      'He scrubs the chest.',
      'The chest is fresh.',
      'Chad has a grand chest.',
    ],
    questions: [
      { id: 'l3-s1-q1', type: 'wh', prompt: 'Where is the chest?', options: ['In a shed', 'On a bench', 'In a shop'], correctIndex: 0 },
      { id: 'l3-s1-q2', type: 'wh', prompt: 'What is inside the chest?', options: ['A thick shell', 'A chess set', 'A sandwich'], correctIndex: 0 },
      { id: 'l3-s1-q3', type: 'multiple-choice', prompt: 'What tool does Chad get?', options: ['A brush', 'A drum', 'A flag'], correctIndex: 0 },
      { id: 'l3-s1-q4', type: 'sequence', prompt: 'What does Chad do with the brush?', options: ['He scrubs the chest', 'He shuts the shop', 'He digs a pit'], correctIndex: 0 },
      { id: 'l3-s1-q5', type: 'true-false', prompt: 'True or False: At the end, the chest looks fresh and grand.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),

  // =========================================================================
  // LEVEL 4 — Vowel Adventure Readers (Stages 1–8)
  // =========================================================================
  makeItem({
    id: 'l4-p1',
    level: 4,
    kind: 'passage',
    title: 'The Skate',
    theme: 'Sports & Speed',
    emoji: '🛼',
    accentGradient: 'from-amber-100 to-sky-50',
    lines: [
      'Jake has a skate.',
      'Jake can skate.',
      'He skates past a lake.',
      'The lake is wide.',
      'Jake likes to skate.',
    ],
    questions: [
      { id: 'l4-p1-q1', type: 'wh', prompt: 'What does Jake have?', options: ['A skate', 'A kite', 'A coin'], correctIndex: 0 },
      { id: 'l4-p1-q2', type: 'wh', prompt: 'Where does Jake skate past?', options: ['A wide lake', 'A green road', 'A cake shop'], correctIndex: 0 },
      { id: 'l4-p1-q3', type: 'true-false', prompt: 'True or False: Jake likes to skate.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l4-p2',
    level: 4,
    kind: 'passage',
    title: 'The Green Bike',
    theme: 'Travel & Food',
    emoji: '🚲',
    accentGradient: 'from-emerald-100 to-amber-50',
    lines: [
      'Jake has a green bike.',
      'The bike can race on a road.',
      'Jake rides to a cake shop.',
      'A cake is on a plate.',
      'The cake is great.',
    ],
    questions: [
      { id: 'l4-p2-q1', type: 'wh', prompt: 'What colour is the bike?', options: ['Green', 'Red', 'White'], correctIndex: 0 },
      { id: 'l4-p2-q2', type: 'wh', prompt: 'Where does Jake ride?', options: ['To a cake shop', 'To a lake', 'To a hill'], correctIndex: 0 },
      { id: 'l4-p2-q3', type: 'multiple-choice', prompt: 'Where is the cake?', options: ['On a plate', 'In a box', 'On a seat'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l4-p3',
    level: 4,
    kind: 'passage',
    title: 'The Coin',
    theme: 'Friendship & Games',
    emoji: '🪙',
    accentGradient: 'from-yellow-100 to-amber-50',
    lines: [
      'A boy has a coin.',
      'The coin is in a box.',
      'The boy can join a game.',
      'The game is fun.',
      'The boy has a coin.',
    ],
    questions: [
      { id: 'l4-p3-q1', type: 'wh', prompt: 'What does the boy have?', options: ['A coin', 'A goat', 'A cube'], correctIndex: 0 },
      { id: 'l4-p3-q2', type: 'wh', prompt: 'Where is the coin kept?', options: ['In a box', 'On a road', 'In snow'], correctIndex: 0 },
      { id: 'l4-p3-q3', type: 'multiple-choice', prompt: 'What does the boy join?', options: ['A fun game', 'A boat trip', 'A race'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l4-p4',
    level: 4,
    kind: 'passage',
    title: 'The Snow',
    theme: 'Winter Nature',
    emoji: '❄️',
    accentGradient: 'from-sky-100 to-slate-50',
    lines: [
      'Snow is on the road.',
      'A goat is by the road.',
      'The goat can see snow.',
      'The goat can eat hay.',
      'The snow is soft.',
    ],
    questions: [
      { id: 'l4-p4-q1', type: 'wh', prompt: 'What is on the road?', options: ['Snow', 'Mud', 'Sand'], correctIndex: 0 },
      { id: 'l4-p4-q2', type: 'wh', prompt: 'Who is by the road?', options: ['A goat', 'A mule', 'A crab'], correctIndex: 0 },
      { id: 'l4-p4-q3', type: 'true-false', prompt: 'True or False: The snow is soft.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l4-p5',
    level: 4,
    kind: 'passage',
    title: 'The Cute Cube',
    theme: 'Funny Discovery',
    emoji: '🧊',
    accentGradient: 'from-indigo-100 to-cyan-50',
    lines: [
      'A cute cube is on a seat.',
      'The cube is made of wood.',
      'A mule can see the cube.',
      'The mule can poke the cube.',
      'The cube is neat.',
    ],
    questions: [
      { id: 'l4-p5-q1', type: 'wh', prompt: 'Where is the cute cube?', options: ['On a seat', 'In a lake', 'On a plate'], correctIndex: 0 },
      { id: 'l4-p5-q2', type: 'multiple-choice', prompt: 'What is the cube made of?', options: ['Wood', 'Snow', 'Cake'], correctIndex: 0 },
      { id: 'l4-p5-q3', type: 'wh', prompt: 'Who pokes the cube?', options: ['A mule', 'A goat', 'Jake'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l4-s1',
    level: 4,
    kind: 'story',
    title: 'The Cake Van',
    theme: 'Food Invention',
    emoji: '🚐',
    accentGradient: 'from-amber-100 to-rose-50',
    lines: [
      'Jake has a green van.',
      'The van has sweet cakes.',
      'Jake gets a plate.',
      'A cake is on the plate.',
      'Jake sees a coin.',
      'The coin is in a box.',
      'Jake can bake a cake.',
      'The cake is sweet.',
      'Jake eats the cake.',
      'Jake likes the cake van.',
    ],
    questions: [
      { id: 'l4-s1-q1', type: 'wh', prompt: 'What colour is Jake’s van?', options: ['Green', 'Pink', 'Red'], correctIndex: 0 },
      { id: 'l4-s1-q2', type: 'wh', prompt: 'Where does Jake put a cake?', options: ['On a plate', 'On a seat', 'In the snow'], correctIndex: 0 },
      { id: 'l4-s1-q3', type: 'wh', prompt: 'Where does Jake see a coin?', options: ['In a box', 'On a road', 'By a lake'], correctIndex: 0 },
      { id: 'l4-s1-q4', type: 'multiple-choice', prompt: 'How does the cake taste?', options: ['Sweet', 'Hot', 'Soft'], correctIndex: 0 },
      { id: 'l4-s1-q5', type: 'true-false', prompt: 'True or False: Jake likes the cake van.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),

  // =========================================================================
  // LEVEL 5 — Confident Readers (Stages 1–10)
  // =========================================================================
  makeItem({
    id: 'l5-p1',
    level: 5,
    kind: 'passage',
    title: 'The Robot',
    theme: 'Robots & Friendship',
    emoji: '🤖',
    accentGradient: 'from-teal-100 to-sky-50',
    lines: [
      'The robot was in a box.',
      'It said, "Hello!"',
      'The robot had a red hat.',
      'We gave it a cake.',
      'The robot was happy.',
    ],
    questions: [
      { id: 'l5-p1-q1', type: 'wh', prompt: 'Where was the robot at first?', options: ['In a box', 'On a moon', 'In a ship'], correctIndex: 0 },
      { id: 'l5-p1-q2', type: 'multiple-choice', prompt: 'What did the robot say?', options: ['Hello!', 'Oh!', 'Look!'], correctIndex: 0 },
      { id: 'l5-p1-q3', type: 'wh', prompt: 'What did they give the robot?', options: ['A cake', 'A coin', 'A key'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l5-p2',
    level: 5,
    kind: 'passage',
    title: 'The Magic Trick',
    theme: 'Magic Tricks',
    emoji: '🪄',
    accentGradient: 'from-violet-100 to-amber-50',
    lines: [
      'One day, a boy had a magic trick.',
      'He put a coin in a box.',
      'The coin was not there.',
      'He said, "Look!"',
      'The coin was there.',
    ],
    questions: [
      { id: 'l5-p2-q1', type: 'wh', prompt: 'What did the boy put in the box?', options: ['A coin', 'A cake', 'A hat'], correctIndex: 0 },
      { id: 'l5-p2-q2', type: 'sequence', prompt: 'What happened right after he put the coin in?', options: ['The coin was not there', 'The box fell', 'He ate cake'], correctIndex: 0 },
      { id: 'l5-p2-q3', type: 'true-false', prompt: 'True or False: The coin came back at the end.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l5-p3',
    level: 5,
    kind: 'passage',
    title: 'The Space Trip',
    theme: 'Space Adventure',
    emoji: '🚀',
    accentGradient: 'from-indigo-100 to-violet-50',
    lines: [
      'We went on a space trip.',
      'The ship was sleek.',
      'We saw the moon.',
      'We saw eight comets.',
      'We had fun.',
    ],
    questions: [
      { id: 'l5-p3-q1', type: 'wh', prompt: 'Where did they go?', options: ['On a space trip', 'To a cake shop', 'To a beach'], correctIndex: 0 },
      { id: 'l5-p3-q2', type: 'multiple-choice', prompt: 'How many comets did they see?', options: ['Eight', 'Two', 'Five'], correctIndex: 0 },
      { id: 'l5-p3-q3', type: 'true-false', prompt: 'True or False: They saw the moon.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l5-p4',
    level: 5,
    kind: 'passage',
    title: 'The Art Show',
    theme: 'Art & Creativity',
    emoji: '🖼️',
    accentGradient: 'from-pink-100 to-amber-50',
    lines: [
      'She had a fine scene.',
      'The scene was of a green tree.',
      'He said, "I like it!"',
      'We put it at school.',
      'The show was great.',
    ],
    questions: [
      { id: 'l5-p4-q1', type: 'wh', prompt: 'What was in the scene?', options: ['A green tree', 'A space ship', 'A red robot'], correctIndex: 0 },
      { id: 'l5-p4-q2', type: 'wh', prompt: 'Where did they put the scene?', options: ['At school', 'In a box', 'On a boat'], correctIndex: 0 },
      { id: 'l5-p4-q3', type: 'true-false', prompt: 'True or False: The show was great.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l5-p5',
    level: 5,
    kind: 'passage',
    title: 'The Funny Lunch',
    theme: 'School Experiment / Mishap',
    emoji: '🍰',
    accentGradient: 'from-amber-100 to-teal-50',
    lines: [
      'One day, we had lunch.',
      'The cake was in a box.',
      'The box was on a seat.',
      'The seat was wet.',
      'We said, "Oh!"',
    ],
    questions: [
      { id: 'l5-p5-q1', type: 'wh', prompt: 'What was in the box?', options: ['The cake', 'A coin', 'A key'], correctIndex: 0 },
      { id: 'l5-p5-q2', type: 'multiple-choice', prompt: 'What was wrong with the seat?', options: ['It was wet', 'It was gone', 'It was hot'], correctIndex: 0 },
      { id: 'l5-p5-q3', type: 'multiple-choice', prompt: 'What did they say?', options: ['Oh!', 'Hello!', 'Look!'], correctIndex: 0 },
    ],
  }),
  makeItem({
    id: 'l5-s1',
    level: 5,
    kind: 'story',
    title: "The Robot's Day",
    theme: 'Robot Adventure',
    emoji: '🤖',
    accentGradient: 'from-teal-100 to-indigo-50',
    lines: [
      'One day, a little robot was in a box.',
      'The robot said, "Hello!"',
      'We gave it a green hat.',
      'The robot had a coin.',
      'It put the coin in a box.',
      'The coin was not there.',
      'The robot said, "Oh!"',
      'We found the coin.',
      'The robot was happy.',
      'We had fun.',
    ],
    questions: [
      { id: 'l5-s1-q1', type: 'wh', prompt: 'Where was the little robot at the start?', options: ['In a box', 'On a seat', 'At school'], correctIndex: 0 },
      { id: 'l5-s1-q2', type: 'multiple-choice', prompt: 'What did they give the robot?', options: ['A green hat', 'A space ship', 'A tree'], correctIndex: 0 },
      { id: 'l5-s1-q3', type: 'wh', prompt: 'What did the robot put in a box?', options: ['A coin', 'A cake', 'A key'], correctIndex: 0 },
      { id: 'l5-s1-q4', type: 'sequence', prompt: 'What happened after the coin was not there?', options: ['They found the coin', 'The robot went to sleep', 'They ate lunch'], correctIndex: 0 },
      { id: 'l5-s1-q5', type: 'true-false', prompt: 'True or False: The robot was happy at the end.', options: ['True', 'False'], correctIndex: 0 },
    ],
  }),
];
