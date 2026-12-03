import { describe, expect, it } from 'vitest';
import { toReasonCode } from './reasonCode';
import type { CanBookResult } from './canBook';

function res(available: boolean, reasons: string[]): CanBookResult {
  return { available, reasons };
}

describe('toReasonCode', () => {
  it('returns AVAILABLE when result is available', () => {
    expect(toReasonCode(res(true, []))).toBe('AVAILABLE');
  });

  it('returns INVALID_INPUT for whole-minutes reason', () => {
    expect(toReasonCode(res(false, ['Start and end times must be whole minutes.']))).toBe('INVALID_INPUT');
  });

  it('returns INVALID_INPUT for bounds reason', () => {
    expect(toReasonCode(res(false, ['Start must be between 00:00 and 24:00.']))).toBe('INVALID_INPUT');
  });

  it('returns INVALID_DURATION for ordering reason (end <= start means duration <= 0)', () => {
    expect(toReasonCode(res(false, ['End must be after start.']))).toBe('INVALID_DURATION');
  });

  it('returns PAST_TIME', () => {
    expect(toReasonCode(res(false, ['Start must be after the current time 09:00.']))).toBe('PAST_TIME');
  });

  it('returns INVALID_DURATION for max-duration reason', () => {
    expect(toReasonCode(res(false, ['Maximum duration is 120 minutes — you selected 300.']))).toBe('INVALID_DURATION');
  });

  it('returns BLOCKED', () => {
    expect(toReasonCode(res(false, ['Room is blocked (maintenance).']))).toBe('BLOCKED');
  });

  it('returns OVERLAP', () => {
    expect(toReasonCode(res(false, ['Overlaps booking 10:00–11:00.']))).toBe('OVERLAP');
  });

  it('respects priority: INVALID_INPUT beats OVERLAP', () => {
    expect(toReasonCode(res(false, ['Start and end times must be whole minutes.', 'Overlaps booking 10:00–11:00.']))).toBe('INVALID_INPUT');
  });

  it('respects priority: PAST_TIME beats INVALID_DURATION', () => {
    expect(toReasonCode(res(false, ['Start must be after the current time 09:00.', 'Maximum duration is 120 minutes — you selected 300.']))).toBe('PAST_TIME');
  });

  it('respects priority: INVALID_DURATION beats BLOCKED', () => {
    expect(toReasonCode(res(false, ['Maximum duration is 120 minutes — you selected 300.', 'Room is blocked (maintenance).']))).toBe('INVALID_DURATION');
  });

  it('respects priority: BLOCKED beats OVERLAP', () => {
    expect(toReasonCode(res(false, ['Room is blocked (maintenance).', 'Overlaps booking 10:00–11:00.']))).toBe('BLOCKED');
  });
});
