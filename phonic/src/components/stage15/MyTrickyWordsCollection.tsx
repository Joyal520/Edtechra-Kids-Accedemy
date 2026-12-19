import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, Clock, Flame, Search, Volume2, X } from 'lucide-react';
import { audioEngine } from '../../audio/audioEngine';
import {
  isWordDueForRevision,
  useApp,
  type Stage15WordRevisionRecord,
} from '../../store/AppContext';
import {
  STAGE15_COLLECTION_300,
  type TrickyWordCollectionEntry,
} from './stage15Collection300';

type CollectionTab = 'all' | 'learning' | 'practice' | 'mastered' | 'daily';

export const MyTrickyWordsCollection: React.FC<{
  onBack: () => void;
}> = ({ onBack }) => {
  const { activeProfile, recordStage15WordRevision } = useApp();
  const [tab, setTab] = useState<CollectionTab>('all');
  const [query, setQuery] = useState('');
  const [activeEntry, setActiveEntry] = useState<TrickyWordCollectionEntry | null>(null);

  const records: Record<string, Stage15WordRevisionRecord> =
    activeProfile?.stage15Progress?.wordRevisions ?? {};

  const nowMs = Date.now();

  const filtered = useMemo(() => {
    const cleanQ = query.trim().toUpperCase();
    return STAGE15_COLLECTION_300.filter((entry) => {
      if (cleanQ && !entry.word.includes(cleanQ)) return false;
      const rec = records[entry.word];
      if (tab === 'all') return true;
      if (tab === 'learning') return rec && rec.status === 'learning';
      if (tab === 'practice') return rec && rec.status === 'need-practice';
      if (tab === 'mastered') return rec && rec.status === 'mastered';
      if (tab === 'daily') return isWordDueForRevision(rec, nowMs);
      return true;
    });
  }, [tab, query, records, nowMs]);

  const counts = useMemo(() => {
    let learning = 0;
    let practice = 0;
    let mastered = 0;
    let daily = 0;
    for (const entry of STAGE15_COLLECTION_300) {
      const rec = records[entry.word];
      if (rec?.status === 'learning') learning += 1;
      if (rec?.status === 'need-practice') practice += 1;
      if (rec?.status === 'mastered') mastered += 1;
      if (isWordDueForRevision(rec, nowMs)) daily += 1;
    }
    return { all: STAGE15_COLLECTION_300.length, learning, practice, mastered, daily };
  }, [records, nowMs]);

  const tabs: { id: CollectionTab; label: string; count: number }[] = [
    { id: 'all', label: 'All Words', count: counts.all },
    { id: 'learning', label: 'Learning', count: counts.learning },
    { id: 'practice', label: 'Need More Practice', count: counts.practice },
    { id: 'mastered', label: 'Mastered', count: counts.mastered },
    { id: 'daily', label: 'Daily Revision', count: counts.daily },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-50 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Stage 15</span>
        </button>
        <span className="px-4 py-1.5 rounded-full bg-rose-100 text-rose-800 font-extrabold text-xs uppercase tracking-wider">
          300-Word High-Frequency Collection
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-slate-200/80 shadow-sm p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              MY TRICKY WORDS
            </h1>
            <p className="text-xs sm:text-sm font-bold text-slate-600">
              Tap any word to hear it, spot its tricky part, and practise on your spaced revision schedule.
            </p>
          </div>
          <div className="relative w-full sm:w-56">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 300 words..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm font-bold outline-none focus:border-rose-400"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold transition ${
                tab === t.id
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <span>{t.label}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-black/10 text-[10px]">
                {t.count}
              </span>
            </button>
          ))}
        </div>

        {/* Word Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-slate-500 font-bold text-sm">
            No words in this section yet. Practise Stage 15 levels to fill this list!
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
            {filtered.map((entry) => {
              const rec = records[entry.word];
              const status = rec?.status ?? 'new';
              return (
                <div
                  key={entry.word}
                  className={`rounded-2xl border-2 p-3 flex flex-col justify-between gap-2 transition ${
                    status === 'mastered'
                      ? 'border-emerald-200 bg-emerald-50/60'
                      : status === 'need-practice'
                        ? 'border-amber-300 bg-amber-50/70'
                        : 'border-slate-200 bg-white hover:border-rose-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveEntry(entry);
                      audioEngine.speakWordAsset(entry.audioUrl, entry.word);
                    }}
                    className="text-left space-y-1"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-lg font-extrabold text-slate-900">
                        {entry.word}
                      </span>
                      {status === 'mastered' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : status === 'need-practice' ? (
                        <Flame className="w-4 h-4 text-amber-600 shrink-0" />
                      ) : status === 'learning' ? (
                        <Clock className="w-4 h-4 text-sky-600 shrink-0" />
                      ) : (
                        <BookOpen className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                      )}
                    </div>
                    {entry.trickyPart && (
                      <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                        Tricky: {entry.trickyPart}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => audioEngine.speakWordAsset(entry.audioUrl, entry.word)}
                    className="inline-flex items-center justify-center gap-1 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 text-slate-700 text-[11px] font-bold"
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>Hear</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Word Learning Modal */}
      {activeEntry && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-3xl bg-white p-6 space-y-4 shadow-2xl text-center relative">
            <button
              type="button"
              onClick={() => setActiveEntry(null)}
              aria-label="Close"
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-extrabold uppercase">
              Group {activeEntry.group} · {activeEntry.classification.replace(/-/g, ' ')}
            </span>
            <div className="font-display text-4xl font-extrabold text-slate-900">
              {activeEntry.word}
            </div>
            <p className="text-sm font-bold text-slate-600">{activeEntry.note}</p>
            <button
              type="button"
              onClick={() => audioEngine.speakWordAsset(activeEntry.audioUrl, activeEntry.word)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-sky-600 text-white font-extrabold text-sm"
            >
              <Volume2 className="w-4 h-4" />
              <span>Play Audio</span>
            </button>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  recordStage15WordRevision(activeEntry.word, false);
                  setActiveEntry(null);
                }}
                className="py-2.5 px-3 rounded-xl bg-amber-100 text-amber-900 font-extrabold text-xs hover:bg-amber-200"
              >
                Need More Practice
              </button>
              <button
                type="button"
                onClick={() => {
                  recordStage15WordRevision(activeEntry.word, true);
                  setActiveEntry(null);
                }}
                className="py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-extrabold text-xs hover:bg-emerald-700"
              >
                I Know This Word!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
