import { useEffect, useState } from 'react';
import { Download, PlusSquare, Share, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    Boolean(nav.standalone)
  );
}

function isIosSafari(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isIos =
    /iPad|iPhone|iPod/.test(ua) ||
    (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  return isIos && isSafari;
}

interface InstallAppButtonProps {
  variant?: 'desktop' | 'mobile-icon' | 'mobile-menu';
  onAfterClick?: () => void;
}

export function InstallAppButton({
  variant = 'desktop',
  onAfterClick,
}: InstallAppButtonProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState<boolean>(() => isStandaloneMode());
  const [showIosGuide, setShowIosGuide] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(display-mode: standalone)');
    const handleDisplayChange = () => {
      if (isStandaloneMode()) setInstalled(true);
    };
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setShowIosGuide(false);
    };

    media.addEventListener?.('change', handleDisplayChange);
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      media.removeEventListener?.('change', handleDisplayChange);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const ios = isIosSafari();

  // Hide when already installed or when neither native prompt nor iOS Safari guidance applies
  if (installed || (!deferredPrompt && !ios)) {
    return null;
  }

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setInstalled(true);
      }
      setDeferredPrompt(null);
      onAfterClick?.();
      return;
    }
    if (ios) {
      setShowIosGuide(true);
    }
  };

  return (
    <>
      {variant === 'mobile-icon' ? (
        <button
          type="button"
          onClick={handleInstallClick}
          aria-label="Install EdTechra Kids App"
          title="Install App"
          className="btn-liquid-icon md:hidden"
        >
          <Download className="h-4 w-4 text-[#1261C9]" />
        </button>
      ) : variant === 'mobile-menu' ? (
        <button
          type="button"
          onClick={handleInstallClick}
          className="btn-liquid-gold btn-liquid-sm col-span-2 mt-1 justify-center"
        >
          <Download className="h-4 w-4" />
          <span>Install App</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          className="btn-liquid-gold btn-liquid-sm hidden shrink-0 md:inline-flex"
        >
          <Download className="h-4 w-4" />
          <span>Install App</span>
        </button>
      )}

      {showIosGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Install EdTechra Kids Academy on iOS"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#092B67]/50 p-4 backdrop-blur-xs"
          onClick={() => setShowIosGuide(false)}
        >
          <div
            className="storybook-shadow relative w-full max-w-sm rounded-[28px] border border-[#1261C9]/20 bg-white p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowIosGuide(false)}
              aria-label="Close install instructions"
              className="btn-liquid-icon absolute top-3.5 right-3.5 !h-9 !w-9"
            >
              <X className="h-4 w-4" />
            </button>

            <img
              src="/assets/icons/icon-192.png?v=2"
              alt="EdTechra Kids Academy"
              className="mx-auto h-16 w-16 rounded-2xl shadow-md"
            />
            <h2 className="mt-3 font-display text-xl font-extrabold text-[#092B67]">
              Install EdTechra Kids
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#4A6082]">
              Add the app to your Home Screen for quick, full-screen access:
            </p>

            <ol className="mt-4 space-y-2.5 rounded-2xl bg-[#F1F7FF] p-4 text-left text-sm font-semibold text-[#092B67]">
              <li className="flex items-center gap-2.5">
                <Share className="h-5 w-5 shrink-0 text-[#1261C9]" />
                <span>
                  Tap the <strong>Share</strong> button in Safari.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PlusSquare className="h-5 w-5 shrink-0 text-[#168FE5]" />
                <span>
                  Select <strong>Add to Home Screen</strong>.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIosGuide(false)}
              className="btn-liquid-primary mt-5 w-full"
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </>
  );
}
