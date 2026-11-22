import type { CanBookResult } from './canBook';

export type ReasonCode =
  | 'AVAILABLE'
  | 'INVALID_TIME'
  | 'PAST_TIME'
  | 'TOO_LONG'
  | 'BLOCKED'
  | 'OVERLAP';

/** Codes a booking rule can emit (everything except AVAILABLE). */
export type RuleCode = Exclude<ReasonCode, 'AVAILABLE'>;

/** When several rules fail, the first code in this list wins. */
const PRIORITY: readonly RuleCode[] = ['INVALID_TIME', 'PAST_TIME', 'TOO_LONG', 'BLOCKED', 'OVERLAP'];

export function toReasonCode(result: CanBookResult): ReasonCode {
  if (result.available) return 'AVAILABLE';
  for (const code of PRIORITY) {
    if (result.codes.includes(code)) return code;
  }
  return 'INVALID_TIME';
}
