import { describe, expect, it } from 'vitest';
import { toReasonCode, type RuleCode } from './reasonCode';
import { canBook, type CanBookResult } from './canBook';

function res(available: boolean, codes: RuleCode[]): CanBookResult {
  return { available, reasons: codes.map((c) => `message for ${c}`), codes };
}

const EXISTING = [[600, 660]] as const;

describe('toReasonCode', () => {
  it('returns AVAILABLE when result is available', () => {
    expect(toReasonCode(res(true, []))).toBe('AVAILABLE');
  });

  it.each(['INVALID_TIME', 'PAST_TIME', 'TOO_LONG', 'BLOCKED', 'OVERLAP'] as const)('returns %s for a single %s code', (code) => {
    expect(toReasonCode(res(false, [code]))).toBe(code);
  });

  it('respects priority: INVALID_TIME beats OVERLAP', () => {
    expect(toReasonCode(res(false, ['OVERLAP', 'INVALID_TIME']))).toBe('INVALID_TIME');
  });

  it('respects priority: PAST_TIME beats TOO_LONG', () => {
    expect(toReasonCode(res(false, ['TOO_LONG', 'PAST_TIME']))).toBe('PAST_TIME');
  });

  it('respects priority: TOO_LONG beats BLOCKED', () => {
    expect(toReasonCode(res(false, ['BLOCKED', 'TOO_LONG']))).toBe('TOO_LONG');
  });

  it('respects priority: BLOCKED beats OVERLAP', () => {
    expect(toReasonCode(res(false, ['OVERLAP', 'BLOCKED']))).toBe('BLOCKED');
  });
});

describe('canBook emits one code per reason (A5 refactor, risk R4)', () => {
  it('codes and reasons stay aligned', () => {
    const r = canBook(570, 900, 600, true, EXISTING); // past, too long, blocked, overlap
    expect(r.codes).toEqual(['PAST_TIME', 'TOO_LONG', 'BLOCKED', 'OVERLAP']);
    expect(r.codes.length).toBe(r.reasons.length);
  });

  it('end-to-end codes from canBook map to the expected reason code', () => {
    expect(toReasonCode(canBook(660, 720, 540, false, EXISTING))).toBe('AVAILABLE');
    expect(toReasonCode(canBook(500, 560, 540, false, EXISTING))).toBe('PAST_TIME');
    expect(toReasonCode(canBook(660, 900, 540, false, EXISTING))).toBe('TOO_LONG');
    expect(toReasonCode(canBook(660, 720, 540, true, EXISTING))).toBe('BLOCKED');
    expect(toReasonCode(canBook(630, 690, 540, false, EXISTING))).toBe('OVERLAP');
    expect(toReasonCode(canBook(720, 700, 540, false, EXISTING))).toBe('INVALID_TIME');
  });

  it('reason code no longer depends on message wording', () => {
    const r = canBook(660, 720, 540, true, EXISTING);
    const reworded: CanBookResult = { ...r, reasons: ['Room is closed for maintenance.'] };
    expect(toReasonCode(reworded)).toBe('BLOCKED');
  });
});
