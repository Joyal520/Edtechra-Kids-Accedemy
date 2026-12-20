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
    <div className="min-h-screen bg-[#F1F7FF] pb-20">
      <header className="sticky top-0 z-40 border-b border-[#1261C9]/15 bg-white/95 px-4 py-3 backdrop-blur-md shadow-xs sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackEnglish}
              className="btn-liquid-secondary btn-liquid-sm"
            >
              <ArrowLeft className="h-4 w-4 text-[#1261C9]" />
              <span>English World</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="btn-liquid-outline btn-liquid-sm"
            >
              <Home className="h-4 w-4 text-[#168FE5]" />
              <span className="hidden sm:inline">Homepage</span>
            </button>
          </div>

          <h1 className="font-display text-lg font-extrabold text-[#092B67] sm:text-xl">
            Grammar Explorer
          </h1>

          <div className="w-16 sm:w-24" />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1261C9]/10 px-4 py-1 text-xs font-extrabold tracking-wide text-[#1261C9] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#FFC629]" />
            <span>Sentence Building</span>
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#092B67] sm:text-4xl">
            English Grammar Foundations
          </h2>
          <p className="mt-2 text-base font-medium text-[#4A6082]">
            Explore the building blocks of clear, joyful English sentences.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GRAMMAR_TOPICS.map((topic, index) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className="storybook-card-shadow flex cursor-pointer flex-col items-start rounded-[26px] border border-[#1261C9]/15 bg-white p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#168FE5]/50 hover:shadow-lg"
            >
              <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1261C9] font-display text-sm font-extrabold text-white shadow-xs">
                {index + 1}
              </span>
              <h3 className="font-display text-2xl font-extrabold text-[#092B67]">
                {topic.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-medium text-[#5A6E8C]">
                {topic.summary}
              </p>
              <span className="mt-4 inline-block rounded-full bg-[#F1F7FF] px-3 py-1 text-xs font-extrabold text-[#1261C9]">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#092B67]/45 p-4 backdrop-blur-xs"
          onClick={() => setSelectedTopic(null)}
        >
          <div
            className="storybook-shadow relative w-full max-w-md rounded-[28px] border border-[#1261C9]/20 bg-white p-7 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              aria-label="Close dialog"
              className="btn-liquid-icon absolute top-4 right-4 !h-9 !w-9"
            >
              <X className="h-4 w-4" />
            </button>
            <Sparkles className="mx-auto h-10 w-10 text-[#FFC629]" />
            <h3 className="mt-3 font-display text-2xl font-extrabold text-[#092B67]">
              {selectedTopic.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed font-medium text-[#5A6E8C]">
              {selectedTopic.summary}
            </p>
            <p className="mt-3 text-xs font-bold text-[#168FE5] uppercase">
              Interactive exercises coming in the next stage
            </p>
            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              className="btn-liquid-primary mt-6"
            >
              Back to Grammar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
