import { canBook } from './canBook';
import type { Interval } from './time';
import { minutesToHHMM } from './time';

export type ReasonCode =
  | 'AVAILABLE'
  | 'INVALID_INPUT'
  | 'PAST_TIME'
  | 'INVALID_DURATION'
  | 'BLOCKED'
  | 'OVERLAP';

export interface AvailabilityInput {
  startMin: number | null;
  endMin: number | null;
  nowMin: number | null;
  blocked: boolean;
}

export interface AvailabilityResult {
  available: boolean;
  reasonCode: ReasonCode;
  message: string;
}

const VALIDATION_ERROR_CODES: ReadonlySet<ReasonCode> = new Set(['INVALID_INPUT', 'PAST_TIME', 'INVALID_DURATION']);

export const MAX_DURATION_MIN = 120;

/** Headline for a slot longer than the limit, e.g. "Duration too long: 121 min (max 120)". */
export function durationTooLongMessage(durationMin: number): string {
  return `Duration too long: ${durationMin} min (max ${MAX_DURATION_MIN})`;
}

export function isValidationError(code: ReasonCode): boolean {
  return VALIDATION_ERROR_CODES.has(code);
}

function fail(code: ReasonCode): AvailabilityResult {
  return { available: false, reasonCode: code, message: isValidationError(code) ? 'Invalid input' : 'Unavailable' };
}

export function checkAvailability(input: AvailabilityInput, bookings: readonly Interval[]): AvailabilityResult {
  // INVALID_INPUT: start not a valid HH:MM time of day (00:00–23:59),
  // duration not a whole number, slot ends after 24:00, or now invalid.
  if (
    input.startMin === null ||
    input.startMin >= 1440 ||
    input.endMin === null ||
    input.endMin > 1440 ||
    input.nowMin === null
  ) {
    return fail('INVALID_INPUT');
  }

  // PAST_TIME: start must be strictly after now.
  if (input.startMin <= input.nowMin) {
    return fail('PAST_TIME');
  }

  // INVALID_DURATION: duration must be greater than 0 and at most 120.
  const duration = input.endMin - input.startMin;
  if (duration <= 0 || duration > MAX_DURATION_MIN) {
    // Issue #1: for a too-long slot, name the limit instead of the generic
    // "Invalid input". The decision (code, available) stays the same.
    return duration > MAX_DURATION_MIN
      ? { ...fail('INVALID_DURATION'), message: durationTooLongMessage(duration) }
      : fail('INVALID_DURATION');
  }

  // BLOCKED.
  if (input.blocked) {
    return fail('BLOCKED');
  }

  // OVERLAP: delegate the overlap check to canBook. All earlier rules have
  // already passed, so the only remaining failure canBook can report is overlap.
  const probe = canBook(input.startMin, input.endMin, input.nowMin, input.blocked, bookings);
  if (probe.available) {
    return {
      available: true,
      reasonCode: 'AVAILABLE',
      message: `Available ${minutesToHHMM(input.startMin)}–${minutesToHHMM(input.endMin)}`,
    };
  }
  return fail('OVERLAP');
}
