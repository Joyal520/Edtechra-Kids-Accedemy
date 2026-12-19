import { User, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  appName: string;
  onHomeClick?: () => void;
  onProfileClick: () => void;
  onInfoLinkClick: (topic: 'about' | 'contact' | 'privacy') => void;
  profileLabel?: string;
}

export function Header({
  appName,
  onHomeClick,
  onProfileClick,
  onInfoLinkClick,
  profileLabel,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EADBC8]/70 bg-[#FFF9EF]/92 backdrop-blur-md">
      {/* Subtle botanical corner accents */}
      <img
        src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/decorations/leaves.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 left-2 hidden h-14 w-14 object-contain opacity-35 sm:block"
      />
      <img
        src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/decorations/flowers.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 right-2 hidden h-12 w-12 object-contain opacity-35 sm:block"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={(e) => {
            if (onHomeClick) {
              e.preventDefault();
              onHomeClick();
            }
          }}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28B55] rounded-2xl pr-2"
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#FFD978] bg-[#FFF4DB] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <img
              src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/characters/girl_waving.png"
              alt="EdTechra Kids Academy mascot"
              className="h-10 w-10 object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-[#3B2F2F] sm:text-xl">
              {appName}
            </span>
            <span className="hidden text-[11px] font-semibold tracking-wider text-[#76BDB5] uppercase sm:block">
              Storybook Learning
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          <a
            href="#top"
            onClick={(e) => {
              if (onHomeClick) {
                e.preventDefault();
                onHomeClick();
              }
            }}
            className="text-sm font-bold text-[#6E5D57] transition-colors hover:text-[#F28B55]"
          >
            Home
          </a>
          <a
            href="#learning-categories"
            onClick={(e) => {
              if (onHomeClick && window.location.pathname !== '/') {
                e.preventDefault();
                onHomeClick();
              }
            }}
            className="text-sm font-bold text-[#6E5D57] transition-colors hover:text-[#F28B55]"
          >
            Subjects
          </a>
          <a
            href="#learning-world"
            onClick={(e) => {
              if (onHomeClick && window.location.pathname !== '/') {
                e.preventDefault();
                onHomeClick();
              }
            }}
            className="text-sm font-bold text-[#6E5D57] transition-colors hover:text-[#F28B55]"
          >
            Learning World
          </a>
          <button
            type="button"
            onClick={() => onInfoLinkClick('about')}
            className="cursor-pointer text-sm font-bold text-[#6E5D57] transition-colors hover:text-[#F28B55]"
          >
            About
          </button>
        </nav>

        {/* Right Actions: Profile + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onProfileClick}
            aria-label={profileLabel || 'Account & Dashboard'}
            title={profileLabel || 'Sign In / Register / Dashboard'}
            className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#FFD978] bg-[#FFF4DB] px-2.5 text-[#3B2F2F] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFD978]/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28B55]"
          >
            <User className="h-5 w-5 text-[#6E5D57]" />
            {profileLabel && (
              <span className="hidden max-w-[110px] truncate text-xs font-extrabold text-[#3B2F2F] sm:inline">
                {profileLabel}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#EADBC8] bg-[#FFF4DB] text-[#3B2F2F] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#EADBC8]/70 bg-[#FFF9EF] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            <a
              href="#top"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-base font-bold text-[#3B2F2F] hover:bg-[#FFF4DB]"
            >
              Home
            </a>
            <a
              href="#learning-categories"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-base font-bold text-[#3B2F2F] hover:bg-[#FFF4DB]"
            >
              Subjects
            </a>
            <a
              href="#learning-world"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-base font-bold text-[#3B2F2F] hover:bg-[#FFF4DB]"
            >
              Learning World
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onInfoLinkClick('about');
              }}
              className="cursor-pointer rounded-xl px-3 py-2 text-left text-base font-bold text-[#3B2F2F] hover:bg-[#FFF4DB]"
            >
              About
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
