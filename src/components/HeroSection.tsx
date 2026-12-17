import { ArrowRight, BookOpen } from 'lucide-react';
import type { HeroContent } from '../types/homepage';

interface HeroSectionProps {
  hero: HeroContent;
  onExploreClick: () => void;
}

export function HeroSection({ hero, onExploreClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FFF9EF] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle watercolor background texture blended into warm ivory */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage: "url('https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/backgrounds/homepage_background_16x9.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 65%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 65%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Storybook Heading, Tagline & CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FFD978] bg-[#FFF4DB] px-4 py-1.5 shadow-sm">
              <BookOpen className="h-4 w-4 text-[#F28B55]" />
              <span className="text-xs font-extrabold tracking-wide text-[#6E5D57] uppercase">
                Storybook Learning Adventure
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.12] font-bold tracking-tight text-[#3B2F2F] sm:text-5xl lg:text-[3.4rem]">
              {hero.heading}
            </h1>

            <p className="mt-4 font-display text-xl font-semibold tracking-wide text-[#76BDB5] sm:text-2xl">
              {hero.tagline}
            </p>

            <p className="mt-5 max-w-lg text-base leading-relaxed font-medium text-[#6E5D57] sm:text-lg">
              A gentle, hand-painted world of stories, numbers, nature discoveries, and creative
              technology crafted especially for curious young minds.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <button
                type="button"
                onClick={onExploreClick}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#F28B55] px-8 py-4 font-display text-lg font-semibold text-white shadow-[0_10px_24px_-6px_rgba(242,139,85,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E98779] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FFD978] sm:px-9 sm:py-4 sm:text-xl"
              >
                <span>{hero.ctaLabel}</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column: Main Character Illustration with Books & Botanical Accents */}
          <div className="relative flex items-center justify-center lg:col-span-6">
            {/* Soft Cream Halo behind character */}
            <div
              aria-hidden="true"
              className="absolute h-72 w-72 rounded-full bg-[#FFF4DB]/90 blur-2xl sm:h-96 sm:w-96"
            />

            {/* Floating butterfly accent */}
            <img
              src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/decorations/butterflies.png"
              alt=""
              aria-hidden="true"
              className="animate-gentle-sway pointer-events-none absolute top-2 left-4 z-10 h-16 w-16 object-contain opacity-90 sm:top-4 sm:left-8 sm:h-20 sm:w-20"
            />

            {/* Floating botanical flowers accent */}
            <img
              src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/decorations/flowers.png"
              alt=""
              aria-hidden="true"
              className="animate-gentle-float pointer-events-none absolute right-3 bottom-4 z-10 h-20 w-20 object-contain opacity-85 sm:right-6 sm:h-24 sm:w-24"
            />

            <div className="relative z-10 w-full max-w-[360px] sm:max-w-[440px] lg:max-w-[490px]">
              <img
                src={hero.imageRef}
                alt="Young girl with curly dark hair decorated with flowers, wearing a yellow cardigan and teal dress, with a colourful bird on her head and illustrated books beside her"
                className="h-auto w-full object-contain drop-shadow-[0_18px_30px_rgba(105,82,66,0.14)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
