import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { ENGLISH_CATEGORIES, type EnglishCategoryId } from '../data/englishData';

interface EnglishDashboardProps {
  onBackHome: () => void;
  onSelectCategory: (categoryId: EnglishCategoryId) => void;
}

export function EnglishDashboard({
  onBackHome,
  onSelectCategory,
}: EnglishDashboardProps) {
  return (
    <section className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-[#FFF9EF] py-8 pb-20 sm:py-12">
      {/* Subtle watercolor botanical corner accents */}
      <img
        src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/decorations/leaves.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 hidden h-24 w-24 object-contain opacity-35 lg:block"
      />
      <img
        src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/decorations/butterflies.png"
        alt=""
        aria-hidden="true"
        className="animate-gentle-sway pointer-events-none absolute top-10 right-8 hidden h-20 w-20 object-contain opacity-70 lg:block"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-4 py-2 text-sm font-bold text-[#3B2F2F] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#FFD978] hover:bg-[#FFD978]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28B55]"
          >
            <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
            <span>Back to Homepage</span>
          </button>
        </div>

        {/* Page Title & Subtitle */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FFD978] bg-[#FFF4DB] px-4 py-1.5 shadow-xs">
            <BookOpen className="h-4 w-4 text-[#F28B55]" />
            <span className="text-xs font-extrabold tracking-wide text-[#6E5D57] uppercase">
              English Subject
            </span>
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-[#3B2F2F] sm:text-5xl">
            English Learning World
          </h1>

          <p className="mt-3 text-base leading-relaxed font-semibold text-[#6E5D57] sm:text-lg">
            Discover letters, sounds, words, grammar and exciting stories!
          </p>
        </div>

        {/* Five Illustrated Category Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {ENGLISH_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className={`group storybook-card-shadow flex flex-col justify-between rounded-[28px] border-2 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${category.cardBg} ${category.borderColor}`}
            >
              <div>
                <div className="mb-4 flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#FFF9EF]/85 p-2 shadow-inner">
                  <img
                    src={category.imageRef}
                    alt={`${category.title} storybook illustration`}
                    className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <span
                  className={`mb-2 inline-block rounded-full px-3 py-1 text-xs font-extrabold tracking-wide ${category.pillBg}`}
                >
                  {category.badgeText}
                </span>

                <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">
                  {category.title}
                </h2>

                <p className="mt-2 text-sm leading-relaxed font-medium text-[#6E5D57]">
                  {category.description}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28B55] px-6 py-3 font-display text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#E98779] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD978]"
                >
                  <span>Explore</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
