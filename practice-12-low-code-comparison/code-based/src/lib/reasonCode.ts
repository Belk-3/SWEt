import type { CanBookResult } from './canBook';
import type { ReasonCode } from './availability';

export type { ReasonCode };

const PRIORITY: { code: ReasonCode; test: (r: string) => boolean }[] = [
  { code: 'INVALID_INPUT', test: (r) => /whole minutes|between 00:00 and 24:00|HH:MM/.test(r) },
  { code: 'PAST_TIME', test: (r) => /Start must be after the current time/.test(r) },
  { code: 'INVALID_DURATION', test: (r) => /Maximum duration|End must be after start/.test(r) },
  { code: 'BLOCKED', test: (r) => /blocked/i.test(r) },
  { code: 'OVERLAP', test: (r) => /Overlap/.test(r) },
];

export function toReasonCode(result: CanBookResult): ReasonCode {
  if (result.available) return 'AVAILABLE';
  for (const { code, test } of PRIORITY) {
    if (result.reasons.some(test)) return code;
  }
  return 'INVALID_INPUT';
}
