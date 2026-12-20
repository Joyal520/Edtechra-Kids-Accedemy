import { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';

export type LibraryRouteTarget =
  | '/english'
  | '/english/alphabets'
  | '/english/phonics'
  | '/english/vocabulary'
  | '/english/grammar'
  | '/english/stories'
  | '/mathematics';

interface LearningLibraryViewProps {
  onNavigate: (target: LibraryRouteTarget) => void;
}

type LibraryFilter = 'all' | 'english' | 'mathematics' | 'coming-soon';

interface LibraryItem {
  id: string;
  title: string;
  category: 'english' | 'mathematics' | 'coming-soon';
  badge: string;
  description: string;
  image: string;
  bg: string;
  border: string;
  route?: LibraryRouteTarget;
}

const R2_BASE = 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images';

const LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: 'english-world',
    title: 'English Learning World',
    category: 'english',
    badge: 'Hub',
    description: 'Explore all five English categories in one storybook dashboard.',
    image: `${R2_BASE}/subjects/english.png`,
    bg: 'bg-[#FFF4DB]',
    border: 'border-[#FFD978]',
    route: '/english',
  },
  {
    id: 'alphabets',
    title: 'Alphabets Adventure',
    category: 'english',
    badge: 'Ages 5–7',
    description: 'Uppercase & lowercase A–Z, tracing, sounds & picture matching.',
    image: `${R2_BASE}/vocabulary/level-1/objects-living-things/school-objects/book.png`,
    bg: 'bg-[#FEF3EC]',
    border: 'border-[#F28B55]/60',
    route: '/english/alphabets',
  },
  {
    id: 'phonics',
    title: 'Phonics Adventures',
    category: 'english',
    badge: 'Interactive',
    description: 'Learn letter sounds, blending, CVC words, poems & reading games.',
    image: `${R2_BASE}/vocabulary/level-1/objects-living-things/birds/parrot.png`,
    bg: 'bg-[#EEF8F4]',
    border: 'border-[#B9DED1]',
    route: '/english/phonics',
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary World (Levels 1 & 2)',
    category: 'english',
    badge: '50 Units',
    description: 'My First Word World (Ages 5–6) & Exploring My World (Ages 7–8).',
    image: `${R2_BASE}/vocabulary/level-1/objects-living-things/fruits/apple.png`,
    bg: 'bg-[#FFF4DB]',
    border: 'border-[#FFD978]',
    route: '/english/vocabulary',
  },
  {
    id: 'grammar',
    title: 'Grammar Explorer',
    category: 'english',
    badge: 'Structure',
    description: 'Nouns, pronouns, verbs, adjectives, articles, prepositions & sentences.',
    image: `${R2_BASE}/vocabulary/level-1/objects-living-things/school-objects/pencil.png`,
    bg: 'bg-[#F5F0FB]',
    border: 'border-[#D9CBEF]',
    route: '/english/grammar',
  },
  {
    id: 'stories',
    title: 'Storybook Reading Library',
    category: 'english',
    badge: 'Audio Stories',
    description: 'Beautiful illustrated read-along stories with natural narration.',
    image: `${R2_BASE}/characters/hero_girl_books.png`,
    bg: 'bg-[#EEF7FC]',
    border: 'border-[#B9DDF0]',
    route: '/english/stories',
  },
  {
    id: 'mathematics',
    title: 'Little Garden Maths',
    category: 'mathematics',
    badge: 'Interactive',
    description: 'Counting, addition, subtraction & playful garden number challenges.',
    image: `${R2_BASE}/subjects/mathematics.png`,
    bg: 'bg-[#EEF7FC]',
    border: 'border-[#B9DDF0]',
    route: '/mathematics',
  },
  {
    id: 'science',
    title: 'Science Explorer',
    category: 'coming-soon',
    badge: 'Coming Soon',
    description: 'Plants, animals, weather, space & hands-on discovery experiments.',
    image: `${R2_BASE}/subjects/science.png`,
    bg: 'bg-[#EEF8F4]',
    border: 'border-[#A9C9A5]',
  },
  {
    id: 'digital-world',
    title: 'Digital World',
    category: 'coming-soon',
    badge: 'Coming Soon',
    description: 'Friendly technology basics, safety & creative coding games.',
    image: `${R2_BASE}/subjects/digital_world.png`,
    bg: 'bg-[#F5F0FB]',
    border: 'border-[#D9CBEF]',
  },
];

const FILTERS: { id: LibraryFilter; label: string }[] = [
  { id: 'all', label: 'All Resources' },
  { id: 'english', label: 'English' },
  { id: 'mathematics', label: 'Mathematics' },
  { id: 'coming-soon', label: 'Coming Soon' },
];

export function LearningLibraryView({ onNavigate }: LearningLibraryViewProps) {
  const [filter, setFilter] = useState<LibraryFilter>('all');

  const visibleItems =
    filter === 'all' ? LIBRARY_ITEMS : LIBRARY_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center rounded-full bg-[#EEF8F4] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#4F988F] uppercase">
          Central Learning Library
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#3B2F2F] sm:text-4xl">
          Explore Every Subject & Story
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm font-medium text-[#6E5D57] sm:text-base">
          Open your favorite lessons, phonics games, vocabulary worlds, illustrated stories, and
          mathematics adventures from one place.
        </p>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition-all ${
                  active
                    ? 'bg-[#F28B55] text-white shadow-sm'
                    : 'border-2 border-[#EADBC8] bg-white text-[#6E5D57] hover:bg-[#FFF4DB]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item) => {
          const isLocked = !item.route;
          return (
            <button
              key={item.id}
              type="button"
              disabled={isLocked}
              onClick={() => item.route && onNavigate(item.route)}
              className={`storybook-card-shadow group flex flex-col rounded-[28px] border-2 p-5 text-left transition-all duration-300 ${item.bg} ${item.border} ${
                isLocked ? 'cursor-default opacity-80' : 'cursor-pointer hover:-translate-y-1'
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-extrabold text-[#4F988F] shadow-sm">
                  {item.badge}
                </span>
                {isLocked && <Lock className="h-4 w-4 text-[#8C7B75]" />}
              </div>

              <div className="mb-4 flex h-40 items-center justify-center rounded-2xl bg-white/80 p-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <h2 className="font-display text-xl font-bold text-[#3B2F2F]">{item.title}</h2>
              <p className="mt-1.5 flex-1 text-sm font-medium text-[#6E5D57]">
                {item.description}
              </p>

              <div className="mt-4 flex items-center justify-between pt-2 text-sm font-extrabold text-[#F28B55]">
                <span>{isLocked ? 'In Development' : 'Open Activity'}</span>
                {!isLocked && (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
