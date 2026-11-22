import { describe, expect, it } from 'vitest';
import { validateInput, validateOutput } from './contract';
import type { ExplainInput } from './contract';

const GOOD: ExplainInput = {
  roomLabel: 'Room B-204',
  start: '11:00',
  end: '12:00',
  isAvailable: true,
  reasonCode: 'AVAILABLE',
};

describe('validateInput', () => {
  it('accepts valid input', () => {
    expect(validateInput(GOOD)).toEqual([]);
  });

  it('rejects empty roomLabel', () => {
    expect(validateInput({ ...GOOD, roomLabel: '' }).some((e) => e.field === 'roomLabel')).toBe(true);
  });

  it('rejects roomLabel over 80 chars', () => {
    expect(validateInput({ ...GOOD, roomLabel: 'x'.repeat(81) }).some((e) => e.field === 'roomLabel')).toBe(true);
  });

  it('accepts roomLabel of exactly 80 chars', () => {
    expect(validateInput({ ...GOOD, roomLabel: 'x'.repeat(80) })).toEqual([]);
  });

  it('rejects malformed start', () => {
    expect(validateInput({ ...GOOD, start: '25:00' }).some((e) => e.field === 'start')).toBe(true);
    expect(validateInput({ ...GOOD, start: 'abc' }).some((e) => e.field === 'start')).toBe(true);
  });

  it('rejects malformed end', () => {
    expect(validateInput({ ...GOOD, end: '12:60' }).some((e) => e.field === 'end')).toBe(true);
  });

  it('rejects unknown reasonCode', () => {
    expect(validateInput({ ...GOOD, reasonCode: 'NOPE' as never }).some((e) => e.field === 'reasonCode')).toBe(true);
  });

  it('rejects non-boolean isAvailable', () => {
    expect(validateInput({ ...GOOD, isAvailable: 'yes' as never }).some((e) => e.field === 'isAvailable')).toBe(true);
  });
});

describe('validateOutput', () => {
  it('accepts valid output', () => {
    expect(validateOutput({ explanation: 'Room is available.' }, true)).toEqual([]);
  });

  it('rejects empty explanation', () => {
    expect(validateOutput({ explanation: '' }, true).length).toBeGreaterThan(0);
  });

  it('rejects text over 300 chars', () => {
    expect(validateOutput({ explanation: 'x'.repeat(301) }, true).some((e) => e.field === 'explanation')).toBe(true);
  });

  it('rejects more than 2 sentences', () => {
    expect(validateOutput({ explanation: 'One. Two. Three.' }, true).some((e) => e.field === 'explanation')).toBe(true);
  });

  it('rejects available result saying unavailable', () => {
    expect(validateOutput({ explanation: 'Room is unavailable.' }, true).some((e) => e.field === 'explanation')).toBe(true);
  });

  it('rejects unavailable result saying is available', () => {
    expect(validateOutput({ explanation: 'Room is available.' }, false).some((e) => e.field === 'explanation')).toBe(true);
  });

  it('accepts unavailable result saying unavailable is not the case', () => {
    expect(validateOutput({ explanation: 'Room is not available.' }, false)).toEqual([]);
  });

  it('accepts end 24:00', () => {
    expect(validateInput({ ...GOOD, end: '24:00' })).toEqual([]);
  });

  it('rejects 24:01 and 25:00', () => {
    expect(validateInput({ ...GOOD, end: '24:01' }).some((e) => e.field === 'end')).toBe(true);
    expect(validateInput({ ...GOOD, start: '25:00' }).some((e) => e.field === 'start')).toBe(true);
  });
});
