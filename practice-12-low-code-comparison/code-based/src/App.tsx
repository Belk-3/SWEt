import { useEffect, useMemo, useRef, useState } from 'react';
import Header from '@/components/Header';
import BookingForm from '@/components/BookingForm';
import DayTimeline from '@/components/DayTimeline';
import ResultPanel, { type SimulateFailure } from '@/components/ResultPanel';
import { canBook } from '@/lib/canBook';
import { minutesToHHMM, type Interval } from '@/lib/time';
import { previewCandidate } from '@/lib/preview';
import { checkAvailability, type AvailabilityResult } from '@/lib/availability';
import { parseInputs } from '@/lib/validate';
import { explainAvailability, type ExplainSource } from '@/lib/explain/explainService';
import type { MockOptions } from '@/lib/explain/mockAdapter';

const ROOM_NAME = 'Room B-204 · Lab · 30 seats';

// Existing bookings for today (minutes after midnight): 10:00–11:00. Read-only.
const EXISTING: Interval[] = [[600, 660]];

const TODAY = new Date(2026, 9, 24).toLocaleDateString('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

export default function App() {
  const [startStr, setStartStr] = useState('12:00');
  const [durationStr, setDurationStr] = useState('60');
  const [nowStr, setNowStr] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [dark, setDark] = useState(false);
  const [availability, setAvailability] = useState<AvailabilityResult | null>(null);
  const [reasons, setReasons] = useState<string[]>([]);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [explainSource, setExplainSource] = useState<ExplainSource | null>(null);
  const [explainLoading, setExplainLoading] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState<SimulateFailure>('none');
  const explainReqId = useRef(0);

  const parsed = useMemo(
    () => parseInputs({ start: startStr, durationMinutes: durationStr, now: nowStr }),
    [startStr, durationStr, nowStr]
  );

  const candidate = useMemo(
    () => previewCandidate(parsed.startMin, parsed.endMin, parsed.nowMin, blocked, EXISTING),
    [parsed, blocked]
  );

  const slotLabel =
    parsed.startMin !== null && parsed.endMin !== null
      ? `${minutesToHHMM(parsed.startMin)}–${minutesToHHMM(parsed.endMin)}`
      : 'Invalid time';

  // Recompute the result whenever any input changes so the panel never contradicts the current form state.
  useEffect(() => {
    const result = checkAvailability(
      { startMin: parsed.startMin, endMin: parsed.endMin, nowMin: parsed.nowMin, blocked },
      EXISTING
    );
    setAvailability(result);

    if (parsed.startMin !== null && parsed.endMin !== null && parsed.nowMin !== null) {
      setReasons(canBook(parsed.startMin, parsed.endMin, parsed.nowMin, blocked, EXISTING).reasons);
    } else {
      setReasons([]);
    }
  }, [parsed, blocked]);

  // Clear the explanation whenever any input changes.
  useEffect(() => {
    explainReqId.current += 1;
    setExplanation(null);
    setExplainSource(null);
    setExplainLoading(false);
  }, [parsed, blocked]);

  function handleCheck() {
    const result = checkAvailability(
      { startMin: parsed.startMin, endMin: parsed.endMin, nowMin: parsed.nowMin, blocked },
      EXISTING
    );
    setAvailability(result);
    if (parsed.startMin !== null && parsed.endMin !== null && parsed.nowMin !== null) {
      setReasons(canBook(parsed.startMin, parsed.endMin, parsed.nowMin, blocked, EXISTING).reasons);
    } else {
      setReasons([]);
    }
  }

  async function handleExplain() {
    if (!availability) return;
    const reqId = (explainReqId.current += 1);
    setExplainLoading(true);
    try {
      const opts: MockOptions = simulateFailure === 'none' ? {} : { mode: simulateFailure };
      const r = await explainAvailability(
        {
          roomLabel: ROOM_NAME,
          start: parsed.startMin !== null ? minutesToHHMM(parsed.startMin) : '00:00',
          end: parsed.endMin !== null ? minutesToHHMM(parsed.endMin) : '00:00',
          isAvailable: availability.available,
          reasonCode: availability.reasonCode,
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
          durationStr={durationStr}
          nowStr={nowStr}
          blocked={blocked}
          onStartChange={setStartStr}
          onDurationChange={setDurationStr}
          onNowChange={setNowStr}
          onBlockedChange={setBlocked}
          onCheck={handleCheck}
        />

        <DayTimeline
          existing={EXISTING.map(([s, e]) => ({ start: s, end: e, label: 'Booked' }))}
          now={parsed.nowMin}
          candidate={candidate}
        />

        <ResultPanel
          result={availability}
          slotLabel={slotLabel}
          reasons={reasons}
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
