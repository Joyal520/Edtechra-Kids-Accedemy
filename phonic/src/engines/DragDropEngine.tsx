import React, { useRef, useState } from 'react';
import { Check, GripVertical, RotateCcw, Volume2 } from 'lucide-react';
import { ActivityCard, FeedbackPanel, InstructionPanel } from '../components/ui';
import { audioEngine } from '../audio/audioEngine';
import type { AdaptiveItemEvent } from '../store/AppContext';
import type { ActivityCompletionPayload, DragDropConfig, DragDropSortItem } from './types';

interface DragDropEngineProps {
  config: DragDropConfig;
  onComplete: (payload: ActivityCompletionPayload) => void;
}

export const DragDropEngine: React.FC<DragDropEngineProps> = ({ config, onComplete }) => {
  const startRef = useRef(Date.now());
  const eventsRef = useRef<AdaptiveItemEvent[]>([]);

  // --- SORT-BINS STATE ---
  const [remainingSort, setRemainingSort] = useState<DragDropSortItem[]>(config.sortItems ?? []);
  const [placedBins, setPlacedBins] = useState<Record<string, DragDropSortItem[]>>({});
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);

  // --- SEQUENCE / SENTENCE ORDER STATE ---
  const [shuffledOrderPool, setShuffledOrderPool] = useState<{ id: string; text: string }[]>(() => {
    const src = [...(config.orderedItems ?? [])];
    for (let i = src.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [src[i], src[j]] = [src[j], src[i]];
    }
    return src;
  });
  const [placedOrder, setPlacedOrder] = useState<{ id: string; text: string }[]>([]);

  // --- MISSING-SLOT STATE ---
  const [slotIdx, setSlotIdx] = useState(0);
  const [filledSlotVal, setFilledSlotVal] = useState<string | null>(null);

  // --- SHARED POINTER DRAG STATE ---
  const [dragging, setDragging] = useState<{
    id: string;
    label: string;
    x: number;
    y: number;
  } | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'info' | 'success' | 'retry'; msg: string }>({
    tone: 'info',
    msg: config.instruction,
  });
  const [mistakes, setMistakes] = useState(0);
  const dropRefs = useRef<Record<string, HTMLElement | null>>({});

  const finishSuccess = (activityType: string) => {
    const evs = eventsRef.current;
    const total = Math.max(1, evs.length);
    const correctCount = evs.filter((e) => e.isCorrect).length;
    const acc = Math.max(55, Math.round((correctCount / total) * 100));
    const avgMs = Math.round(evs.reduce((s, e) => s + e.responseMs, 0) / total);
    audioEngine.playSfx('fanfare');
    onComplete({
      activityType,
      accuracy: acc,
      attempts: evs.length,
      avgResponseMs: avgMs,
      events: evs,
    });
  };

  const handlePlaceInBin = (itemId: string, binId: string) => {
    const item = remainingSort.find((x) => x.id === itemId);
    if (!item) return;
    const isCorrect = item.binId === binId;
    eventsRef.current.push({
      target: item.label,
      isCorrect,
      responseMs: Date.now() - startRef.current,
      confusedWith: isCorrect ? undefined : binId,
      isWord: true,
    });
    startRef.current = Date.now();

    if (isCorrect) {
      audioEngine.playSfx('drop');
      audioEngine.speakWord(item.speakText ?? item.label);
      const nextRem = remainingSort.filter((x) => x.id !== itemId);
      setRemainingSort(nextRem);
      setPlacedBins((prev) => ({ ...prev, [binId]: [...(prev[binId] ?? []), item] }));
      setSelectedChipId(null);
      setFeedback({ tone: 'success', msg: `Well done — "${item.label}" belongs in that group.` });
      if (nextRem.length === 0) {
        setTimeout(() => finishSuccess('drag-sort-bins'), 650);
      }
    } else {
      audioEngine.playSfx('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback({
        tone: 'retry',
        msg: `Listen to "${item.label}" again and check the group rule.`,
      });
    }
  };

  const handleAddOrderChip = (chip: { id: string; text: string }) => {
    if (placedOrder.some((c) => c.id === chip.id)) return;
    audioEngine.playSfx('drop');
    audioEngine.speakWord(chip.text);
    const next = [...placedOrder, chip];
    setPlacedOrder(next);
    setShuffledOrderPool((prev) => prev.filter((c) => c.id !== chip.id));

    const targetList = config.orderedItems ?? [];
    if (next.length === targetList.length) {
      const allMatch = next.every((c, idx) => c.id === targetList[idx].id);
      eventsRef.current.push({
        target: targetList.map((t) => t.text).join(' '),
        isCorrect: allMatch,
        responseMs: Date.now() - startRef.current,
      });
      if (allMatch) {
        setFeedback({ tone: 'success', msg: 'Correct order. Well done.' });
        audioEngine.speakSentence(targetList.map((t) => t.text).join(' '));
        setTimeout(() => finishSuccess(`drag-${config.mode}`), 850);
      } else {
        audioEngine.playSfx('tryAgain');
        setMistakes((m) => m + 1);
        setFeedback({
          tone: 'retry',
          msg: 'One card is out of order. Tap a placed card to move it back, or tap Reset.',
        });
      }
    }
  };

  const handleRemoveOrderChip = (chip: { id: string; text: string }) => {
    audioEngine.playSfx('tap');
    setPlacedOrder((prev) => prev.filter((c) => c.id !== chip.id));
    setShuffledOrderPool((prev) => [...prev, chip]);
  };

  const currentMissing = config.missingSlots?.[slotIdx];
  const handleFillMissingSlot = (choice: string) => {
    if (!currentMissing) return;
    const isCorrect = choice.toLowerCase() === currentMissing.answer.toLowerCase();
    eventsRef.current.push({
      target: currentMissing.word,
      isCorrect,
      responseMs: Date.now() - startRef.current,
      confusedWith: isCorrect ? undefined : choice,
      isWord: true,
    });
    startRef.current = Date.now();

    if (isCorrect) {
      setFilledSlotVal(choice);
      audioEngine.playSfx('correct');
      audioEngine.speakWord(currentMissing.word);
      setFeedback({ tone: 'success', msg: `Correct — "${currentMissing.word}".` });
      setTimeout(() => {
        if (slotIdx + 1 < (config.missingSlots?.length ?? 0)) {
          setSlotIdx((i) => i + 1);
          setFilledSlotVal(null);
          setFeedback({ tone: 'info', msg: config.instruction });
        } else {
          finishSuccess('drag-missing-slot');
        }
      }, 850);
    } else {
      audioEngine.playSfx('tryAgain');
      setMistakes((m) => m + 1);
      setFeedback({
        tone: 'retry',
        msg: `Listen closely to "${currentMissing.word}" and try another sound tile.`,
      });
    }
  };

  const startPointerDrag = (
    e: React.PointerEvent,
    id: string,
    label: string,
    speakVal?: string,
    isPhoneme = false
  ) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    audioEngine.playSfx('tap');
    if (speakVal) {
      if (isPhoneme) audioEngine.speakPhoneme(speakVal);
      else audioEngine.speakWord(speakVal);
    }
    setSelectedChipId(id);
    setDragging({ id, label, x: e.clientX, y: e.clientY });
  };

  const movePointerDrag = (e: React.PointerEvent) => {
    if (!dragging) return;
    setDragging((d) => (d ? { ...d, x: e.clientX, y: e.clientY } : null));
  };

  const endPointerDrag = (e: React.PointerEvent, onHitBin: (binKey: string, dragId: string) => void) => {
    if (!dragging) return;
    const { x, y, id } = { x: e.clientX, y: e.clientY, id: dragging.id };
    setDragging(null);
    for (const [key, el] of Object.entries(dropRefs.current)) {
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        onHitBin(key, id);
        return;
      }
    }
  };

  return (
    <div className="space-y-4 select-none">
      <InstructionPanel
        objective={config.learningObjective ?? config.title}
        instruction={config.instruction}
        speechText={config.instruction}
      />

      {feedback.tone !== 'info' && (
        <FeedbackPanel tone={feedback.tone} message={feedback.msg} />
      )}

      {dragging && (
        <div
          style={{ left: dragging.x, top: dragging.y }}
          className="fixed z-50 -translate-x-1/2 -translate-y-1/2 pointer-events-none rounded-xl border-2 border-[#0F766E] bg-white px-4 py-2 font-phonics text-lg font-bold text-[#14213D] shadow-lg"
        >
          {dragging.label}
        </div>
      )}

      {config.mode === 'sort-bins' && config.bins && (
        <ActivityCard className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#14213D]">{config.title}</h3>
            <span className="text-xs font-semibold text-[#475569]">
              {remainingSort.length} remaining • Drag card or tap card then tap bin
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 min-h-[56px]">
            {remainingSort.map((item) => {
              const isSel = selectedChipId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSel}
                  onPointerDown={(e) => startPointerDrag(e, item.id, item.label, item.speakText ?? item.label)}
                  onPointerMove={movePointerDrag}
                  onPointerUp={(e) => endPointerDrag(e, (binKey, id) => handlePlaceInBin(id, binKey))}
                  className={`touch-none btn-calm flex min-h-[48px] items-center gap-1.5 rounded-xl border px-4 py-2.5 font-phonics text-lg font-bold transition ${
                    isSel
                      ? 'border-[#0F766E] bg-[#F0FDFA] text-[#0F766E] ring-2 ring-[#0F766E]/25'
                      : 'border-[#CBD5E1] bg-white text-[#14213D] hover:border-[#0F766E]'
                  }`}
                >
                  <GripVertical className="h-4 w-4 text-[#94A3B8]" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div
            className={`grid gap-3 ${
              config.bins.length >= 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {config.bins.map((bin) => {
              const itemsInBin = placedBins[bin.id] ?? [];
              return (
                <button
                  key={bin.id}
                  type="button"
                  ref={(el) => {
                    dropRefs.current[bin.id] = el;
                  }}
                  onClick={() => {
                    if (selectedChipId) handlePlaceInBin(selectedChipId, bin.id);
                  }}
                  className={`min-h-[120px] rounded-2xl border-2 border-dashed p-4 text-left transition flex flex-col justify-between ${
                    selectedChipId
                      ? 'border-[#0F766E] bg-[#F0FDFA]/40 hover:bg-[#F0FDFA]/80'
                      : 'border-[#CBD5E1] bg-[#FAF8F5]'
                  }`}
                >
                  <div className="font-display text-sm font-bold text-[#14213D] mb-2">
                    {bin.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {itemsInBin.map((it) => (
                      <span
                        key={it.id}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] px-2.5 py-1 font-phonics text-xs font-bold text-[#15803D]"
                      >
                        <Check className="h-3 w-3" /> {it.label}
                      </span>
                    ))}
                    {itemsInBin.length === 0 && (
                      <span className="text-xs font-medium text-[#64748B]">Drop matching cards here</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </ActivityCard>
      )}

      {(config.mode === 'sentence-order' || config.mode === 'story-sequence') && (
        <ActivityCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#14213D]">{config.title}</h3>
            <button
              type="button"
              onClick={() => {
                setShuffledOrderPool([...(config.orderedItems ?? [])]);
                setPlacedOrder([]);
                setFeedback({ tone: 'info', msg: config.instruction });
              }}
              className="flex items-center gap-1 rounded-xl border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] hover:text-[#14213D]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          <div
            ref={(el) => {
              dropRefs.current['order-zone'] = el;
            }}
            className="min-h-[78px] rounded-xl border-2 border-dashed border-[#0F766E]/50 bg-[#FAF8F5] p-3 flex flex-wrap gap-2 items-center"
          >
            {placedOrder.length === 0 && (
              <span className="text-xs font-medium text-[#64748B]">
                Drag or tap cards below in the correct order...
              </span>
            )}
            {placedOrder.map((chip, i) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => handleRemoveOrderChip(chip)}
                className="rounded-xl border border-[#0F766E] bg-white px-3.5 py-2 font-phonics text-base font-bold text-[#14213D] shadow-xs"
              >
                <span className="mr-1.5 text-xs text-[#0F766E]">{i + 1}.</span>
                {chip.text}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 justify-center">
            {shuffledOrderPool.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onPointerDown={(e) => startPointerDrag(e, chip.id, chip.text, chip.text)}
                onPointerMove={movePointerDrag}
                onPointerUp={(e) =>
                  endPointerDrag(e, (_binKey, id) => {
                    const found = shuffledOrderPool.find((c) => c.id === id);
                    if (found) handleAddOrderChip(found);
                  })
                }
                onClick={() => handleAddOrderChip(chip)}
                className="touch-none btn-calm min-h-[46px] rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 font-phonics text-base font-bold text-[#14213D] hover:border-[#0F766E]"
              >
                {chip.text}
              </button>
            ))}
          </div>
          {mistakes > 0 && (
            <p className="text-center text-xs font-medium text-[#475569]">
              Tip: Tap any placed card above to send it back.
            </p>
          )}
        </ActivityCard>
      )}

      {config.mode === 'missing-slot' && currentMissing && (
        <ActivityCard className="text-center space-y-4">
          <div className="flex items-center justify-between">
            <span className="rounded-lg border border-[#E2DDD5] bg-[#FAF8F5] px-3 py-1 text-xs font-bold text-[#475569]">
              Word {slotIdx + 1} of {config.missingSlots?.length}
            </span>
            <button
              type="button"
              onClick={() => audioEngine.speakWord(currentMissing.word)}
              className="flex items-center gap-1.5 rounded-xl border border-[#0F766E] bg-[#F0FDFA] px-3.5 py-1.5 text-xs font-semibold text-[#0F766E]"
            >
              <Volume2 className="h-4 w-4" /> Hear Word
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 py-4 font-phonics text-4xl font-bold text-[#14213D]">
            {currentMissing.prefix && <span>{currentMissing.prefix}</span>}
            <div
              ref={(el) => {
                dropRefs.current['missing-slot'] = el;
              }}
              className={`inline-flex min-w-[74px] h-16 px-3 items-center justify-center rounded-xl border-2 transition ${
                filledSlotVal
                  ? 'border-[#15803D] bg-[#F0FDF4] text-[#15803D] animate-pop-in'
                  : 'border-dashed border-[#0F766E] bg-[#F0FDFA]/50 text-[#0F766E]'
              }`}
            >
              {filledSlotVal ?? '_'}
            </div>
            {currentMissing.suffix && <span>{currentMissing.suffix}</span>}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {currentMissing.choices.map((ch) => (
              <button
                key={ch}
                type="button"
                onPointerDown={(e) => startPointerDrag(e, ch, ch, ch, true)}
                onPointerMove={movePointerDrag}
                onPointerUp={(e) => endPointerDrag(e, (_binKey, id) => handleFillMissingSlot(id))}
                onClick={() => handleFillMissingSlot(ch)}
                className="touch-none btn-calm min-w-[68px] min-h-[54px] rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 font-phonics text-2xl font-bold text-[#14213D] hover:border-[#0F766E] hover:bg-[#F0FDFA]"
              >
                {ch}
              </button>
            ))}
          </div>
        </ActivityCard>
      )}
    </div>
  );
};
