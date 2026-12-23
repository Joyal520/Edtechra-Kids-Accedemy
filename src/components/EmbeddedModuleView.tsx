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
    <div className="flex min-h-screen flex-col bg-[#F1F7FF]">
      <header className="sticky top-0 z-40 border-b border-[#1261C9]/15 bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-xs sm:px-6 sm:py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onBack}
              className="btn-liquid-secondary btn-liquid-sm"
            >
              <ArrowLeft className="h-4 w-4 text-[#1261C9]" />
              <span>{backLabel}</span>
            </button>

            {backLabel !== 'Homepage' && (
              <button
                type="button"
                onClick={onBackHome}
                title="Return to Homepage"
                className="btn-liquid-outline btn-liquid-sm"
              >
                <Home className="h-4 w-4 text-[#168FE5]" />
                <span className="hidden sm:inline">Homepage</span>
              </button>
            )}
          </div>

          <div className="text-center">
            <h1 className="font-display text-lg font-extrabold text-[#092B67] sm:text-xl">
              {title}
            </h1>
            <p className="hidden text-xs font-semibold text-[#5A6E8C] sm:block">
              {subtitle}
            </p>
          </div>

          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-liquid-secondary btn-liquid-sm"
          >
            <span className="hidden sm:inline">Full Screen</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#1261C9]" />
          </a>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <iframe
          src={src}
          title={title}
          className="w-full flex-1 border-0 bg-[#F1F7FF]"
          style={{ minHeight: 'calc(100dvh - 64px)' }}
          allow="autoplay"
        />
      </main>
    </div>
  );
}
