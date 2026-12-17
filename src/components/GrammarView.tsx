import { useState } from 'react';
import { ArrowLeft, Home, Sparkles, X } from 'lucide-react';
import { GRAMMAR_TOPICS, type GrammarTopic } from '../data/englishData';

interface GrammarViewProps {
  onBackEnglish: () => void;
  onBackHome: () => void;
}

export function GrammarView({ onBackEnglish, onBackHome }: GrammarViewProps) {
  const [selectedTopic, setSelectedTopic] = useState<GrammarTopic | null>(null);

  return (
    <div className="min-h-screen bg-[#FFF9EF] pb-20">
      <header className="sticky top-0 z-40 border-b border-[#EADBC8] bg-[#FFF9EF]/95 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackEnglish}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-3.5 py-1.5 text-sm font-bold text-[#3B2F2F] transition-colors hover:border-[#FFD978]"
            >
              <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
              <span>English World</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EADBC8] bg-[#FFF9EF] px-3 py-1.5 text-sm font-bold text-[#6E5D57] transition-colors hover:bg-[#FFF4DB]"
            >
              <Home className="h-4 w-4 text-[#76BDB5]" />
              <span className="hidden sm:inline">Homepage</span>
            </button>
          </div>

          <h1 className="font-display text-lg font-bold text-[#3B2F2F] sm:text-xl">
            Grammar Garden
          </h1>

          <div className="w-16 sm:w-24" />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9CBEF] bg-[#F5F0FB] px-4 py-1 text-xs font-extrabold tracking-wide text-[#463663] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#F28B55]" />
            <span>Sentence Building</span>
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#3B2F2F] sm:text-4xl">
            English Grammar Foundations
          </h2>
          <p className="mt-2 text-base font-medium text-[#6E5D57]">
            Explore the building blocks of clear, joyful English sentences.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GRAMMAR_TOPICS.map((topic, index) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`storybook-card-shadow flex cursor-pointer flex-col items-start rounded-[26px] border-2 p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${topic.accentBg} ${topic.borderColor}`}
            >
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF9EF] font-display text-sm font-bold text-[#3B2F2F] shadow-xs">
                {index + 1}
              </span>
              <h3 className="font-display text-2xl font-bold text-[#3B2F2F]">
                {topic.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-medium text-[#6E5D57]">
                {topic.summary}
              </p>
              <span className="mt-4 inline-block rounded-full bg-[#FFF9EF] px-3 py-1 text-xs font-extrabold text-[#6E5D57]">
                Interactive Lesson Coming Soon
              </span>
            </button>
          ))}
        </div>
      </main>

      {selectedTopic && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2F2F]/35 p-4 backdrop-blur-xs"
          onClick={() => setSelectedTopic(null)}
        >
          <div
            className="storybook-shadow relative w-full max-w-md rounded-[28px] border-2 border-[#D9CBEF] bg-[#FFF9EF] p-7 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              aria-label="Close dialog"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FFF4DB] text-[#6E5D57]"
            >
              <X className="h-5 w-5" />
            </button>
            <Sparkles className="mx-auto h-10 w-10 text-[#F28B55]" />
            <h3 className="mt-3 font-display text-2xl font-bold text-[#3B2F2F]">
              {selectedTopic.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed font-medium text-[#6E5D57]">
              {selectedTopic.summary}
            </p>
            <p className="mt-3 text-xs font-bold text-[#76BDB5] uppercase">
              Interactive exercises coming in the next stage
            </p>
            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              className="mt-6 inline-flex cursor-pointer rounded-full bg-[#F28B55] px-7 py-2.5 font-display text-base font-semibold text-white hover:bg-[#E98779]"
            >
              Back to Grammar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
