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
    body: 'Have questions about EdTechra Kids Academy? Our team is preparing new learning modules and family features. Reach out to hello@edtechra.academy for inquiries.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'We are committed to a safe, calm, and child-friendly digital space. Student profiles and learning data are kept private under strict parent and teacher access controls.',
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#092B67]/45 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="storybook-shadow relative w-full max-w-md rounded-[28px] border border-[#1261C9]/20 bg-white p-6 text-center sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="btn-liquid-icon absolute top-4 right-4 !h-9 !w-9"
        >
          <X className="h-4 w-4" />
        </button>

        {category && (
          <>
            <div className="mx-auto mb-4 flex h-36 w-36 items-center justify-center rounded-3xl bg-[#F1F7FF] p-3">
              <img
                src={category.imageRef}
                alt={category.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#FFC629]/25 px-3 py-1 text-xs font-extrabold text-[#092B67] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#D99B00]" />
              <span>Coming Soon</span>
            </div>
            <h3 className="font-display text-2xl font-extrabold text-[#092B67]">
              {category.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed font-medium text-[#5A6E8C]">
              Our {category.title} lessons and interactive activities are coming soon!
            </p>
          </>
        )}

        {profileNoticeOpen && (
          <>
            <div className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#FFC629] bg-[#F1F7FF] p-2">
              <img
                src="https://pub-5b308f0d53ca4cf3bf3ad3630d2b86d5.r2.dev/edtechra-kids/images/characters/girl_waving.png"
                alt="Learner profile"
                className="h-full w-full object-contain"
              />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-[#092B67]">
              Learner Profile
            </h3>
            <p className="mt-2 text-sm leading-relaxed font-medium text-[#5A6E8C]">
              Open Settings → My Profile to customize your name and avatar.
            </p>
          </>
        )}

        {infoTopic && (
          <>
            <h3 className="font-display text-2xl font-extrabold text-[#092B67]">
              {INFO_CONTENT[infoTopic].title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed font-medium text-[#5A6E8C]">
              {INFO_CONTENT[infoTopic].body}
            </p>
          </>
        )}

        <button
          type="button"
          onClick={onClose}
          className="btn-liquid-primary mt-6"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
