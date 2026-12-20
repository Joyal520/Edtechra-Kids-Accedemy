import { ArrowRight, BookOpen, Gamepad2, Lightbulb, Play, Sprout } from 'lucide-react';
import type { HeroContent } from '../types/homepage';

interface HeroSectionProps {
  hero: HeroContent;
  onExploreClick: () => void;
  onFeatureSelect?: (feature: 'read' | 'play' | 'explore' | 'grow') => void;
}

const FEATURES = [
  {
    id: 'read' as const,
    title: 'Read',
    description: 'Stories and books',
    Icon: BookOpen,
    iconBg: 'bg-[#E6F1FF]',
    iconColor: 'text-[#1261C9]',
  },
  {
    id: 'play' as const,
    title: 'Play',
    description: 'Fun learning games',
    Icon: Gamepad2,
    iconBg: 'bg-[#EFEAFE]',
    iconColor: 'text-[#6D4AFF]',
  },
  {
    id: 'explore' as const,
    title: 'Explore',
    description: 'Discover new ideas',
    Icon: Lightbulb,
    iconBg: 'bg-[#FFF5D6]',
    iconColor: 'text-[#D99B00]',
  },
  {
    id: 'grow' as const,
    title: 'Grow',
    description: 'Build essential skills',
    Icon: Sprout,
    iconBg: 'bg-[#E5F7EC]',
    iconColor: 'text-[#1D9E57]',
  },
];

export function HeroSection({ hero, onExploreClick, onFeatureSelect }: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-[#F1F7FF]">
      {/* Blue Atmospheric Hero Environment */}
      <div
        className="relative overflow-hidden pt-8 pb-24 sm:pt-12 sm:pb-28 lg:pt-14 lg:pb-32"
        style={{
          background:
            'linear-gradient(115deg, #092B67 0%, #0E4599 36%, #1261C9 60%, #168FE5 82%, #16B9E8 100%)',
        }}
      >
        {/* Soft luminous cyan & sky atmospheric radial glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full bg-[#6AE2FF]/30 blur-3xl sm:h-[540px] sm:w-[540px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-6%] bottom-8 h-[320px] w-[320px] rounded-full bg-[#9EEFFF]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] left-[-8%] h-[340px] w-[340px] rounded-full bg-[#061D48]/40 blur-3xl"
        />

        {/* Subtle Flowing Decorative Waves behind character */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        >
          <path
            d="M0,360 C240,260 440,430 720,310 C1000,190 1200,80 1440,140 L1440,520 L0,520 Z"
            fill="url(#heroWaveGrad)"
          />
          <defs>
            <linearGradient id="heroWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#168FE5" stopOpacity="0.2" />
              <stop offset="60%" stopColor="#16B9E8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#B8F1FF" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>

        {/* Subtle Corner Botanical Leaf Accents */}
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="pointer-events-none absolute -top-2 left-0 hidden h-32 w-32 text-[#16B9E8]/20 sm:block"
        >
          <path
            fill="currentColor"
            d="M0,0 C40,25 70,60 75,110 C42,88 18,52 0,0 Z M0,42 C30,52 55,75 68,118 C36,105 12,80 0,42 Z"
          />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 160 160"
          className="pointer-events-none absolute top-4 right-0 hidden h-32 w-32 text-[#092B67]/20 sm:block"
        >
          <path
            fill="currentColor"
            d="M160,0 C120,25 90,60 85,110 C118,88 142,52 160,0 Z M160,42 C130,52 105,75 92,118 C124,105 148,80 160,42 Z"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
            {/* Left Column: Badge, Heading, Tagline, Intro & Gold CTA */}
            <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 backdrop-blur-sm">
                <BookOpen className="h-4 w-4 text-[#FFC629]" />
                <span className="text-xs font-extrabold tracking-widest text-white uppercase">
                  Storybook Learning
                </span>
              </div>

              <h1 className="font-display text-4xl leading-[1.06] font-black tracking-tight sm:text-5xl lg:text-[3.75rem]">
                <span className="block text-white drop-shadow-[0_2px_10px_rgba(9,43,103,0.3)]">
                  EdTechra
                </span>
                <span className="block text-[#FFC629] drop-shadow-[0_2px_12px_rgba(9,43,103,0.35)]">
                  Kids Academy
                </span>
              </h1>

              <p className="mt-4 font-display text-lg font-bold tracking-wide text-[#9FE8FF] sm:text-2xl">
                {hero.tagline}
              </p>

              <p className="mt-4 max-w-md text-sm leading-relaxed font-medium text-white/88 sm:text-base lg:text-lg">
                A gentle, hand-painted world of stories, numbers, nature discoveries, and creative
                technology crafted especially for curious young minds.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#FFC629] px-8 py-4 font-display text-lg font-extrabold text-[#092B67] shadow-[0_12px_28px_-6px_rgba(255,198,41,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFD24D] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60 sm:px-9 sm:text-xl"
                >
                  <Play className="h-5 w-5 fill-[#092B67]" />
                  <span>Start Learning</span>
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right Column: Supplied Transparent Girl Illustration */}
            <div className="relative flex items-end justify-center lg:col-span-6 lg:justify-end">
              {/* Soft backlight halo behind character */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 bottom-6 h-64 rounded-full bg-[#D8F6FF]/35 blur-3xl sm:h-80"
              />
              <img
                src="/assets/characters/hero_girl_transparent.webp"
                alt="Curly-haired girl smiling with flowers in her hair, a colourful bird on her head, two butterflies, and stacked storybooks on grass"
                className="relative z-10 h-auto w-full max-w-[420px] object-contain drop-shadow-[0_20px_35px_rgba(9,43,103,0.32)] sm:max-w-[500px] lg:max-w-[560px]"
              />
            </div>
          </div>
        </div>

        {/* Bottom Wave Transition into Light Blue Page */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 w-full sm:h-20"
        >
          <path
            d="M0,45 C320,105 640,10 960,55 C1200,90 1360,55 1440,35 L1440,120 L0,120 Z"
            fill="#F1F7FF"
          />
        </svg>
      </div>

      {/* Floating White Feature Navigation Strip */}
      <div className="relative z-20 mx-auto -mt-14 max-w-6xl px-4 sm:-mt-16 sm:px-6 lg:px-8">
        <div className="rounded-[28px] border border-[#1261C9]/10 bg-white px-4 py-4 shadow-[0_18px_45px_-12px_rgba(9,43,103,0.16)] sm:px-6 sm:py-5">
          <div className="grid grid-cols-2 divide-y divide-[#E6EEF8] sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {FEATURES.map(({ id, title, description, Icon, iconBg, iconColor }) => (
              <button
                key={id}
                type="button"
                onClick={() => (onFeatureSelect ? onFeatureSelect(id) : onExploreClick())}
                className="group flex cursor-pointer items-center gap-3.5 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-[#F1F7FF] sm:px-5 sm:py-2"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-xs transition-transform duration-200 group-hover:scale-105 sm:h-14 sm:w-14 ${iconBg}`}
                >
                  <Icon className={`h-6 w-6 sm:h-7 sm:w-7 ${iconColor}`} />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base font-extrabold text-[#092B67] sm:text-lg">
                    {title}
                  </div>
                  <div className="truncate text-xs font-semibold text-[#5A6E8C] sm:text-sm">
                    {description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
