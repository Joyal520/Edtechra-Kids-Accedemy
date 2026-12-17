interface FooterProps {
  appName: string;
  onInfoLinkClick: (topic: 'about' | 'contact' | 'privacy') => void;
}

export function Footer({ appName, onInfoLinkClick }: FooterProps) {
  return (
    <footer className="relative border-t border-[#EADBC8] bg-[#FFF4DB] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div>
          <p className="font-display text-lg font-bold text-[#3B2F2F]">{appName}</p>
          <p className="mt-1 text-xs font-semibold text-[#6E5D57]">
            © {new Date().getFullYear()} {appName}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => onInfoLinkClick('about')}
            className="cursor-pointer text-sm font-bold text-[#6E5D57] transition-colors hover:text-[#F28B55]"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onInfoLinkClick('contact')}
            className="cursor-pointer text-sm font-bold text-[#6E5D57] transition-colors hover:text-[#F28B55]"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => onInfoLinkClick('privacy')}
            className="cursor-pointer text-sm font-bold text-[#6E5D57] transition-colors hover:text-[#F28B55]"
          >
            Privacy Policy
          </button>
        </nav>
      </div>
    </footer>
  );
}
