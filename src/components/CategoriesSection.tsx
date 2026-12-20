import type { LearningCategory } from '../types/homepage';

interface CategoriesSectionProps {
  title: string;
  subtitle: string;
  categories: LearningCategory[];
  onCategorySelect: (category: LearningCategory) => void;
}

const CARD_THEMES: Record<string, { border: string; pillBg: string }> = {
  english: {
    border: 'border-[#FFC629]/45 hover:border-[#FFC629]',
    pillBg: 'bg-[#FFF5D6] text-[#8A6200]',
  },
  mathematics: {
    border: 'border-[#168FE5]/25 hover:border-[#168FE5]',
    pillBg: 'bg-[#E6F1FF] text-[#1261C9]',
  },
  science: {
    border: 'border-[#16B9E8]/30 hover:border-[#16B9E8]',
    pillBg: 'bg-[#E5F7EC] text-[#1B7A46]',
  },
  'digital-world': {
    border: 'border-[#1261C9]/20 hover:border-[#1261C9]',
    pillBg: 'bg-[#EFEAFE] text-[#5B3FD9]',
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
      className="relative bg-[#F1F7FF] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#092B67] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed font-medium text-[#4A6082] sm:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Responsive 1 -> 2 -> 4 Column Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map((category) => {
            const theme = CARD_THEMES[category.id] ?? {
              border: 'border-[#1261C9]/20 hover:border-[#168FE5]',
              pillBg: 'bg-[#E6F1FF] text-[#1261C9]',
            };

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategorySelect(category)}
                className={`group flex cursor-pointer flex-col items-center rounded-[28px] border-2 bg-white p-6 text-center shadow-[0_12px_30px_-10px_rgba(9,43,103,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-12px_rgba(18,97,201,0.2)] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#16B9E8]/50 ${theme.border}`}
              >
                <div className="mb-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F1F7FF] p-3 transition-transform duration-300 group-hover:scale-[1.03] sm:h-48">
                  <img
                    src={category.imageRef}
                    alt={`${category.title} illustration`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                <span
                  className={`mb-2 inline-block rounded-full px-3 py-1 text-xs font-extrabold tracking-wide ${theme.pillBg}`}
                >
                  {category.badgeText}
                </span>

                <h3 className="font-display text-2xl font-extrabold text-[#092B67]">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed font-medium text-[#5A6E8C]">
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
