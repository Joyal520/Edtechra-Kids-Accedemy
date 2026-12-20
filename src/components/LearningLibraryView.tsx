import { useState } from 'react';
import { ArrowRight, BookOpen, Lock, Music } from 'lucide-react';

export type LibraryRouteTarget =
  | '/english'
  | '/english/alphabets'
  | '/english/phonics'
  | '/english/phonics/songs'
  | '/english/phonics/reading'
  | '/english/vocabulary'
  | '/english/grammar'
  | '/english/stories'
  | '/mathematics';

interface LearningLibraryViewProps {
  onNavigate: (target: LibraryRouteTarget) => void;
}

type LibraryFilter = 'all' | 'phonics' | 'english' | 'mathematics' | 'coming-soon';

interface LibraryItem {
  id: string;
  title: string;
  category: 'phonics' | 'english' | 'mathematics' | 'coming-soon';
  badge: string;
  description: string;
  image?: string;
  icon?: 'songs' | 'reading';
  route?: LibraryRouteTarget;
}

const R2_BASE = 'https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images';

const LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: 'alphabets',
    title: 'Alphabet Learning',
    category: 'english',
    badge: 'Ages 5–7',
    description: 'Uppercase & lowercase A–Z, tracing, sounds & picture matching.',
    image: `${R2_BASE}/vocabulary/level-1/objects-living-things/school-objects/book.png`,
    route: '/english/alphabets',
  },
  {
    id: 'phonics',
    title: 'Phonics Learning',
    category: 'phonics',
    badge: 'Interactive',
    description: 'Letter sounds, blending, CVC words & step-by-step phonics lessons.',
    image: `${R2_BASE}/vocabulary/level-1/objects-living-things/birds/parrot.png`,
    route: '/english/phonics',
  },
  {
    id: 'phonics-songs',
    title: 'Phonics Songs',
    category: 'phonics',
    badge: 'Audio Collection',
    description: 'Alphabet songs, letter sound songs, and joyful blending sing-alongs.',
    icon: 'songs',
    route: '/english/phonics/songs',
  },
  {
    id: 'phonics-reading',
    title: 'Phonics Reading Activities',
    category: 'phonics',
    badge: 'Decodable',
    description: 'Decodable reading exercises, word-reading & sentence-reading practice.',
    icon: 'reading',
    route: '/english/phonics/reading',
  },
  {
    id: 'vocabulary',
    title: 'Vocabulary World',
    category: 'english',
    badge: '50 Units',
    description: 'My First Word World (Ages 5–6) & Exploring My World (Ages 7–8).',
    image: `${R2_BASE}/vocabulary/level-1/objects-living-things/fruits/apple.png`,
    route: '/english/vocabulary',
  },
  {
    id: 'stories',
    title: 'Stories & Books',
    category: 'english',
    badge: 'Audio Stories',
    description: 'Illustrated read-along stories with natural voice narration.',
    image: `${R2_BASE}/characters/hero_girl_books.png`,
    route: '/english/stories',
  },
  {
    id: 'grammar',
    title: 'Grammar Explorer',
    category: 'english',
    badge: 'Structure',
    description: 'Nouns, pronouns, verbs, adjectives, articles, prepositions & sentences.',
    image: `${R2_BASE}/vocabulary/level-1/objects-living-things/school-objects/pencil.png`,
    route: '/english/grammar',
  },
  {
    id: 'mathematics',
    title: 'Little Garden Maths',
    category: 'mathematics',
    badge: 'Interactive',
    description: 'Counting, addition, subtraction & playful garden number challenges.',
    image: `${R2_BASE}/subjects/mathematics.png`,
    route: '/mathematics',
  },
  {
    id: 'science',
    title: 'Science Explorer',
    category: 'coming-soon',
    badge: 'Coming Soon',
    description: 'Plants, animals, weather, space & hands-on discovery experiments.',
    image: `${R2_BASE}/subjects/science.png`,
  },
  {
    id: 'digital-world',
    title: 'Digital World',
    category: 'coming-soon',
    badge: 'Coming Soon',
    description: 'Friendly technology basics, safety & creative coding games.',
    image: `${R2_BASE}/subjects/digital_world.png`,
  },
];

const FILTERS: { id: LibraryFilter; label: string }[] = [
  { id: 'all', label: 'All Resources' },
  { id: 'phonics', label: 'Phonics' },
  { id: 'english', label: 'English' },
  { id: 'mathematics', label: 'Mathematics' },
  { id: 'coming-soon', label: 'Coming Soon' },
];

export function LearningLibraryView({ onNavigate }: LearningLibraryViewProps) {
  const [filter, setFilter] = useState<LibraryFilter>('all');

  const visibleItems =
    filter === 'all' ? LIBRARY_ITEMS : LIBRARY_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="min-h-screen bg-[#F1F7FF]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center rounded-full bg-[#1261C9]/10 px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#1261C9] uppercase">
            Central Learning Library
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-[#092B67] sm:text-4xl">
            Explore Every Learning Collection
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm font-medium text-[#092B67]/75 sm:text-base">
            Access Alphabet Learning, Phonics, Phonics Songs, Phonics Reading Activities,
            Vocabulary, Stories, and Mathematics from one place.
          </p>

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
                      ? 'bg-[#1261C9] text-white shadow-sm'
                      : 'border border-[#1261C9]/20 bg-white text-[#092B67] hover:bg-[#168FE5]/10'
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
                className={`group flex flex-col rounded-[28px] border border-[#1261C9]/15 bg-white p-5 text-left shadow-sm transition-all duration-300 ${
                  isLocked
                    ? 'cursor-default opacity-75'
                    : 'cursor-pointer hover:-translate-y-1 hover:border-[#168FE5]/50 hover:shadow-md'
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                      item.category === 'phonics'
                        ? 'bg-[#16B9E8]/15 text-[#092B67]'
                        : isLocked
                          ? 'bg-slate-100 text-slate-500'
                          : 'bg-[#1261C9]/10 text-[#1261C9]'
                    }`}
                  >
                    {item.badge}
                  </span>
                  {isLocked && <Lock className="h-4 w-4 text-slate-400" />}
                </div>

                <div className="mb-4 flex h-36 items-center justify-center rounded-2xl bg-[#F1F7FF] p-3">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : item.icon === 'songs' ? (
                    <Music className="h-14 w-14 text-[#168FE5]" />
                  ) : (
                    <BookOpen className="h-14 w-14 text-[#1261C9]" />
                  )}
                </div>

                <h2 className="font-display text-xl font-bold text-[#092B67]">{item.title}</h2>
                <p className="mt-1.5 flex-1 text-sm font-medium text-[#092B67]/70">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center justify-between pt-2 text-sm font-extrabold text-[#1261C9]">
                  <span>{isLocked ? 'In Development' : 'Open Collection'}</span>
                  {!isLocked && (
                    <ArrowRight className="h-4 w-4 text-[#168FE5] transition-transform group-hover:translate-x-1" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
