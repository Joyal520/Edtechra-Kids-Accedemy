import { Compass } from 'lucide-react';
import type { BannerContent } from '../types/homepage';

interface ExploreWorldBannerProps {
  banner: BannerContent;
  onExploreClick: () => void;
}

export function ExploreWorldBanner({ banner, onExploreClick }: ExploreWorldBannerProps) {
  return (
    <section
      id="learning-world"
      className="relative bg-[#FFF9EF] py-10 pb-20 sm:py-14 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="storybook-shadow relative overflow-hidden rounded-[32px] border-2 border-[#EADBC8] bg-[#FFF4DB]">
          {/* Illustrated Panoramic Storybook Banner */}
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/10]">
            <img
              src={banner.imageRef}
              alt="Hand-painted storybook landscape with a colourful hot-air balloon, green hills, small castle, flowers, trees, and soft clouds"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            {/* Soft radial/linear veil for crystal-clear HTML text legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#FFF9EF]/95 via-[#FFF9EF]/70 to-transparent sm:bg-gradient-to-r sm:from-[#FFF9EF]/92 sm:via-[#FFF9EF]/75 sm:to-transparent"
            />
          </div>

          {/* HTML/CSS Overlaid Content */}
          <div className="relative z-10 -mt-20 px-6 pb-8 sm:absolute sm:inset-0 sm:mt-0 sm:flex sm:flex-col sm:justify-center sm:px-12 lg:px-16">
            <div className="max-w-lg rounded-3xl bg-[#FFF9EF]/85 p-6 backdrop-blur-sm sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#A9C9A5] bg-[#FFF9EF]/90 px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#456B41] uppercase">
                <Compass className="h-3.5 w-3.5 text-[#76BDB5]" />
                <span>Adventure Awaits</span>
              </div>

              <h2 className="font-display text-2xl font-bold text-[#3B2F2F] sm:text-4xl">
                {banner.heading}
              </h2>

              <p className="mt-3 text-sm leading-relaxed font-semibold text-[#5C4D47] sm:text-base">
                {banner.supportingText}
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#76BDB5] bg-[#FFF9EF] px-7 py-3 font-display text-base font-semibold text-[#3B2F2F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B9DED1]/40 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#B9DED1]"
                >
                  <span>{banner.ctaLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
