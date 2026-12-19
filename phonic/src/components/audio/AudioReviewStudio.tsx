import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Download,
  Play,
  RefreshCw,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  audioEngine,
  type ManifestAudioItem,
  type PhonicsAudioManifest,
} from '../../audio/audioEngine';
import type { AudioReviewStatus, PhonicsAudioCategory } from '../../audio/phonemeDictionary';
import { PrimaryButton, SecondaryButton } from '../ui';

const REVIEW_STORAGE_KEY = 'edtechra_audio_review_status_v1';

const CATEGORY_TABS: { id: 'all' | PhonicsAudioCategory; label: string }[] = [
  { id: 'pure-phonemes', label: 'Pure Phonemes' },
  { id: 'letter-names', label: 'Letter Names' },
  { id: 'words', label: 'Words' },
  { id: 'blending', label: 'Blending' },
  { id: 'segmentation', label: 'Segmentation' },
  { id: 'instructions', label: 'Instructions' },
  { id: 'stories', label: 'Stories' },
  { id: 'all', label: 'All Assets' },
];

const STATUS_FILTERS: ('ALL' | AudioReviewStatus)[] = [
  'ALL',
  'REVIEW REQUIRED',
  'GENERATED',
  'APPROVED',
  'REJECTED',
  'NOT GENERATED',
];

function statusPillClass(st: AudioReviewStatus) {
  switch (st) {
    case 'APPROVED':
      return 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]';
    case 'REJECTED':
      return 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]';
    case 'REVIEW REQUIRED':
      return 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]';
    case 'GENERATED':
      return 'border-[#CBD5E1] bg-[#F8FAFC] text-[#2B5B84]';
    default:
      return 'border-[#E2DDD5] bg-[#F3EFE9] text-[#475569]';
  }
}

