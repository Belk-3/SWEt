import { describe, expect, it } from 'vitest';
import { checkAvailability } from './availability';
import type { Interval } from './time';

const NOW = 540; // 09:00
const BOOKINGS: Interval[] = [[600, 660]]; // 10:00–11:00

describe('checkAvailability', () => {
  it('T1: 12:00 / 60 -> AVAILABLE', () => {
    const r = checkAvailability({ startMin: 720, endMin: 780, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(true);
    expect(r.reasonCode).toBe('AVAILABLE');
  });

  it('T2: 10:30 / 60 -> OVERLAP', () => {
    const r = checkAvailability({ startMin: 630, endMin: 690, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('OVERLAP');
    expect(r.message).toBe('Unavailable');
  });

  it('T3: 12:00 / 60, blocked -> BLOCKED', () => {
    const r = checkAvailability({ startMin: 720, endMin: 780, nowMin: NOW, blocked: true }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('BLOCKED');
    expect(r.message).toBe('Unavailable');
  });

  it('T4: 12:00 / 0 -> INVALID_DURATION', () => {
    const r = checkAvailability({ startMin: 720, endMin: 720, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('INVALID_DURATION');
    expect(r.message).toBe('Invalid input');
  });

  it('T5: 12:00 / 121 -> INVALID_DURATION', () => {
    const r = checkAvailability({ startMin: 720, endMin: 841, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('INVALID_DURATION');
    expect(r.message).toBe('Duration too long: 121 min (max 120)'); // Issue #1: was 'Invalid input'
  });

  it('T6: 08:00 / 30 -> PAST_TIME', () => {
    const r = checkAvailability({ startMin: 480, endMin: 510, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('PAST_TIME');
    expect(r.message).toBe('Invalid input');
  });

  it('T7: 11:00 / 60 -> AVAILABLE (adjacent, touching endpoints allowed)', () => {
    const r = checkAvailability({ startMin: 660, endMin: 720, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(true);
    expect(r.reasonCode).toBe('AVAILABLE');
  });

  it('T8: bookings fixture still deep-equals [[600, 660]] after T1–T7', () => {
    const frozen: Interval[] = [[600, 660]];
    const snapshot = JSON.stringify(frozen);
    checkAvailability({ startMin: 720, endMin: 780, nowMin: NOW, blocked: false }, frozen);
    checkAvailability({ startMin: 630, endMin: 690, nowMin: NOW, blocked: false }, frozen);
    checkAvailability({ startMin: 720, endMin: 780, nowMin: NOW, blocked: true }, frozen);
    checkAvailability({ startMin: 720, endMin: 720, nowMin: NOW, blocked: false }, frozen);
    checkAvailability({ startMin: 720, endMin: 841, nowMin: NOW, blocked: false }, frozen);
    checkAvailability({ startMin: 480, endMin: 510, nowMin: NOW, blocked: false }, frozen);
    checkAvailability({ startMin: 660, endMin: 720, nowMin: NOW, blocked: false }, frozen);
    expect(JSON.stringify(frozen)).toBe(snapshot);
    expect(frozen).toEqual([[600, 660]]);
  });

  it('returns INVALID_INPUT when startMin is null', () => {
    const r = checkAvailability({ startMin: null, endMin: 780, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('INVALID_INPUT');
    expect(r.message).toBe('Invalid input');
  });

  it('returns INVALID_INPUT when end exceeds 24:00', () => {
    const r = checkAvailability({ startMin: 1380, endMin: 1450, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('INVALID_INPUT');
  });

  it('R1: 08:00 / 0 -> PAST_TIME (past beats invalid duration)', () => {
    const r = checkAvailability({ startMin: 480, endMin: 480, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('PAST_TIME');
  });

  it('R2: 08:00 / -30 -> PAST_TIME (past beats invalid duration)', () => {
    const r = checkAvailability({ startMin: 480, endMin: 450, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('PAST_TIME');
  });

  it('R3: 00:00 / -30 -> PAST_TIME (past beats invalid duration)', () => {
    const r = checkAvailability({ startMin: 0, endMin: -30, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('PAST_TIME');
  });

  it('R4: 24:00 / 0 -> INVALID_INPUT (24:00 start is not a valid time of day)', () => {
    const r = checkAvailability({ startMin: 1440, endMin: 1440, nowMin: NOW, blocked: false }, BOOKINGS);
    expect(r.available).toBe(false);
    expect(r.reasonCode).toBe('INVALID_INPUT');
  });
});
