import { CheckCircle2, XCircle, Info, Sparkles } from 'lucide-react';
import type { CanBookResult } from '@/lib/canBook';
import type { ExplainSource } from '@/lib/explain/explainService';

export type SimulateFailure = 'none' | 'error' | 'timeout';

interface ResultPanelProps {
  result: CanBookResult | null;
  slotLabel: string;
  explanation: string | null;
  explainSource: ExplainSource | null;
  explainLoading: boolean;
  simulateFailure: SimulateFailure;
  onSimulateFailureChange: (v: SimulateFailure) => void;
  onExplain: () => void;
}

export default function ResultPanel({
  result,
  slotLabel,
  explanation,
  explainSource,
  explainLoading,
  simulateFailure,
  onSimulateFailureChange,
  onExplain,
}: ResultPanelProps) {
  if (!result) {
    return (
      <section
        aria-live="polite"
        className="rounded-2xl border border-dashed border-slate-300 bg-white/50 p-6 text-center dark:border-slate-700 dark:bg-slate-800/30"
      >
        <Info size={22} className="mx-auto text-slate-400" />
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Enter a start and end time, then check availability.
        </p>
      </section>
    );
  }

  const available = result.available;

  return (
    <section
      aria-live="assertive"
      role="status"
      className={`rounded-2xl border p-5 shadow-soft transition sm:p-6 ${
        available
          ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-500/30 dark:bg-emerald-500/10'
          : 'border-red-200 bg-red-50/60 dark:border-red-500/30 dark:bg-red-500/10'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
            available ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
          }`}
        >
          {available ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
        </div>
        <div>
          <p
            className={`text-xl font-bold leading-tight ${
              available ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'
            }`}
          >
            {available ? 'Available' : 'Unavailable'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{slotLabel}</p>
        </div>
      </div>

      {result.reasons.length > 0 && (
        <ul className="mt-4 space-y-1.5">
          {result.reasons.map((r, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-red-700 dark:text-red-300"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" aria-hidden />
              {r}
            </li>
          ))}
        </ul>
      )}

      {available && (
        <p className="mt-4 text-sm text-emerald-700 dark:text-emerald-300">
          This time slot is free and meets all rules. You can now book it elsewhere.
        </p>
      )}

      <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-700">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onExplain}
            disabled={explainLoading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-200 dark:text-slate-900 dark:hover:bg-slate-300"
          >
            <Sparkles size={14} />
            {explainLoading ? 'Explaining…' : 'Explain availability'}
          </button>

          <label className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            Simulate AI failure
            <select
              value={simulateFailure}
              onChange={(e) => onSimulateFailureChange(e.target.value as SimulateFailure)}
              className="rounded-md border border-slate-300 bg-white px-1.5 py-1 text-xs text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="none">none</option>
              <option value="error">error</option>
              <option value="timeout">timeout</option>
            </select>
          </label>
        </div>

        {explanation && (
          <div className="mt-3 rounded-lg bg-slate-100 p-3 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
              AI-generated explanation (mock) — not a booking confirmation
              {explainSource === 'fallback' ? ' · Fallback explanation' : ''}
            </p>
            <p className="mt-1 leading-relaxed">{explanation}</p>
          </div>
        )}
      </div>
    </section>
  );
}
