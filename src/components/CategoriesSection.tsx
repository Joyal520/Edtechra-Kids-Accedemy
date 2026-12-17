import type { LearningCategory } from '../types/homepage';

interface CategoriesSectionProps {
  title: string;
  subtitle: string;
  categories: LearningCategory[];
  onCategorySelect: (category: LearningCategory) => void;
}

const CARD_BACKGROUNDS: Record<string, { bg: string; border: string; pillBg: string }> = {
  english: {
    bg: 'bg-[#FFF4DB]',
    border: 'border-[#FFD978]/80',
    pillBg: 'bg-[#FFD978]/45 text-[#5D4622]',
  },
  mathematics: {
    bg: 'bg-[#EEF7FC]',
    border: 'border-[#B9DDF0]',
    pillBg: 'bg-[#B9DDF0]/55 text-[#2C4E63]',
  },
  science: {
    bg: 'bg-[#EEF8F4]',
    border: 'border-[#B9DED1]',
    pillBg: 'bg-[#B9DED1]/60 text-[#265147]',
  },
  'digital-world': {
    bg: 'bg-[#F5F0FB]',
    border: 'border-[#D9CBEF]',
    pillBg: 'bg-[#D9CBEF]/60 text-[#463663]',
  },
};

export function CategoriesSection({
  title,
  subtitle,
  categories,
  onCategorySelect,
}: CategoriesSectionProps) {
  return (
    <section
      id="learning-categories"
      className="relative bg-[#FFF9EF] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle botanical decoration */}
      <img
        src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/decorations/small_birds.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-8 right-6 hidden h-20 w-20 object-contain opacity-65 lg:block"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#3B2F2F] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed font-medium text-[#6E5D57] sm:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Responsive 1 -> 2 -> 4 Column Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {categories.map((category) => {
            const theme = CARD_BACKGROUNDS[category.id] ?? {
              bg: 'bg-[#FFF4DB]',
              border: 'border-[#FFD978]/80',
              pillBg: 'bg-[#FFD978]/40 text-[#3B2F2F]',
            };

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategorySelect(category)}
                className={`group storybook-card-shadow flex cursor-pointer flex-col items-center rounded-[28px] border-2 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD978] ${theme.bg} ${theme.border}`}
              >
                <div className="mb-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#FFF9EF]/75 p-3 transition-transform duration-300 group-hover:scale-[1.03] sm:h-48">
                  <img
                    src={category.imageRef}
                    alt={`${category.title} hand-painted illustration`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                <span
                  className={`mb-2 inline-block rounded-full px-3 py-1 text-xs font-extrabold tracking-wide ${theme.pillBg}`}
                >
                  {category.badgeText}
                </span>

                <h3 className="font-display text-2xl font-bold text-[#3B2F2F]">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed font-medium text-[#6E5D57]">
                  {category.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
