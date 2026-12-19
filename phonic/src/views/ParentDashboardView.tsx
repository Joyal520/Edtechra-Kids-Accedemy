import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Lock,
  RotateCcw,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { PrimaryButton, ProgressBar, SecondaryButton } from '../components/ui';
import { AudioReviewStudio } from '../components/audio/AudioReviewStudio';
import { STAGES } from '../curriculum';
import { getDetectedConfusions, getSpacedRepetitionQueue } from '../adaptive/adaptiveEngine';
import { useApp } from '../store/AppContext';
import type { AppRoute } from '../components/layout/AppShell';

interface ParentDashboardViewProps {
  onNavigate: (r: AppRoute) => void;
}

export const ParentDashboardView: React.FC<ParentDashboardViewProps> = ({ onNavigate }) => {
  const { activeProfile, settings, toggleSetting, resetActiveProfileProgress } = useApp();
  const [unlocked, setUnlocked] = useState(false);
  const [gateInput, setGateInput] = useState('');
  const [gateError, setGateError] = useState(false);
  const [roleTab, setRoleTab] = useState<'parent' | 'teacher' | 'audio'>('parent');

  if (!activeProfile) return null;

  const masteredUnits = Object.values(activeProfile.unitProgress).filter((u) => u.mastered).length;
  const overallPct = Math.round((masteredUnits / 41) * 100);

  const skillRows = [
    { key: 'listening', label: 'Listening & Phonemic Awareness', stat: activeProfile.skillStats.listening },
    { key: 'sounds', label: 'Pure Sound Recognition', stat: activeProfile.skillStats.sounds },
    { key: 'blending', label: 'Blending & Decoding', stat: activeProfile.skillStats.blending },
    { key: 'reading', label: 'Sentence, Story & Fluency Reading', stat: activeProfile.skillStats.reading },
    { key: 'spelling', label: 'Dictation & Spelling', stat: activeProfile.skillStats.spelling },
  ];

  const revisionUnits = Object.entries(activeProfile.unitProgress)
    .filter(([, rec]) => rec.mastered && rec.bestAccuracy < 80)
    .map(([unitNo]) => Number(unitNo));

  const phonemeMasteryMap = activeProfile.phonemeMastery ?? {};
  const phonemeRecords = Object.values(phonemeMasteryMap);
  const masteredPhonemes = phonemeRecords.filter((r) => r.masteryLevel === 'mastered');
  const needsPracticePhonemes = phonemeRecords.filter(
    (r) => r.masteryLevel === 'novice' || r.masteryLevel === 'developing'
  );
  const spacedQueue = getSpacedRepetitionQueue(phonemeMasteryMap, Date.now(), 6);
  const confusions = getDetectedConfusions(phonemeMasteryMap);
  const history = activeProfile.activityHistory ?? [];
  const avgResponseSec = history.length
    ? (history.reduce((s, h) => s + h.avgResponseMs, 0) / history.length / 1000).toFixed(1)
    : '—';

  const handleVerifyGate = (e: React.FormEvent) => {
    e.preventDefault();
    if (gateInput.trim() === '12') {
      setUnlocked(true);
      setGateError(false);
    } else {
      setGateError(true);
    }
  };

  const handleExportReport = () => {
    const blob = new Blob([JSON.stringify(activeProfile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `edtechra-progress-${activeProfile.name.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-[#E2DDD5] bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-[#0F766E]">
          <ShieldCheck className="h-5 w-5" />
          <span className="text-xs font-bold uppercase tracking-wider">Grown-Up Gate</span>
        </div>
        <h1 className="font-display text-xl font-bold text-[#14213D]">
          Parent, Teacher &amp; Audio Studio
        </h1>
        <p className="text-sm text-[#475569]">
          Quick verification so children remain focused inside the learning experience:
        </p>

        <form onSubmit={handleVerifyGate} className="space-y-3">
          <label className="block font-display text-base font-bold text-[#14213D]">
            What is 7 + 5?
          </label>
          <input
            type="number"
            value={gateInput}
            onChange={(e) => setGateInput(e.target.value)}
            placeholder="Enter answer"
            className="w-full rounded-xl border border-[#CBD5E1] px-4 py-2.5 text-base font-semibold text-[#14213D] focus:border-[#0F766E] focus:outline-none"
          />
          {gateError && (
            <p className="text-xs font-semibold text-[#B91C1C]">Please check 7 + 5 and try again.</p>
          )}
          <div className="flex gap-2">
            <SecondaryButton onClick={() => onNavigate({ name: 'home' })}>Back</SecondaryButton>
            <PrimaryButton type="submit" className="flex-1">
              Unlock Dashboard
            </PrimaryButton>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            className="text-xs font-semibold text-[#0F766E] flex items-center gap-1 mb-1 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Child View
          </button>
          <h1 className="font-display text-2xl font-bold text-[#14213D]">
            Educator Dashboard — {activeProfile.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-[#E2DDD5] bg-white p-1">
            <button
              type="button"
              onClick={() => setRoleTab('parent')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                roleTab === 'parent' ? 'bg-[#0F766E] text-white' : 'text-[#475569]'
              }`}
            >
              Parent View
            </button>
            <button
              type="button"
              onClick={() => setRoleTab('teacher')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                roleTab === 'teacher' ? 'bg-[#0F766E] text-white' : 'text-[#475569]'
              }`}
            >
              Teacher Analytics
            </button>
            <button
              type="button"
              onClick={() => setRoleTab('audio')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                roleTab === 'audio' ? 'bg-[#0F766E] text-white' : 'text-[#475569]'
              }`}
            >
              Audio Review Studio
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleSetting('unlockAllMode')}
            className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
              settings.unlockAllMode
                ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D]'
                : 'border-[#CBD5E1] bg-white text-[#14213D]'
            }`}
          >
            {settings.unlockAllMode ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
            <span>Unlock All 41: {settings.unlockAllMode ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Summary KPIs */}
      {roleTab !== 'audio' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Current Unit
            </div>
            <div className="mt-1 font-display text-2xl font-bold text-[#0F766E]">
              Unit {activeProfile.currentUnit}
            </div>
          </div>
          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Lesson Completion
            </div>
            <div className="mt-1 font-display text-2xl font-bold text-[#14213D]">
              {masteredUnits} / 41 ({overallPct}%)
            </div>
          </div>
          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Words Mastered
            </div>
            <div className="mt-1 font-display text-2xl font-bold text-[#15803D]">
              {(activeProfile.wordsMastered ?? []).length}
            </div>
          </div>
          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569]">
              Avg Response Speed
            </div>
            <div className="mt-1 font-display text-2xl font-bold text-[#2B5B84]">
              {avgResponseSec === '—' ? '—' : `${avgResponseSec}s`}
            </div>
          </div>
        </div>
      )}

      {roleTab === 'audio' ? (
        <AudioReviewStudio />
      ) : roleTab === 'parent' ? (
        <>
          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#14213D]">Core Phonics Skills</h2>
            <div className="space-y-3">
              {skillRows.map((row) => {
                const pct =
                  row.stat.attempts > 0 ? Math.round((row.stat.correct / row.stat.attempts) * 100) : 0;
                return (
                  <ProgressBar
                    key={row.key}
                    value={row.stat.attempts > 0 ? pct : 0}
                    label={row.label}
                    sublabel={
                      row.stat.attempts > 0
                        ? `${pct}% (${row.stat.correct}/${row.stat.attempts})`
                        : 'Not yet assessed'
                    }
                  />
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-[#14213D]">Stage Assessments</h2>
              <div className="space-y-2">
                {STAGES.map((st) => {
                  const res = activeProfile.stageAssessments[st.theme.id];
                  return (
                    <div
                      key={st.theme.id}
                      className="flex items-center justify-between rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-3.5 py-2.5 text-sm"
                    >
                      <span className="font-semibold text-[#14213D]">
                        Stage {st.theme.id}: {st.theme.levelName}
                      </span>
                      {res?.completed ? (
                        <span className="flex items-center gap-1 text-xs font-bold text-[#15803D]">
                          <CheckCircle2 className="h-4 w-4" /> {res.score}/{res.maxScore}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate({ name: 'stage-assessment', stageId: st.theme.id })}
                          className="text-xs font-semibold text-[#0F766E] underline"
                        >
                          Run Check-up
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-3">
              <h2 className="font-display text-base font-bold text-[#14213D]">
                Recommended Next Steps
              </h2>
              {revisionUnits.length === 0 && spacedQueue.length === 0 ? (
                <p className="text-sm text-[#475569]">
                  No struggling sounds flagged yet. Continue systematically from Unit{' '}
                  {activeProfile.currentUnit}.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {revisionUnits.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {revisionUnits.map((uNo) => (
                        <button
                          key={uNo}
                          type="button"
                          onClick={() => onNavigate({ name: 'unit', unitNumber: uNo })}
                          className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1.5 text-xs font-bold text-[#B45309]"
                        >
                          Review Unit {uNo}
                        </button>
                      ))}
                    </div>
                  )}
                  {spacedQueue.length > 0 && (
                    <div className="text-xs text-[#475569]">
                      Sounds queued for spaced repetition:{' '}
                      <strong className="font-phonics text-[#0F766E]">
                        {spacedQueue.map((q) => q.grapheme).join(', ')}
                      </strong>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-4 border-t border-[#E2DDD5] flex flex-wrap gap-2">
                <SecondaryButton size="sm" onClick={handleExportReport}>
                  <Download className="h-3.5 w-3.5" /> Export JSON Report
                </SecondaryButton>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Reset all lesson progress for ${activeProfile.name}?`)) {
                      resetActiveProfileProgress();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2 text-xs font-semibold text-[#B91C1C]"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset Progress
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* TEACHER ANALYTICS VIEW */
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#E2DDD5] bg-white p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                Sounds Mastered ({masteredPhonemes.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {masteredPhonemes.length ? (
                  masteredPhonemes.map((r) => (
                    <span
                      key={r.grapheme}
                      className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-2.5 py-1 font-phonics text-xs font-bold text-[#15803D]"
                    >
                      {r.grapheme}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-[#475569]">None mastered yet.</span>
                )}
              </div>
            </div>
            <div className="rounded-2xl border border-[#E2DDD5] bg-white p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
                Sounds Needing Practice ({needsPracticePhonemes.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {needsPracticePhonemes.length ? (
                  needsPracticePhonemes.map((r) => (
                    <span
                      key={r.grapheme}
                      className="rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-2.5 py-1 font-phonics text-xs font-bold text-[#B45309]"
                    >
                      {r.grapheme}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-[#475569]">No weak sounds currently flagged.</span>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#14213D]">
                Phoneme &amp; Word Mastery Matrix ({phonemeRecords.length} tracked)
              </h2>
              <SecondaryButton size="sm" onClick={handleExportReport}>
                <Download className="h-3.5 w-3.5" /> Export Student JSON
              </SecondaryButton>
            </div>

            {phonemeRecords.length === 0 ? (
              <p className="text-sm text-[#475569]">
                No per-item telemetry recorded yet. Complete any lesson step or activity to populate analytics.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {phonemeRecords.map((rec) => {
                  const acc = Math.round((rec.correct / Math.max(1, rec.attempts)) * 100);
                  const tone =
                    rec.masteryLevel === 'mastered'
                      ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]'
                      : rec.masteryLevel === 'proficient'
                        ? 'border-[#CBD5E1] bg-[#F8FAFC] text-[#2B5B84]'
                        : rec.masteryLevel === 'developing'
                          ? 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]'
                          : 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]';
                  return (
                    <div key={rec.grapheme} className={`rounded-xl border p-2.5 text-center ${tone}`}>
                      <div className="font-phonics text-lg font-bold">{rec.grapheme}</div>
                      <div className="text-[11px] font-bold">
                        {acc}% ({rec.correct}/{rec.attempts})
                      </div>
                      <div className="text-[10px] opacity-80">{(rec.avgResponseMs / 1000).toFixed(1)}s</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-2.5">
              <h3 className="font-display text-base font-bold text-[#14213D]">Common Sound Confusions</h3>
              {confusions.length === 0 ? (
                <p className="text-xs text-[#475569]">No repeated confusion pairs detected.</p>
              ) : (
                <div className="space-y-1.5">
                  {confusions.slice(0, 6).map((c, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs font-semibold text-[#B91C1C]"
                    >
                      <span>
                        Target <strong>&ldquo;{c.target}&rdquo;</strong> confused with{' '}
                        <strong>&ldquo;{c.confusedWith}&rdquo;</strong>
                      </span>
                      <span>{c.count}x</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#E2DDD5] bg-white p-5 space-y-2.5">
              <h3 className="font-display text-base font-bold text-[#14213D]">Recent Activity Log</h3>
              {history.length === 0 ? (
                <p className="text-xs text-[#475569]">No logged activity sessions yet.</p>
              ) : (
                <div className="space-y-1.5 max-h-48 overflow-y-auto">
                  {history.slice(0, 8).map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between rounded-xl border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#14213D]"
                    >
                      <span>
                        {entry.activityType}
                        {entry.unitNumber ? ` (U${entry.unitNumber})` : ''}
                      </span>
                      <span>
                        {entry.accuracy}% • {(entry.avgResponseMs / 1000).toFixed(1)}s
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
