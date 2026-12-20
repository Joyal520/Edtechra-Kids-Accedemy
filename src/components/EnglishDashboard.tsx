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
    <section className="relative min-h-[calc(100vh-140px)] overflow-hidden bg-[#F1F7FF] py-8 pb-20 sm:py-12">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onBackHome}
            className="btn-liquid-secondary btn-liquid-sm"
          >
            <ArrowLeft className="h-4 w-4 text-[#1261C9]" />
            <span>Back to Homepage</span>
          </button>
        </div>

        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1261C9]/15 bg-white px-4 py-1.5 shadow-xs">
            <BookOpen className="h-4 w-4 text-[#1261C9]" />
            <span className="text-xs font-extrabold tracking-wide text-[#1261C9] uppercase">
              English Subject
            </span>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#092B67] sm:text-5xl">
            English Learning World
          </h1>

          <p className="mt-3 text-base leading-relaxed font-medium text-[#4A6082] sm:text-lg">
            Discover letters, sounds, words, grammar and exciting stories!
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {ENGLISH_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group storybook-card-shadow flex flex-col justify-between rounded-[28px] border border-[#1261C9]/15 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#168FE5]/50 hover:shadow-xl"
            >
              <div>
                <div className="mb-4 flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F1F7FF] p-2">
                  <img
                    src={category.imageRef}
                    alt={`${category.title} illustration`}
                    className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <span className="mb-2 inline-block rounded-full bg-[#E6F1FF] px-3 py-1 text-xs font-extrabold tracking-wide text-[#1261C9]">
                  {category.badgeText}
                </span>

                <h2 className="font-display text-2xl font-extrabold text-[#092B67]">
                  {category.title}
                </h2>

                <p className="mt-2 text-sm leading-relaxed font-medium text-[#5A6E8C]">
                  {category.description}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className="btn-liquid-primary w-full"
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
