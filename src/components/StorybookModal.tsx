import { X, Sparkles } from 'lucide-react';
import type { LearningCategory } from '../types/homepage';

interface ComingSoonModalProps {
  category: LearningCategory | null;
  profileNoticeOpen: boolean;
  infoTopic: 'about' | 'contact' | 'privacy' | null;
  onClose: () => void;
}

const INFO_CONTENT = {
  about: {
    title: 'About EdTechra Kids Academy',
    body: 'EdTechra Kids Academy is a thoughtfully illustrated learning platform designed to nurture curiosity, reading, numeracy, science wonder, and safe digital creativity in young learners.',
  },
  contact: {
    title: 'Contact Us',
    body: 'Have questions about EdTechra Kids Academy? Our team is preparing Phase 2 learning modules and family accounts. Reach out to hello@edtechra.academy for inquiries.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'We are committed to a safe, calm, and child-friendly digital space. In Phase 1, no personal student data or tracking is collected on the homepage.',
  },
};

export function StorybookModal({
  category,
  profileNoticeOpen,
  infoTopic,
  onClose,
}: ComingSoonModalProps) {
  if (!category && !profileNoticeOpen && !infoTopic) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2F2F]/35 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="storybook-shadow relative w-full max-w-md rounded-[28px] border-2 border-[#FFD978] bg-[#FFF9EF] p-6 text-center sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFF4DB] text-[#6E5D57] transition-colors hover:bg-[#FFD978]/40"
        >
          <X className="h-5 w-5" />
        </button>

        {category && (
          <>
            <div className="mx-auto mb-4 flex h-36 w-36 items-center justify-center rounded-3xl bg-[#FFF4DB] p-3">
              <img
                src={category.imageRef}
                alt={category.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#FFD978]/45 px-3 py-1 text-xs font-extrabold text-[#5D4622] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#F28B55]" />
              <span>Coming Soon</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#3B2F2F]">
              {category.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed font-medium text-[#6E5D57]">
              Our hand-painted {category.title} lessons and interactive storybook activities are
              being prepared for Phase 2!
            </p>
          </>
        )}

        {profileNoticeOpen && (
          <>
            <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#FFD978] bg-[#FFF4DB] p-2">
              <img
                src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/characters/girl_waving.png"
                alt="Learner profile"
                className="h-full w-full object-contain"
              />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#3B2F2F]">
              Learner Profile
            </h3>
            <p className="mt-2 text-sm leading-relaxed font-medium text-[#6E5D57]">
              Firebase Authentication is ready! Student and parent profiles will open in Phase 2.
            </p>
          </>
        )}

        {infoTopic && (
          <>
            <h3 className="font-display text-2xl font-bold text-[#3B2F2F]">
              {INFO_CONTENT[infoTopic].title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed font-medium text-[#6E5D57]">
              {INFO_CONTENT[infoTopic].body}
            </p>
          </>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#F28B55] px-7 py-2.5 font-display text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#E98779]"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
