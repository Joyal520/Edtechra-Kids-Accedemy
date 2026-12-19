import { useState } from 'react';
import { Award, BookMarked, CheckCircle2, ImageOff, Star } from 'lucide-react';
import {
  LEVEL2_COLLECTIONS,
  LEVEL2_MISSING_ASSETS,
  LEVEL2_UNITS,
  type Level2Collection,
  type Level2Unit,
} from '../../../data/level2Vocabulary';
import {
  getLevel2Achievements,
  LEVEL2_ACTIVITIES,
  loadLevel2Progress,
} from '../progressStore';
import { AudioControlsBar } from '../../level1/components/AudioControlsBar';

interface Level2HomeProps {
  onSelectUnit: (unit: Level2Unit) => void;
  onOpenNotebook: () => void;
  onOpenMissingAssets: () => void;
}

export function Level2Home({
  onSelectUnit,
  onOpenNotebook,
  onOpenMissingAssets,
}: Level2HomeProps) {
  const [activeColId, setActiveColId] = useState(LEVEL2_COLLECTIONS[0].id);
  const state = loadLevel2Progress();
  const achievements = getLevel2Achievements();

  const totalUnits = LEVEL2_UNITS.length;
  const completedUnits = LEVEL2_UNITS.filter((u) => state.units[u.id]?.completed).length;
  const totalStars = Object.values(state.units).reduce((s, u) => s + u.starsEarned, 0);
  const totalPct = Math.round((completedUnits / totalUnits) * 100);

  const activeCol: Level2Collection =
    LEVEL2_COLLECTIONS.find((c) => c.id === activeColId) ?? LEVEL2_COLLECTIONS[0];

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      {/* Level 2 Header */}
      <div className="storybook-shadow mb-8 flex flex-col justify-between gap-5 rounded-[30px] border-2 border-[#B9DDF0] bg-[#EEF7FC] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#76BDB5] bg-white px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#265147] uppercase">
            Age 7–8 • Meanings & Sentences
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#3B2F2F] sm:text-4xl">
            Level 2 – Exploring My World
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-44 overflow-hidden rounded-full bg-[#DCEBF4]">
                <div
                  className="h-full rounded-full bg-[#76BDB5] transition-all"
                  style={{ width: `${totalPct}%` }}
                />
              </div>
              <span className="text-xs font-extrabold text-[#6E5D57]">
                {completedUnits} / {totalUnits} Units
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF4DB] px-3 py-1 text-xs font-extrabold text-[#5D4622]">
              <Star className="h-3.5 w-3.5 fill-[#FFD978] text-[#D49B22]" />
              <span>{totalStars} Stars</span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <AudioControlsBar showReplay={false} />
          <button
            type="button"
            onClick={onOpenNotebook}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#FFD978] bg-[#FFF4DB] px-4 py-2 text-xs font-extrabold text-[#3B2F2F] hover:bg-[#FFD978]/30"
          >
            <BookMarked className="h-4 w-4 text-[#F28B55]" />
            <span>Notebook</span>
          </button>
          <button
            type="button"
            onClick={onOpenMissingAssets}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EADBC8] bg-white px-3.5 py-2 text-xs font-extrabold text-[#6E5D57] hover:border-[#F28B55]"
          >
            <ImageOff className="h-4 w-4 text-[#E98779]" />
            <span>Missing ({LEVEL2_MISSING_ASSETS.length})</span>
          </button>
        </div>
      </div>

      {/* Achievement Badges Row */}
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {achievements.map((a) => (
          <div
            key={a.id}
            className={`flex items-center gap-3 rounded-2xl border-2 p-3 ${
              a.unlocked
                ? 'border-[#FFD978] bg-[#FFF4DB]'
                : 'border-[#EADBC8] bg-white/60 opacity-65'
            }`}
          >
            <Award
              className={`h-7 w-7 shrink-0 ${
                a.unlocked ? 'text-[#F28B55]' : 'text-[#B5A79E]'
              }`}
            />
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-bold text-[#3B2F2F]">
                {a.title}
              </div>
              <div className="truncate text-[11px] font-semibold text-[#6E5D57]">
                {a.description}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Three Master Collections */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {LEVEL2_COLLECTIONS.map((col, idx) => {
          const isSelected = col.id === activeCol.id;
          const doneInCol = col.units.filter((u) => state.units[u.id]?.completed).length;
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => setActiveColId(col.id)}
              style={{
                backgroundColor: col.bgColor,
                borderColor: isSelected ? '#F28B55' : col.borderColor,
              }}
              className={`storybook-card-shadow flex cursor-pointer items-center gap-4 rounded-[26px] border-3 p-5 text-left transition-all hover:-translate-y-1 ${
                isSelected ? 'ring-4 ring-[#FFD978]/50' : ''
              }`}
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2">
                {col.units[0]?.coverImage ? (
                  <img
                    src={col.units[0].coverImage}
                    alt={col.title}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <ImageOff className="h-6 w-6 text-[#8B776D]/50" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-extrabold tracking-wider text-[#6E5D57] uppercase">
                  Collection 0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-bold leading-snug text-[#3B2F2F]">
                  {col.title}
                </h3>
                <p className="text-xs font-bold text-[#6E5D57]">
                  {doneInCol} / {col.units.length} units complete
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Units Grid */}
      <div className="mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#3B2F2F]">
              {activeCol.title}
            </h3>
            <p className="text-sm font-medium text-[#6E5D57]">{activeCol.subtitle}</p>
          </div>
          <span className="rounded-full border border-[#EADBC8] bg-[#FFF4DB] px-3.5 py-1 text-xs font-extrabold text-[#6E5D57]">
            {activeCol.units.length} Units
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {activeCol.units.map((unit) => {
            const up = state.units[unit.id];
            const doneCount = up?.completedActivityIds.length ?? 0;
            const pct = Math.round((doneCount / LEVEL2_ACTIVITIES.length) * 100);
            const missingCount = unit.items.length - unit.availableCount;

            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onSelectUnit(unit)}
                style={{ backgroundColor: unit.bgColor, borderColor: unit.accentColor }}
                className="group storybook-card-shadow flex cursor-pointer flex-col items-center rounded-[26px] border-2 p-5 text-center transition-all hover:-translate-y-1.5 hover:shadow-lg"
              >
                <div className="relative mb-3 flex h-36 w-full items-center justify-center rounded-2xl bg-white/90 p-3">
                  {unit.coverImage ? (
                    <img
                      src={unit.coverImage}
                      alt={unit.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-[#8B776D]">
                      <ImageOff className="h-8 w-8 opacity-50" />
                      <span className="text-[11px] font-bold">Images awaiting upload</span>
                    </div>
                  )}
                  {unit.pilot && (
                    <span className="absolute top-2 left-2 rounded-full bg-[#FFD978] px-2 py-0.5 text-[10px] font-extrabold text-[#5D4622] uppercase">
                      Pilot
                    </span>
                  )}
                  {up?.completed && (
                    <span className="absolute top-2 right-2 rounded-full bg-[#EEF8F4] p-1 text-[#4A8254]">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                  )}
                </div>

                <h4 className="font-display text-xl font-bold text-[#3B2F2F]">{unit.title}</h4>
                <p className="mt-1 text-[11px] font-bold text-[#6E5D57]">
                  {unit.availableCount}/{unit.items.length} images
                  {missingCount > 0 ? ` • ${missingCount} missing` : ''}
                </p>

                <div className="mt-3 w-full">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/80">
                    <div
                      className="h-full rounded-full bg-[#76BDB5]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-[11px] font-extrabold text-[#6E5D57]">
                    <span>
                      {doneCount}/{LEVEL2_ACTIVITIES.length} activities
                    </span>
                    {up?.starsEarned ? (
                      <span className="text-[#D49B22]">★ {up.starsEarned}</span>
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
