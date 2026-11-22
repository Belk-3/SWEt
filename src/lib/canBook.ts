import type { Interval } from './time';
import type { RuleCode } from './reasonCode';

export interface CanBookResult {
  available: boolean;
  reasons: string[];
  /** One machine-readable code per reason, in the same order as `reasons`. */
  codes: RuleCode[];
}

function pad(n: number): string {
  if (n === 1440) return '24:00';
  return `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
}

function fmtRange(a: number, b: number): string {
  return `${pad(a)}–${pad(b)}`;
}

export function canBook(
  start: number,
  end: number,
  now: number,
  blocked: boolean,
  existing: readonly Interval[]
): CanBookResult {
  const reasons: string[] = [];
  const codes: RuleCode[] = [];
  const add = (code: RuleCode, message: string) => {
    codes.push(code);
    reasons.push(message);
  };

  // AC1: integer bounds and ordering
  if (!Number.isInteger(start) || !Number.isInteger(end)) {
    add('INVALID_TIME', 'Start and end times must be whole minutes.');
  }
  if (Number.isInteger(start) && (start < 0 || start > 1440)) {
    add('INVALID_TIME', 'Start must be between 00:00 and 24:00.');
  }
  if (Number.isInteger(end) && (end < 0 || end > 1440)) {
    add('INVALID_TIME', 'End must be between 00:00 and 24:00.');
  }
  if (Number.isInteger(start) && Number.isInteger(end) && start >= end) {
    add('INVALID_TIME', 'End must be after start.');
  }
  if (
    Number.isInteger(start) &&
    Number.isInteger(end) &&
    start >= 0 &&
    start <= 1440 &&
    end > start &&
    end <= 1440
  ) {
    // start must be strictly greater than now
    if (start <= now) {
      const nowStr = pad(now);
      if (start === now) {
        add('PAST_TIME', `Start must be after the current time ${nowStr} (start equal to now is not allowed).`);
      } else {
        add('PAST_TIME', `Start must be after the current time ${nowStr}.`);
      }
    }

    // AC2: duration
    const duration = end - start;
    if (duration > 120) {
      add('TOO_LONG', `Maximum duration is 120 minutes — you selected ${duration}.`);
    }
  }

  // AC3: blocked
  if (blocked) {
    add('BLOCKED', 'Room is blocked (maintenance).');
  }

  // AC4: overlap
  if (Number.isInteger(start) && Number.isInteger(end) && end > start) {
    for (const [bStart, bEnd] of existing) {
      if (start < bEnd && bStart < end) {
        add('OVERLAP', `Overlaps booking ${fmtRange(bStart, bEnd)}.`);
      }
    }
  }

  return { available: reasons.length === 0, reasons, codes };
}
