import { ArrowRight, Compass } from 'lucide-react';
import type { BannerContent } from '../types/homepage';

interface ExploreWorldBannerProps {
  banner: BannerContent;
  onExploreClick: () => void;
}

export function ExploreWorldBanner({ banner, onExploreClick }: ExploreWorldBannerProps) {
  return (
    <section
      id="learning-world"
      className="relative bg-[#F1F7FF] py-8 pb-20 sm:py-12 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-[#1261C9]/15 bg-[#092B67] shadow-[0_20px_50px_-15px_rgba(9,43,103,0.28)]">
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
            <img
              src={banner.imageRef}
              alt="Hand-painted storybook landscape with a colourful hot-air balloon, green hills, small castle, flowers, trees, and soft clouds"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            {/* Deep navy gradient veil for sharp white text legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#092B67]/95 via-[#092B67]/70 to-[#092B67]/20 sm:bg-gradient-to-r sm:from-[#092B67]/92 sm:via-[#1261C9]/65 sm:to-transparent"
            />
          </div>

          <div className="relative z-10 -mt-20 px-6 pb-8 sm:absolute sm:inset-0 sm:mt-0 sm:flex sm:flex-col sm:justify-center sm:px-12 lg:px-16">
            <div className="max-w-lg rounded-3xl bg-[#092B67]/85 p-6 backdrop-blur-sm sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#FFC629] uppercase">
                <Compass className="h-3.5 w-3.5" />
                <span>Adventure Awaits</span>
              </div>

              <h2 className="font-display text-2xl font-extrabold text-white sm:text-4xl">
                {banner.heading}
              </h2>

              <p className="mt-3 text-sm leading-relaxed font-medium text-white/88 sm:text-base">
                {banner.supportingText}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFC629] px-7 py-3 font-display text-base font-extrabold text-[#092B67] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFD24D] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
                >
                  <span>{banner.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
