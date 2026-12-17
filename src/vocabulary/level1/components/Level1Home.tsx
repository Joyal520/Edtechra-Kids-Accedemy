import { useState } from 'react';
import { BarChart3, CheckCircle2, Layers } from 'lucide-react';
import {
  LEVEL1_COLLECTIONS,
  LEVEL1_UNITS,
  type Level1Collection,
  type Level1Unit,
} from '../../../data/level1Vocabulary';
import { LEVEL1_ACTIVITIES, loadLevel1Progress } from '../progressStore';
import { AudioControlsBar } from './AudioControlsBar';

interface Level1HomeProps {
  onSelectUnit: (unit: Level1Unit) => void;
  onOpenParentView: () => void;
}

export function Level1Home({ onSelectUnit, onOpenParentView }: Level1HomeProps) {
  const [activeCollectionId, setActiveCollectionId] = useState<string>(
    LEVEL1_COLLECTIONS[0].id
  );
  const progress = loadLevel1Progress();

  const totalUnits = LEVEL1_UNITS.length;
  const completedUnitsCount = LEVEL1_UNITS.filter(
    (u) => progress.units[u.id]?.completed
  ).length;
  const overallPct = Math.round((completedUnitsCount / totalUnits) * 100);

  const activeCollection: Level1Collection =
    LEVEL1_COLLECTIONS.find((c) => c.id === activeCollectionId) ?? LEVEL1_COLLECTIONS[0];

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
      {/* Level 1 Header & Overall Progress */}
      <div className="storybook-shadow mb-8 flex flex-col justify-between gap-5 rounded-[30px] border-2 border-[#EADBC8] bg-[#FFF4DB] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD978] bg-[#FFF9EF] px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#5D4622] uppercase">
            <Layers className="h-3.5 w-3.5 text-[#F28B55]" />
            <span>Age 5–6 • Listening-First</span>
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#3B2F2F] sm:text-4xl">
            Level 1 – My First Word World
          </h2>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-3 w-48 overflow-hidden rounded-full bg-[#EADBC8] sm:w-64">
              <div
                className="h-full rounded-full bg-[#76BDB5] transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
            <span className="text-xs font-extrabold text-[#6E5D57]">
              {completedUnitsCount} / {totalUnits} Units
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <AudioControlsBar showReplay={false} />
          <button
            type="button"
            onClick={onOpenParentView}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#EADBC8] bg-[#FFF9EF] px-4 py-2.5 text-sm font-bold text-[#3B2F2F] shadow-xs transition-colors hover:border-[#76BDB5]"
          >
            <BarChart3 className="h-4 w-4 text-[#76BDB5]" />
            <span>Parent Progress</span>
          </button>
        </div>
      </div>

      {/* Three Visually Identifiable Collection Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {LEVEL1_COLLECTIONS.map((col, idx) => {
          const isSelected = col.id === activeCollection.id;
          const doneInCol = col.units.filter((u) => progress.units[u.id]?.completed).length;
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => setActiveCollectionId(col.id)}
              style={{
                backgroundColor: col.bgColor,
                borderColor: isSelected ? '#F28B55' : col.borderColor,
              }}
              className={`storybook-card-shadow flex cursor-pointer items-center gap-4 rounded-[26px] border-3 p-5 text-left transition-all duration-200 hover:-translate-y-1 ${
                isSelected ? 'ring-4 ring-[#FFD978]/50' : ''
              }`}
            >
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/90 p-2 shadow-xs">
                <img
                  src={col.units[0]?.coverImage}
                  alt={col.title}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-extrabold tracking-wider text-[#6E5D57] uppercase">
                  Collection 0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-bold leading-snug text-[#3B2F2F]">
                  {col.title}
                </h3>
                <p className="mt-1 text-xs font-bold text-[#6E5D57]">
                  {doneInCol} / {col.units.length} units complete
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Collection Units Grid */}
      <div className="mt-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#3B2F2F]">
              {activeCollection.title}
            </h3>
            <p className="text-sm font-medium text-[#6E5D57]">{activeCollection.subtitle}</p>
          </div>
          <span className="rounded-full border border-[#EADBC8] bg-[#FFF4DB] px-3.5 py-1 text-xs font-extrabold text-[#6E5D57]">
            {activeCollection.units.length} Units
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {activeCollection.units.map((unit) => {
            const up = progress.units[unit.id];
            const activitiesDone = up?.completedActivityIds.length ?? 0;
            const pct = Math.round((activitiesDone / LEVEL1_ACTIVITIES.length) * 100);

            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => onSelectUnit(unit)}
                style={{ backgroundColor: unit.bgColor, borderColor: unit.accentColor }}
                className="group storybook-card-shadow flex cursor-pointer flex-col items-center rounded-[26px] border-2 p-5 text-center transition-all duration-200 hover:-translate-y-1.5 hover:shadow-lg"
              >
                <div className="relative mb-3 flex h-36 w-full items-center justify-center rounded-2xl bg-white/90 p-3 transition-transform duration-300 group-hover:scale-[1.03]">
                  <img
                    src={unit.coverImage}
                    alt={unit.title}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                  {up?.completed && (
                    <span className="absolute top-2 right-2 rounded-full bg-[#EEF8F4] p-1 text-[#4A8254] shadow-xs">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                  )}
                </div>

                <h4 className="font-display text-xl font-bold text-[#3B2F2F]">
                  {unit.title}
                </h4>

                <div className="mt-3 w-full">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/80">
                    <div
                      className="h-full rounded-full bg-[#76BDB5] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] font-extrabold text-[#6E5D57]">
                    <span>{unit.items.length} words</span>
                    <span>
                      {activitiesDone}/{LEVEL1_ACTIVITIES.length} games
                    </span>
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
