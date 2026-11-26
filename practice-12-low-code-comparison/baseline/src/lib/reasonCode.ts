import type { CanBookResult } from './canBook';

export type ReasonCode =
  | 'AVAILABLE'
  | 'INVALID_TIME'
  | 'PAST_TIME'
  | 'TOO_LONG'
  | 'BLOCKED'
  | 'OVERLAP';

const PRIORITY: { code: ReasonCode; test: (r: string) => boolean }[] = [
  { code: 'INVALID_TIME', test: (r) => /whole minutes|between 00:00 and 24:00|End must be after start|HH:MM/.test(r) },
  { code: 'PAST_TIME', test: (r) => /Start must be after the current time/.test(r) },
  { code: 'TOO_LONG', test: (r) => /Maximum duration/.test(r) },
  { code: 'BLOCKED', test: (r) => /blocked/i.test(r) },
  { code: 'OVERLAP', test: (r) => /Overlap/.test(r) },
];

export function toReasonCode(result: CanBookResult): ReasonCode {
  if (result.available) return 'AVAILABLE';
  for (const { code, test } of PRIORITY) {
    if (result.reasons.some(test)) return code;
  }
  return 'INVALID_TIME';
}
