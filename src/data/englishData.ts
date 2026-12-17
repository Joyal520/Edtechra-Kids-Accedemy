export type EnglishCategoryId =
  | 'alphabets'
  | 'phonics'
  | 'vocabulary'
  | 'grammar'
  | 'stories';

export interface EnglishCategoryItem {
  id: EnglishCategoryId;
  title: string;
  description: string;
  imageRef: string;
  badgeText: string;
  cardBg: string;
  borderColor: string;
  pillBg: string;
  highlights: string[];
}

export const ENGLISH_CATEGORIES: EnglishCategoryItem[] = [
  {
    id: 'alphabets',
    title: 'Alphabets',
    description: 'Discover letters and learn to recognise them.',
    imageRef: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/english-categories/alphabets.png',
    badgeText: 'A–Z & Tracing',
    cardBg: 'bg-[#FFF4DB]',
    borderColor: 'border-[#FFD978]/90',
    pillBg: 'bg-[#FFD978]/50 text-[#5D4622]',
    highlights: ['Uppercase & lowercase', 'Letter tracing', 'Picture recognition'],
  },
  {
    id: 'phonics',
    title: 'Phonics',
    description: 'Learn sounds and build your first words.',
    imageRef: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/english-categories/phonics.png',
    badgeText: 'Sounds & Blending',
    cardBg: 'bg-[#EEF8F4]',
    borderColor: 'border-[#B9DED1]',
    pillBg: 'bg-[#B9DED1]/60 text-[#265147]',
    highlights: ['Letter sounds', 'CVC word building', 'Phonics games'],
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary',
    description: 'Discover new words through pictures and games.',
    imageRef: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/english-categories/vocabulary.png',
    badgeText: 'Picture Words',
    cardBg: 'bg-[#EEF7FC]',
    borderColor: 'border-[#B9DDF0]',
    pillBg: 'bg-[#B9DDF0]/60 text-[#2C4E63]',
    highlights: ['12 Level 1 topics', 'Everyday words', 'Listen & match'],
  },
  {
    id: 'grammar',
    title: 'Grammar',
    description: 'Learn how to build simple English sentences.',
    imageRef: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/english-categories/grammar.png',
    badgeText: 'Sentence Building',
    cardBg: 'bg-[#F5F0FB]',
    borderColor: 'border-[#D9CBEF]',
    pillBg: 'bg-[#D9CBEF]/65 text-[#463663]',
    highlights: ['Parts of speech', 'Simple sentences', 'Basic tenses'],
  },
  {
    id: 'stories',
    title: 'Stories',
    description: 'Explore beautiful stories and improve your reading skills.',
    imageRef: 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/english-categories/stories.png',
    badgeText: 'Read & Comprehend',
    cardBg: 'bg-[#FEF3EC]',
    borderColor: 'border-[#F28B55]/60',
    pillBg: 'bg-[#F28B55]/20 text-[#7A3B1E]',
    highlights: ['Illustrated stories', 'Read-along parts', 'Story questions'],
  },
];

export interface GrammarTopic {
  id: string;
  title: string;
  summary: string;
  accentBg: string;
  borderColor: string;
}

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'nouns',
    title: 'Nouns',
    summary: 'Naming words for people, places, animals, and things.',
    accentBg: 'bg-[#FFF4DB]',
    borderColor: 'border-[#FFD978]',
  },
  {
    id: 'pronouns',
    title: 'Pronouns',
    summary: 'Helpful words like I, you, he, she, it, we, and they.',
    accentBg: 'bg-[#EEF7FC]',
    borderColor: 'border-[#B9DDF0]',
  },
  {
    id: 'verbs',
    title: 'Verbs',
    summary: 'Action words that tell us what someone or something does.',
    accentBg: 'bg-[#EEF8F4]',
    borderColor: 'border-[#B9DED1]',
  },
  {
    id: 'adjectives',
    title: 'Adjectives',
    summary: 'Describing words that add colour, size, and feeling.',
    accentBg: 'bg-[#F5F0FB]',
    borderColor: 'border-[#D9CBEF]',
  },
  {
    id: 'articles',
    title: 'Articles',
    summary: 'Using a, an, and the before naming words.',
    accentBg: 'bg-[#FEF3EC]',
    borderColor: 'border-[#F28B55]/60',
  },
  {
    id: 'prepositions',
    title: 'Prepositions',
    summary: 'Position words like in, on, under, and beside.',
    accentBg: 'bg-[#FFF4DB]',
    borderColor: 'border-[#FFD978]',
  },
  {
    id: 'singular-plural',
    title: 'Singular and Plural',
    summary: 'One thing or many things — learning how words change.',
    accentBg: 'bg-[#EEF7FC]',
    borderColor: 'border-[#B9DDF0]',
  },
  {
    id: 'simple-sentences',
    title: 'Simple Sentences',
    summary: 'Putting words together to share a complete thought.',
    accentBg: 'bg-[#EEF8F4]',
    borderColor: 'border-[#B9DED1]',
  },
  {
    id: 'basic-tenses',
    title: 'Basic Tenses',
    summary: 'Talking about today, yesterday, and tomorrow.',
    accentBg: 'bg-[#F5F0FB]',
    borderColor: 'border-[#D9CBEF]',
  },
];
