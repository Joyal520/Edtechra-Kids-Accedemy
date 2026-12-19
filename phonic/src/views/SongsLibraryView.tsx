import React, { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, Music, Play, Sparkles } from 'lucide-react';
import type { AppRoute } from '../components/layout/AppShell';
import { useApp } from '../store/AppContext';
import { SongIllustration } from '../components/songs/SongIllustration';
import { SongKaraokePlayer } from '../components/songs/SongKaraokePlayer';
import { formatTime } from '../components/songs/karaokeSync';
import { PHONICS_SONGS, SONG_CATEGORIES } from '../components/songs/songsData';
import type { PhonicsSong, SongCategoryId } from '../components/songs/songsTypes';

interface SongsLibraryViewProps {
  initialSongId?: string;
  onNavigate: (route: AppRoute) => void;
}

export const SongsLibraryView: React.FC<SongsLibraryViewProps> = ({
  initialSongId,
  onNavigate,
}) => {
  const { activeProfile, recordSongComplete } = useApp();
  const completedSongIds = activeProfile?.songsProgress?.completedSongIds ?? [];

  const [selectedSongId, setSelectedSongId] = useState<string | null>(initialSongId ?? null);
  const [activeCategory, setActiveCategory] = useState<SongCategoryId | 'all'>('all');

  const selectedSong = useMemo(
    () => PHONICS_SONGS.find((s) => s.id === selectedSongId) ?? null,
    [selectedSongId]
  );

  // Only include categories that actually have songs in the library
  const populatedCategories = useMemo(() => {
    const present = new Set(PHONICS_SONGS.map((s) => s.category));
    return SONG_CATEGORIES.filter((cat) => present.has(cat.id));
  }, []);

  const groupedSections = useMemo(() => {
    const catsToShow =
      activeCategory === 'all'
        ? populatedCategories
        : populatedCategories.filter((c) => c.id === activeCategory);

    return catsToShow
      .map((cat) => ({
        category: cat,
        songs: PHONICS_SONGS.filter((s) => s.category === cat.id),
      }))
      .filter((section) => section.songs.length > 0);
  }, [activeCategory, populatedCategories]);

  if (selectedSong) {
    return (
      <SongKaraokePlayer
        song={selectedSong}
        completed={completedSongIds.includes(selectedSong.id)}
        onSongCompleted={(id) => recordSongComplete(id)}
        onBack={() => setSelectedSongId(null)}
      />
    );
  }

  const sungCount = PHONICS_SONGS.filter((s) => completedSongIds.includes(s.id)).length;

  const renderSongCard = (song: PhonicsSong) => {
    const isSung = completedSongIds.includes(song.id);
    return (
      <div
        key={song.id}
        className={`group relative rounded-3xl bg-gradient-to-br ${song.theme.cardBg} border-2 ${song.theme.cardBorder} p-5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between gap-4`}
      >
        <div className="flex items-start gap-4">
          <SongIllustration
            kind={song.theme.illustration}
            size={64}
            className="group-hover:scale-105 transition-transform duration-200"
          />

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${song.theme.badgeBg} ${song.theme.badgeText}`}
              >
                <Sparkles className="w-3 h-3" />
                <span>{song.targetSoundLabel}</span>
              </span>

              {isSung && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Sung</span>
                </span>
              )}
            </div>

            <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#172554] leading-snug">
              {song.title}
            </h3>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 text-slate-700 text-xs font-extrabold border border-white">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>{formatTime(song.durationSec)}</span>
          </span>

          <button
            type="button"
            onClick={() => setSelectedSongId(song.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#172554] hover:bg-[#1e3a8a] active:scale-95 text-white font-display font-extrabold text-sm shadow-sm transition cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Play</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#FFF7ED] via-[#FEF3C7]/60 to-[#E0F2FE] border border-amber-200/70 shadow-sm p-5 sm:p-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white/90 hover:bg-white text-slate-700 font-bold text-sm shadow-xs transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </button>

          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700">
              <Music className="w-3.5 h-3.5" />
              <span>Phonics Songs Library</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#172554]">
              Sing-Along Phonics Studio
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5">
              Pick a song, follow the glowing words, and spot the phonics sounds!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-4 py-2 rounded-full bg-white/90 text-[#172554] font-display text-sm font-extrabold shadow-xs border border-white">
            🎵 {sungCount} / {PHONICS_SONGS.length} Songs Sung
          </span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
            activeCategory === 'all'
              ? 'bg-[#172554] text-white shadow-sm'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
          }`}
        >
          All Songs ({PHONICS_SONGS.length})
        </button>

        {populatedCategories.map((cat) => {
          const count = PHONICS_SONGS.filter((s) => s.category === cat.id).length;
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold border transition cursor-pointer ${
                isSelected
                  ? `${cat.pillBg} ${cat.accentText} ${cat.accentBorder} shadow-xs`
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Song Sections by Phonics Category */}
      <div className="space-y-8">
        {groupedSections.map(({ category, songs }) => (
          <section key={category.id} className="space-y-3.5">
            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold border ${category.pillBg} ${category.accentText} ${category.accentBorder}`}
              >
                <Music className="w-3.5 h-3.5" />
                <span>{category.label}</span>
              </span>
              <span className="text-xs font-bold text-slate-500">
                {songs.length} {songs.length === 1 ? 'song' : 'songs'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {songs.map(renderSongCard)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
