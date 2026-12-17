import { useState } from 'react';
import { ArrowLeft, Home, Volume2, Sparkles, Lock } from 'lucide-react';
import { VOCABULARY_TOPICS, type VocabTopic } from '../data/vocabularyData';

interface VocabularyViewProps {
  onBackEnglish: () => void;
  onBackHome: () => void;
}

export function VocabularyView({ onBackEnglish, onBackHome }: VocabularyViewProps) {
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(1);
  const [activeTopic, setActiveTopic] = useState<VocabTopic | null>(null);
  const [spokenWordId, setSpokenWordId] = useState<string | null>(null);

  const speakWord = (id: string, word: string) => {
    setSpokenWordId(id);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.rate = 0.88;
      utterance.pitch = 1.05;
      window.speechSynthesis.speak(utterance);
    }
    window.setTimeout(() => {
      setSpokenWordId((prev) => (prev === id ? null : prev));
    }, 1100);
  };

  return (
    <div className="min-h-screen bg-[#FFF9EF] pb-20">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#EADBC8] bg-[#FFF9EF]/95 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (activeTopic) {
                  setActiveTopic(null);
                } else {
                  onBackEnglish();
                }
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#EADBC8] bg-[#FFF4DB] px-3.5 py-1.5 text-sm font-bold text-[#3B2F2F] transition-colors hover:border-[#FFD978]"
            >
              <ArrowLeft className="h-4 w-4 text-[#F28B55]" />
              <span>{activeTopic ? 'All Topics' : 'English World'}</span>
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
            {activeTopic ? activeTopic.title : 'Picture Vocabulary'}
          </h1>

          <div className="w-16 sm:w-24" />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        {!activeTopic ? (
          <>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold text-[#3B2F2F] sm:text-4xl">
                Picture Vocabulary
              </h2>
              <p className="mt-2 text-base font-medium text-[#6E5D57]">
                Explore everyday words organized into age-appropriate learning levels.
              </p>

              {/* Level Selector Tabs */}
              <div className="mt-6 inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#EADBC8] bg-[#FFF4DB] p-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedLevel(1)}
                  className={`cursor-pointer rounded-full px-5 py-2 text-sm font-extrabold transition-all ${
                    selectedLevel === 1
                      ? 'bg-[#F28B55] text-white shadow-sm'
                      : 'text-[#6E5D57] hover:text-[#3B2F2F]'
                  }`}
                >
                  Level 1 (Ages 4–6)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLevel(2)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-sm font-extrabold transition-all ${
                    selectedLevel === 2
                      ? 'bg-[#76BDB5] text-white shadow-sm'
                      : 'text-[#6E5D57] hover:text-[#3B2F2F]'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Level 2 (Ages 6–8)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLevel(3)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-5 py-2 text-sm font-extrabold transition-all ${
                    selectedLevel === 3
                      ? 'bg-[#76BDB5] text-white shadow-sm'
                      : 'text-[#6E5D57] hover:text-[#3B2F2F]'
                  }`}
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Level 3 (Ages 8–10)</span>
                </button>
              </div>
            </div>

            {selectedLevel === 1 ? (
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {VOCABULARY_TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setActiveTopic(topic)}
                    style={{ backgroundColor: topic.bgColor, borderColor: topic.accentColor }}
                    className="group storybook-card-shadow flex cursor-pointer flex-col items-center rounded-[26px] border-2 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-3 flex h-32 w-32 items-center justify-center rounded-2xl bg-[#FFF9EF]/80 p-3 transition-transform duration-300 group-hover:scale-105">
                      <img
                        src={topic.items[0]?.image}
                        alt={topic.title}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#3B2F2F]">
                      {topic.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#6E5D57]">
                      {topic.description}
                    </p>
                    <span className="mt-3 inline-block rounded-full bg-[#FFF9EF] px-3 py-1 text-xs font-extrabold text-[#3B2F2F]">
                      {topic.items.length} Words
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="mx-auto mt-12 max-w-lg rounded-[28px] border-2 border-[#B9DED1] bg-[#EEF8F4] p-8 text-center">
                <Sparkles className="mx-auto h-10 w-10 text-[#76BDB5]" />
                <h3 className="mt-3 font-display text-2xl font-bold text-[#3B2F2F]">
                  Level {selectedLevel} Coming Soon
                </h3>
                <p className="mt-2 text-sm font-medium text-[#6E5D57]">
                  Level {selectedLevel} picture words, action verbs, and nature sets are being
                  prepared. Explore all 12 topics in Level 1 right now!
                </p>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="mb-8 text-center">
              <p className="text-sm font-bold tracking-wide text-[#76BDB5] uppercase">
                Level 1 • {activeTopic.items.length} Picture Words
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#3B2F2F]">
                {activeTopic.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#6E5D57]">
                Tap any card to hear the word!
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {activeTopic.items.map((item) => {
                const isSpeaking = spokenWordId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => speakWord(item.id, item.word)}
                    className={`storybook-card-shadow flex cursor-pointer flex-col items-center rounded-[24px] border-2 p-4 text-center transition-all duration-200 hover:-translate-y-1 ${
                      isSpeaking
                        ? 'border-[#F28B55] bg-[#FFF4DB] scale-[1.03]'
                        : 'border-[#EADBC8] bg-white/85 hover:border-[#FFD978]'
                    }`}
                  >
                    <div className="mb-3 flex h-28 w-full items-center justify-center rounded-2xl bg-[#FFF9EF] p-2">
                      <img
                        src={item.image}
                        alt={item.word}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-display text-base font-bold text-[#3B2F2F] sm:text-lg">
                        {item.word}
                      </span>
                      <Volume2
                        className={`h-4 w-4 ${
                          isSpeaking ? 'text-[#F28B55]' : 'text-[#76BDB5]'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
