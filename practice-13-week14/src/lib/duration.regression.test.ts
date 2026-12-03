import { describe, expect, it } from 'vitest';
import { checkAvailability } from './availability';
import { canBook } from './canBook';
import { toReasonCode } from './reasonCode';
import type { Interval } from './time';

// Regression tests for Issue #2: duration boundaries 0 / 120 / 121 minutes.
// They assert the booking decision and reason code, not the message text,
// so they stay valid when Issue #1 changes the validation wording.

const NOW = 540; // 09:00
const START = 720; // 12:00
const bookings = (): Interval[] => [[600, 660]]; // fictional booking 10:00–11:00

const run = (startMin: number, endMin: number, blocked = false, existing: Interval[] = bookings()) =>
  checkAvailability({ startMin, endMin, nowMin: NOW, blocked }, existing);

describe('duration boundaries (Issue #2)', () => {
  it('0 minutes -> unavailable, INVALID_DURATION', () => {
    const r = run(START, START);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('INVALID_DURATION');
  });

  it('120 minutes -> available, AVAILABLE', () => {
    const r = run(START, START + 120);
    expect(r.available).toBe(true);
    expect(r.reasonCode).toBe('AVAILABLE');
  });

  it('121 minutes -> unavailable, INVALID_DURATION', () => {
    const r = run(START, START + 121);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('INVALID_DURATION');
  });

  // The 120-minute limit is checked in two places: availability.ts decides,
  // canBook.ts builds the reason text. They must agree on every boundary.
  it.each([0, 120, 121])('%i minutes: canBook and checkAvailability agree', (duration) => {
    const decision = run(START, START + duration).available;
    const reasons = canBook(START, START + duration, NOW, false, bookings());
    expect(reasons.available).toBe(decision);
    expect(toReasonCode(reasons)).toBe(run(START, START + duration).reasonCode);
  });
});

describe('other rules still hold (retest)', () => {
  it('overlapping booking -> OVERLAP', () => {
    const r = run(630, 690);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('OVERLAP');
  });

  it('blocked room -> BLOCKED', () => {
    const r = run(START, START + 60, true);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('BLOCKED');
  });

  it('adjacent intervals (touching endpoints) -> available', () => {
    expect(run(660, 720).available).toBe(true); // starts when the booking ends
    expect(run(570, 600).available).toBe(true); // ends when the booking starts
  });
});

describe('bookings remain unchanged (AC5)', () => {
  it('no check mutates the existing bookings', () => {
    const existing = bookings();
    const snapshot = JSON.stringify(existing);
    run(START, START, false, existing);
    run(START, START + 120, false, existing);
    run(START, START + 121, false, existing);
    run(630, 690, false, existing);
    run(START, START + 60, true, existing);
    run(660, 720, false, existing);
    expect(JSON.stringify(existing)).toBe(snapshot);
  });
});
