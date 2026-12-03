import { canBook } from './canBook';
import type { Interval } from './time';

export interface CandidatePreview {
  start: number;
  end: number;
  valid: boolean;
}

export function previewCandidate(
  startMin: number | null,
  endMin: number | null,
  nowMin: number | null,
  blocked: boolean,
  existing: readonly Interval[]
): CandidatePreview | null {
  if (startMin === null || endMin === null || endMin <= startMin) return null;
  const valid = nowMin === null ? false : canBook(startMin, endMin, nowMin, blocked, existing).available;
  return { start: startMin, end: endMin, valid };
}
