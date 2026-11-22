import { useEffect, useMemo, useRef, useState } from 'react';
import Header from '@/components/Header';
import BookingForm from '@/components/BookingForm';
import DayTimeline from '@/components/DayTimeline';
import ResultPanel, { type SimulateFailure } from '@/components/ResultPanel';
import { canBook, type CanBookResult } from '@/lib/canBook';
import { hhmmToMinutes, minutesToHHMM, type Interval } from '@/lib/time';
import { previewCandidate } from '@/lib/preview';
import { toReasonCode } from '@/lib/reasonCode';
import { explainAvailability, type ExplainSource } from '@/lib/explain/explainService';
import type { MockOptions } from '@/lib/explain/mockAdapter';

const ROOM_NAME = 'Room B-204 · Lab · 30 seats';

// Existing bookings for today (minutes after midnight): 10:00–11:00.
const EXISTING: Interval[] = [[600, 660]];

const TODAY = new Date(2026, 9, 24).toLocaleDateString('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

function evaluateBooking(
  startMin: number | null,
  endMin: number | null,
  nowMin: number | null,
  blocked: boolean
): CanBookResult {
  if (startMin === null || endMin === null || nowMin === null) {
    const reasons: string[] = [];
    if (startMin === null) reasons.push('Start time must be in HH:MM format.');
    if (endMin === null) reasons.push('End time must be in HH:MM format.');
    if (nowMin === null) reasons.push('Simulated current time must be in HH:MM format.');
    return { available: false, reasons, codes: reasons.map(() => 'INVALID_TIME' as const) };
  }
  return canBook(startMin, endMin, nowMin, blocked, EXISTING);
}

export default function App() {
  const [startStr, setStartStr] = useState('11:00');
  const [endStr, setEndStr] = useState('12:00');
  const [nowStr, setNowStr] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [dark, setDark] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof canBook> | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [explainSource, setExplainSource] = useState<ExplainSource | null>(null);
  const [explainLoading, setExplainLoading] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState<SimulateFailure>('none');
  const explainReqId = useRef(0);

  const startMin = useMemo(() => hhmmToMinutes(startStr), [startStr]);
  const endMin = useMemo(() => hhmmToMinutes(endStr), [endStr]);
  const nowMin = useMemo(() => hhmmToMinutes(nowStr), [nowStr]);

  const candidate = useMemo(
    () => previewCandidate(startMin, endMin, nowMin, blocked, EXISTING),
    [startMin, endMin, nowMin, blocked]
  );

  const slotLabel =
    startMin !== null && endMin !== null
      ? `${minutesToHHMM(startMin)}–${minutesToHHMM(endMin)}`
      : 'Invalid time';

  // Recompute the result whenever any input changes so the panel never contradicts the current form state.
  useEffect(() => {
    setResult(evaluateBooking(startMin, endMin, nowMin, blocked));
  }, [startMin, endMin, nowMin, blocked]);

  // Clear the explanation whenever any input changes.
  useEffect(() => {
    explainReqId.current += 1;
    setExplanation(null);
    setExplainSource(null);
    setExplainLoading(false);
  }, [startMin, endMin, nowMin, blocked]);

  function handleCheck() {
    setResult(evaluateBooking(startMin, endMin, nowMin, blocked));
  }

  async function handleExplain() {
    if (!result) return;
    const reqId = (explainReqId.current += 1);
    setExplainLoading(true);
    try {
      const opts: MockOptions = simulateFailure === 'none' ? {} : { mode: simulateFailure };
      const r = await explainAvailability(
        {
          roomLabel: ROOM_NAME,
          start: minutesToHHMM(startMin ?? 0),
          end: minutesToHHMM(endMin ?? 0),
          isAvailable: result.available,
          reasonCode: toReasonCode(result),
        },
        undefined,
        3000,
        opts
      );
      if (explainReqId.current !== reqId) return;
      setExplanation(r.explanation);
      setExplainSource(r.source);
    } finally {
      if (explainReqId.current === reqId) setExplainLoading(false);
    }
  }

  const html = document.documentElement;
  if (dark) html.classList.add('dark');
  else html.classList.remove('dark');

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-6 text-slate-900 dark:from-slate-950 dark:to-slate-900 dark:text-slate-100 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl space-y-5">
        <Header
          roomName={ROOM_NAME}
          dateLabel={TODAY}
          dark={dark}
          onToggleDark={() => setDark((d) => !d)}
        />

        <BookingForm
          startStr={startStr}
          endStr={endStr}
          nowStr={nowStr}
          blocked={blocked}
          onStartChange={setStartStr}
          onEndChange={setEndStr}
          onNowChange={setNowStr}
          onBlockedChange={setBlocked}
          onCheck={handleCheck}
        />

        <DayTimeline
          existing={EXISTING.map(([s, e]) => ({ start: s, end: e, label: 'Booked' }))}
          now={nowMin}
          candidate={candidate}
        />

        <ResultPanel
          result={result}
          slotLabel={slotLabel}
          explanation={explanation}
          explainSource={explainSource}
          explainLoading={explainLoading}
          simulateFailure={simulateFailure}
          onSimulateFailureChange={setSimulateFailure}
          onExplain={handleExplain}
        />

        <footer className="pb-4 text-center text-xs text-slate-400 dark:text-slate-600">
          Availability check only · no bookings are created or stored.
        </footer>
      </div>
    </div>
  );
}
