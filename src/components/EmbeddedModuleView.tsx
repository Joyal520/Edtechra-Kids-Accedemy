import type { RefObject } from 'react';
import { ArrowLeft, Home } from 'lucide-react';

interface EmbeddedModuleViewProps {
  title: string;
  subtitle: string;
  src: string;
  backLabel: string;
  iframeRef?: RefObject<HTMLIFrameElement | null>;
  onBack: () => void;
  onBackHome: () => void;
}

export function EmbeddedModuleView({
  title,
  subtitle,
  src,
  backLabel,
  iframeRef,
  onBack,
  onBackHome,
}: EmbeddedModuleViewProps) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#F1F7FF]">
      <header
        className="z-40 shrink-0 border-b border-white/20 px-3 py-2 shadow-md sm:px-6 sm:py-2.5"
        style={{
          background:
            'linear-gradient(90deg, #092B67 0%, #0E4A9E 45%, #1261C9 75%, #168FE5 100%)',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={onBack}
              className="btn-liquid-secondary btn-liquid-sm !border-white/70 !bg-white/95"
            >
              <ArrowLeft className="h-4 w-4 text-[#1261C9]" />
              <span>{backLabel}</span>
            </button>

            {backLabel !== 'Homepage' && (
              <button
                type="button"
                onClick={onBackHome}
                title="Return to Homepage"
                className="btn-liquid-secondary btn-liquid-sm !border-white/50 !bg-white/90"
              >
                <Home className="h-4 w-4 text-[#168FE5]" />
                <span className="hidden sm:inline">Homepage</span>
              </button>
            )}
          </div>

          <div className="min-w-0 text-center">
            <h1 className="truncate font-display text-base font-extrabold text-white drop-shadow-xs sm:text-xl">
              {title}
            </h1>
            <p className="hidden text-[11px] font-semibold text-[#C8ECFF] sm:block">
              {subtitle}
            </p>
          </div>

          <div className="w-8 shrink-0 sm:w-28" aria-hidden="true" />
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-hidden bg-[#0E84E8]">
        <iframe
          ref={iframeRef}
          src={src}
          title={title}
          className="block h-full w-full border-0 bg-[#F1F7FF]"
          allow="autoplay"
        />
      </main>
    </div>
  );
}