export const AudioReviewStudio: React.FC = () => {
  const [manifest, setManifest] = useState<PhonicsAudioManifest | null>(() =>
    audioEngine.getManifestSync()
  );
  const [category, setCategory] = useState<'all' | PhonicsAudioCategory>('pure-phonemes');
  const [statusFilter, setStatusFilter] = useState<'ALL' | AudioReviewStatus>('ALL');
  const [query, setQuery] = useState('');
  const [speed, setSpeed] = useState<number>(1.0);
  const [selectedId, setSelectedId] = useState<string>('pure-phonemes:s');
  const [copiedCmd, setCopiedCmd] = useState(false);

  const [statusOverrides, setStatusOverrides] = useState<Record<string, AudioReviewStatus>>(() => {
    try {
      const raw = localStorage.getItem(REVIEW_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, AudioReviewStatus>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    audioEngine.loadManifest().then((m) => {
      if (m) setManifest(m);
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEW_STORAGE_KEY, JSON.stringify(statusOverrides));
    } catch {
      // ignore storage quota errors
    }
  }, [statusOverrides]);

  const allItems = useMemo(() => {
    const raw = manifest?.items ? Object.values(manifest.items) : [];
    return raw.map((it) => ({
      ...it,
      status: statusOverrides[it.id] ?? it.status,
    }));
  }, [manifest, statusOverrides]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((it) => {
      if (category !== 'all' && it.category !== category) return false;
      if (statusFilter !== 'ALL' && it.status !== statusFilter) return false;
      if (
        q &&
        !it.label.toLowerCase().includes(q) &&
        !it.slug.toLowerCase().includes(q) &&
        !(it.phoneme ?? '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [allItems, category, statusFilter, query]);

  const selectedItem: ManifestAudioItem | undefined =
    allItems.find((it) => it.id === selectedId) ?? filtered[0] ?? allItems[0];

  const setReviewStatus = (id: string, next: AudioReviewStatus) => {
    setStatusOverrides((prev) => ({ ...prev, [id]: next }));
  };

  const regenCmd = selectedItem
    ? `$env:HF_HUB_OFFLINE="1"; C:\\Users\\hecsb\\kokoro\\venv\\Scripts\\python.exe -u scripts\\audio\\generate_phonics_audio.py --only ${selectedItem.slug} --voice bf_emma --force`
    : '';

  const handleExportManifest = () => {
    if (!manifest) return;
    const mergedItems: Record<string, ManifestAudioItem> = {};
    for (const [k, val] of Object.entries(manifest.items)) {
      mergedItems[k] = { ...val, status: statusOverrides[k] ?? val.status };
    }
    const blob = new Blob([JSON.stringify({ ...manifest, items: mergedItems }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'manifest-reviewed.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const summaryCounts = useMemo(() => {
    const counts: Record<AudioReviewStatus, number> = {
      'NOT GENERATED': 0,
      GENERATED: 0,
      'REVIEW REQUIRED': 0,
      APPROVED: 0,
      REJECTED: 0,
    };
    for (const it of allItems) {
      counts[it.status] = (counts[it.status] ?? 0) + 1;
    }
    return counts;
  }, [allItems]);

  return (
    <div className="space-y-5">
      {/* Studio Header & Status Summary */}
      <div className="rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#0F766E]">
              Kokoro-82M British English Audio Pipeline
            </div>
            <h2 className="mt-0.5 font-display text-xl font-bold text-[#14213D]">
              Phoneme &amp; Audio QA Review Studio
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
              Voice: <strong>{manifest?.selectedVoice ?? 'bf_emma'}</strong> ({manifest?.language ?? 'en-GB'}) •
              Pure phonemes: <strong>Phonics sounds: Phonicademy (phonicademy.com)</strong> •
              Isolated phonemes require explicit human approval before production sign-off.
            </p>
          </div>
          <SecondaryButton size="sm" onClick={handleExportManifest}>
            <Download className="h-3.5 w-3.5" /> Export Reviewed Manifest
          </SecondaryButton>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          {(
            ['REVIEW REQUIRED', 'GENERATED', 'APPROVED', 'REJECTED', 'NOT GENERATED'] as AudioReviewStatus[]
          ).map((st) => (
            <div key={st} className={`rounded-xl border px-3 py-2 ${statusPillClass(st)}`}>
              <div className="font-display text-lg font-bold">{summaryCounts[st]}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider">{st}</div>
            </div>
          ))}
        </div>

        {/* British Voice A/B Comparison */}
        {manifest?.voiceCompare && (
          <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3.5 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#475569]">
              British Voice Comparison Benchmark (`bf_emma` vs `bm_daniel`)
            </div>
            <div className="flex flex-wrap gap-2">
              {Object.keys(manifest.voiceCompare.bf_emma ?? {}).map((sampleKey) => (
                <div
                  key={sampleKey}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DDD5] bg-white px-2.5 py-1.5 text-xs"
                >
                  <span className="font-phonics font-bold text-[#14213D]">{sampleKey}:</span>
                  <button
                    type="button"
                    onClick={() =>
                      audioEngine.playAssetUrl(manifest.voiceCompare!.bf_emma[sampleKey], {
                        playbackRate: speed,
                      })
                    }
                    className="rounded-md bg-[#F0FDFA] px-2 py-0.5 font-semibold text-[#0F766E] hover:bg-[#CCFBF1]"
                  >
                    Emma
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      audioEngine.playAssetUrl(manifest.voiceCompare!.bm_daniel[sampleKey], {
                        playbackRate: speed,
                      })
                    }
                    className="rounded-md bg-[#EFF6FF] px-2 py-0.5 font-semibold text-[#2B5B84] hover:bg-[#DBEAFE]"
                  >
                    Daniel
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCategory(t.id)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                category === t.id
                  ? 'border-[#0F766E] bg-[#0F766E] text-white'
                  : 'border-[#E2DDD5] bg-white text-[#475569] hover:border-[#0F766E]/60'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'ALL' | AudioReviewStatus)}
            aria-label="Filter by review status"
            className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#14213D]"
          >
            {STATUS_FILTERS.map((s) => (
              <option key={s} value={s}>
                Status: {s}
              </option>
            ))}
          </select>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search grapheme or word..."
            className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#14213D]"
          />
        </div>
      </div>

      {/* Master-Detail Studio Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl border border-[#E2DDD5] bg-white p-3 max-h-[420px] overflow-y-auto space-y-1.5">
          {filtered.length === 0 ? (
            <p className="p-4 text-xs text-[#475569]">No matching audio assets found.</p>
          ) : (
            filtered.map((item) => {
              const active = selectedItem?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition ${
                    active
                      ? 'border-[#0F766E] bg-[#F0FDFA]'
                      : 'border-transparent hover:bg-[#FAF8F5]'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-phonics text-base font-bold text-[#14213D]">
                      {item.label}
                    </span>
                    {item.phoneme && (
                      <span className="ml-2 text-xs font-medium text-[#475569]">
                        {item.phoneme}
                      </span>
                    )}
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusPillClass(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-4">
          {selectedItem ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2DDD5] pb-3">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                    {selectedItem.category} • {selectedItem.voice}
                  </div>
                  <h3 className="font-phonics text-3xl font-bold text-[#14213D] mt-0.5">
                    {selectedItem.label}{' '}
                    {selectedItem.phoneme && (
                      <span className="text-lg font-medium text-[#475569]">
                        ({selectedItem.phoneme})
                      </span>
                    )}
                  </h3>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-bold ${statusPillClass(
                    selectedItem.status
                  )}`}
                >
                  {selectedItem.status}
                </span>
              </div>

              {(selectedItem.articulationCue || selectedItem.description || selectedItem.spokenPrompt) && (
                <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3.5 space-y-1.5 text-xs">
                  {selectedItem.description && (
                    <div>
                      <span className="font-bold text-[#14213D]">Phonetic Description: </span>
                      <span className="text-[#475569]">{selectedItem.description}</span>
                    </div>
                  )}
                  {selectedItem.articulationCue && (
                    <div>
                      <span className="font-bold text-[#0F766E]">Articulation Cue: </span>
                      <span className="text-[#14213D]">{selectedItem.articulationCue}</span>
                    </div>
                  )}
                  {selectedItem.kokoroIpa && (
                    <div>
                      <span className="font-bold text-[#475569]">Kokoro en-GB IPA Token: </span>
                      <code className="rounded bg-white px-1.5 py-0.5 border border-[#E2DDD5]">
                        {selectedItem.kokoroIpa}
                      </code>
                    </div>
                  )}
                  {selectedItem.spokenPrompt && (
                    <div>
                      <span className="font-bold text-[#475569]">Spoken Script: </span>
                      <span className="text-[#14213D]">&ldquo;{selectedItem.spokenPrompt}&rdquo;</span>
                    </div>
                  )}
                </div>
              )}

              {/* Playback Controls */}
              <div className="flex flex-wrap items-center gap-2.5">
                <PrimaryButton
                  onClick={() =>
                    audioEngine.playAssetUrl(selectedItem.url, {
                      playbackRate: speed,
                      label: selectedItem.label,
                    })
                  }
                >
                  <Play className="h-4 w-4" /> Play Asset
                </PrimaryButton>
                <SecondaryButton
                  onClick={() =>
                    audioEngine.playAssetUrl(selectedItem.url, {
                      playbackRate: speed,
                      label: selectedItem.label,
                    })
                  }
                >
                  <RotateCcw className="h-4 w-4" /> Replay
                </SecondaryButton>
                <div className="flex items-center gap-1 rounded-xl border border-[#CBD5E1] px-2.5 py-1.5 text-xs font-semibold text-[#475569]">
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>Speed:</span>
                  {[0.7, 0.85, 1.0].map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSpeed(sp)}
                      className={`rounded-md px-2 py-0.5 ${
                        speed === sp ? 'bg-[#0F766E] text-white' : 'hover:bg-[#F3EFE9]'
                      }`}
                    >
                      {sp}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Approve / Reject Actions */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setReviewStatus(selectedItem.id, 'APPROVED')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#15803D] bg-[#F0FDF4] px-4 py-2 text-xs font-bold text-[#15803D] hover:bg-[#DCFCE7]"
                >
                  <CheckCircle2 className="h-4 w-4" /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => setReviewStatus(selectedItem.id, 'REJECTED')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#B91C1C] bg-[#FEF2F2] px-4 py-2 text-xs font-bold text-[#B91C1C] hover:bg-[#FEE2E2]"
                >
                  <XCircle className="h-4 w-4" /> Reject
                </button>
                <button
                  type="button"
                  onClick={() => setReviewStatus(selectedItem.id, 'REVIEW REQUIRED')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#B45309] bg-[#FFFBEB] px-4 py-2 text-xs font-bold text-[#B45309]"
                >
                  <RefreshCw className="h-4 w-4" /> Mark Review Required
                </button>
              </div>

              {/* Offline Regenerate CLI Helper */}
              <div className="rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] p-3 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#475569]">
                  <span>Regenerate with Offline Kokoro CLI:</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(regenCmd);
                      setCopiedCmd(true);
                      setTimeout(() => setCopiedCmd(false), 1800);
                    }}
                    className="inline-flex items-center gap-1 text-[#0F766E] hover:underline"
                  >
                    <Copy className="h-3 w-3" /> {copiedCmd ? 'Copied!' : 'Copy Command'}
                  </button>
                </div>
                <code className="block overflow-x-auto whitespace-nowrap rounded-lg bg-white border border-[#E2DDD5] px-2.5 py-1.5 text-[11px] text-[#14213D]">
                  {regenCmd}
                </code>
              </div>
            </>
          ) : (
            <p className="text-sm text-[#475569]">Select an audio asset from the list to inspect and review.</p>
          )}
        </div>
      </div>
    </div>
  );
};
