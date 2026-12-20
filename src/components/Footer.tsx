interface FooterProps {
  appName: string;
  onInfoLinkClick: (topic: 'about' | 'contact' | 'privacy') => void;
}

export function Footer({ appName, onInfoLinkClick }: FooterProps) {
  return (
    <footer className="relative bg-[#092B67] py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-lg font-extrabold text-white">{appName}</p>
          <p className="mt-1 text-xs font-medium text-white/70">
            © {new Date().getFullYear()} {appName}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => onInfoLinkClick('about')}
            className="cursor-pointer text-sm font-bold text-white/80 transition-colors hover:text-[#FFC629]"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onInfoLinkClick('contact')}
            className="cursor-pointer text-sm font-bold text-white/80 transition-colors hover:text-[#FFC629]"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => onInfoLinkClick('privacy')}
            className="cursor-pointer text-sm font-bold text-white/80 transition-colors hover:text-[#FFC629]"
          >
            Privacy Policy
          </button>
        </nav>
      </div>
    </footer>
  );
}
