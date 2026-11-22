import type { CanBookResult } from '../canBook';
import { toReasonCode } from '../reasonCode';
import { minutesToHHMM } from '../time';
import type { ExplainInput } from './contract';

const MAX_SHOWN = 16;

/**
 * Shows a time exactly as the user can recognise it.
 * A parsed time is normalised to HH:MM; an unparseable one keeps what the user typed
 * (trimmed, capped) instead of being replaced by an invented "00:00" (A5 / M2, risk R6).
 */
function shownTime(raw: string, minutes: number | null): string {
  if (minutes !== null) return minutesToHHMM(minutes);
  const typed = raw.trim();
  if (typed === '') return '(empty)';
  return typed.length > MAX_SHOWN ? `${typed.slice(0, MAX_SHOWN)}…` : typed;
}

/** Maps the current UI state to the explain contract. */
export function buildExplainInput(
  roomLabel: string,
  startStr: string,
  endStr: string,
  startMin: number | null,
  endMin: number | null,
  result: CanBookResult
): ExplainInput {
  return {
    roomLabel,
    start: shownTime(startStr, startMin),
    end: shownTime(endStr, endMin),
    isAvailable: result.available,
    reasonCode: toReasonCode(result),
  };
}
