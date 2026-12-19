import { ImageOff, X } from 'lucide-react';
import { LEVEL2_MISSING_ASSETS } from '../../../data/level2Vocabulary';

interface Level2MissingAssetsModalProps {
  open: boolean;
  onClose: () => void;
}

export function Level2MissingAssetsModal({ open, onClose }: Level2MissingAssetsModalProps) {
  if (!open) return null;

  const grouped = new Map<string, typeof LEVEL2_MISSING_ASSETS>();
  for (const m of LEVEL2_MISSING_ASSETS) {
    const arr = grouped.get(m.unitTitle) ?? [];
    arr.push(m);
    grouped.set(m.unitTitle, arr);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2F2F]/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="storybook-shadow max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border-2 border-[#EADBC8] bg-[#FFF9EF] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <ImageOff className="h-7 w-7 text-[#F28B55]" />
            <div>
              <h2 className="font-display text-2xl font-bold text-[#3B2F2F]">
                Missing Level 2 Illustrations ({LEVEL2_MISSING_ASSETS.length})
              </h2>
              <p className="text-xs font-medium text-[#6E5D57]">
                These items are awaiting approved 2D storybook PNGs (no unrelated placeholders used).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFF4DB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {[...grouped.entries()].map(([unitTitle, list]) => (
            <div key={unitTitle} className="rounded-2xl border border-[#EADBC8] bg-white p-4">
              <h3 className="font-display text-base font-bold text-[#3B2F2F]">
                {unitTitle} ({list.length})
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#6E5D57]">
                {list.map((i) => i.itemName).join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
