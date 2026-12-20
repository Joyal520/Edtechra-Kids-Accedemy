import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Settings,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { isCustomPhotoAvatar } from '../data/avatarCatalog';

export type NavTabId = 'home' | 'dashboard' | 'library' | 'settings';

interface HeaderProps {
  appName: string;
  activeTab: NavTabId;
  onNavigateTab: (tab: NavTabId) => void;
  onOpenProfile: () => void;
  onOpenAccount: () => void;
}

const NAV_ITEMS: { id: NavTabId; label: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'library', label: 'Library', Icon: BookOpen },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export function Header({
  appName,
  activeTab,
  onNavigateTab,
  onOpenProfile,
  onOpenAccount,
}: HeaderProps) {
  const { firebaseUser, displayName, displayAvatar, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [dropdownOpen]);

  const avatarIsPhoto = isCustomPhotoAvatar(displayAvatar);

  const handleTabClick = (tab: NavTabId) => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    onNavigateTab(tab);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EADBC8]/80 bg-[#FFF9EF]/95 backdrop-blur-md">
      {/* Subtle botanical corner accents */}
      <img
        src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/decorations/leaves.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 left-2 hidden h-14 w-14 object-contain opacity-30 sm:block"
      />
      <img
        src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/decorations/flowers.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 right-2 hidden h-12 w-12 object-contain opacity-30 sm:block"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleTabClick('home')}
          className="group flex min-w-0 cursor-pointer items-center gap-2 rounded-2xl pr-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28B55] sm:gap-3 sm:pr-2"
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#FFD978] bg-[#FFF4DB] shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/characters/girl_waving.png"
              alt="EdTechra Kids Academy mascot"
              className="h-9 w-9 object-contain sm:h-10 sm:w-10"
            />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-base font-bold tracking-tight text-[#3B2F2F] sm:text-xl">
              {appName}
            </span>
            <span className="hidden text-[11px] font-semibold tracking-wider text-[#76BDB5] uppercase sm:block">
              Storybook Learning
            </span>
          </div>
        </button>

        {/* Desktop Primary Navigation: HOME | DASHBOARD | LIBRARY | SETTINGS */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1.5 rounded-full border border-[#EADBC8]/80 bg-white/80 p-1.5 shadow-sm md:flex"
        >
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleTabClick(id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28B55] ${
                  isActive
                    ? 'bg-[#FFF4DB] text-[#3B2F2F] shadow-sm ring-2 ring-[#FFD978]'
                    : 'text-[#6E5D57] hover:bg-[#FFF9EF] hover:text-[#3B2F2F]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${isActive ? 'text-[#F28B55]' : 'text-[#8C7B75]'}`}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Profile Avatar Dropdown + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-label={`Profile menu for ${displayName}`}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className="flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#FFD978] bg-[#FFF4DB] p-1 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFD978]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28B55] sm:gap-2 sm:pr-2.5"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white bg-white shadow-inner sm:h-9 sm:w-9">
                {displayAvatar ? (
                  <img
                    src={displayAvatar}
                    alt={displayName}
                    className={`h-full w-full ${avatarIsPhoto ? 'object-cover' : 'object-contain p-0.5'}`}
                  />
                ) : (
                  <User className="h-5 w-5 text-[#6E5D57]" />
                )}
              </div>
              <span className="hidden max-w-[100px] truncate text-xs font-extrabold text-[#3B2F2F] sm:inline">
                {displayName.split(' ')[0]}
              </span>
              <ChevronDown
                className={`hidden h-3.5 w-3.5 text-[#6E5D57] transition-transform duration-200 sm:block ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="storybook-shadow absolute right-0 mt-2.5 w-60 overflow-hidden rounded-3xl border-2 border-[#EADBC8] bg-white p-2"
              >
                <div className="mb-1.5 flex items-center gap-3 rounded-2xl bg-[#FFF9EF] px-3 py-2.5">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#FFD978] bg-white">
                    <img
                      src={displayAvatar}
                      alt={displayName}
                      className={`h-full w-full ${avatarIsPhoto ? 'object-cover' : 'object-contain p-0.5'}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-[#3B2F2F]">
                      {displayName}
                    </p>
                    <p className="truncate text-[11px] font-semibold text-[#76BDB5]">
                      {firebaseUser ? 'Signed In' : 'Explorer Mode'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleTabClick('dashboard')}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-[#3B2F2F] transition-colors hover:bg-[#FFF4DB]"
                >
                  <LayoutDashboard className="h-4 w-4 text-[#F28B55]" />
                  <span>My Dashboard</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setDropdownOpen(false);
                    onOpenProfile();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-[#3B2F2F] transition-colors hover:bg-[#EEF8F4]"
                >
                  <User className="h-4 w-4 text-[#4F988F]" />
                  <span>My Profile</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleTabClick('settings')}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-[#3B2F2F] transition-colors hover:bg-[#EEF7FC]"
                >
                  <Settings className="h-4 w-4 text-[#437596]" />
                  <span>Settings</span>
                </button>

                <div className="my-1.5 border-t border-[#EADBC8]/70" />

                {firebaseUser ? (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={async () => {
                      setDropdownOpen(false);
                      await logout();
                      onNavigateTab('home');
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-[#C2410C] transition-colors hover:bg-[#FEF3EC]"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Log Out</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setDropdownOpen(false);
                      onOpenAccount();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-bold text-[#265147] transition-colors hover:bg-[#EEF8F4]"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>Sign In / Register</span>
                  </button>
                )}
              </div>
            )}
          </div>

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
          className="border-t border-[#EADBC8]/70 bg-[#FFF9EF] px-4 py-3 md:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleTabClick(id)}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-[#FFF4DB] text-[#3B2F2F] ring-2 ring-[#FFD978]'
                      : 'border border-[#EADBC8]/70 bg-white text-[#6E5D57]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${isActive ? 'text-[#F28B55]' : 'text-[#8C7B75]'}`}
                  />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
