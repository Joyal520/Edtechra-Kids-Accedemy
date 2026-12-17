import { ArrowLeft, Home, ExternalLink } from 'lucide-react';

interface EmbeddedModuleViewProps {
  title: string;
  subtitle: string;
  src: string;
  backLabel: string;
  onBack: () => void;
  onBackHome: () => void;
}

export function EmbeddedModuleView({
  title,
  subtitle,
  src,
  backLabel,
  onBack,
  onBackHome,
}: EmbeddedModuleViewProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9EF]">
      {/* Consistent Storybook Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#EADBC8] bg-[#FFF9EF]/95 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-3.5 py-1.5 text-sm font-bold text-[#3B2F2F] transition-colors hover:border-[#FFD978] hover:bg-[#FFD978]/30"
            >
              <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
              <span>{backLabel}</span>
            </button>

            {backLabel !== 'Homepage' && (
              <button
                type="button"
                onClick={onBackHome}
                title="Return to Homepage"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EADBC8] bg-[#FFF9EF] px-3 py-1.5 text-sm font-bold text-[#6E5D57] transition-colors hover:bg-[#FFF4DB] hover:text-[#3B2F2F]"
              >
                <Home className="h-4 w-4 text-[#76BDB5]" />
                <span className="hidden sm:inline">Homepage</span>
              </button>
            )}
          </div>

          <div className="text-center">
            <h1 className="font-display text-lg font-bold text-[#3B2F2F] sm:text-xl">
              {title}
            </h1>
            <p className="hidden text-xs font-semibold text-[#6E5D57] sm:block">
              {subtitle}
            </p>
          </div>

          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EADBC8] bg-[#FFF4DB] px-3 py-1.5 text-xs font-bold text-[#6E5D57] transition-colors hover:text-[#3B2F2F]"
          >
            <span className="hidden sm:inline">Full Screen</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Isolated Iframe preserving original HTML, CSS, JS, audio & state */}
      <main className="flex flex-1 flex-col">
        <iframe
          src={src}
          title={title}
          className="w-full flex-1 border-0 bg-[#FFF9EF]"
          style={{ minHeight: 'calc(100vh - 68px)' }}
          allow="autoplay"
        />
      </main>
    </div>
  );
}
