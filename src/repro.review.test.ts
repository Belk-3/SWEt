// Reproduction tests for review findings (local only, written by the human reviewer).
import { describe, expect, it, vi } from 'vitest';
import { canBook } from './lib/canBook';
import { toReasonCode } from './lib/reasonCode';
import { validateInput } from './lib/explain/contract';
import { explainAvailability } from './lib/explain/explainService';
import { minutesToHHMM, hhmmToMinutes } from './lib/time';
import type { ReasonCode } from './lib/reasonCode';

// A5 / M1 (risk R1): this test used to assert the *bug* (24:00 rejected -> fallback).
// The bug was fixed in Practice 11, so the old assertion failed and kept the suite red.
// It is now a regression test that guards the fixed behaviour (AC-2).
describe('F-24:00 — valid slot ending at 24:00 (regression, fixed)', () => {
  it('canBook says available and the explain contract accepts "24:00" (AI explanation, no fallback)', async () => {
    const r = canBook(1320, 1440, 540, false, [[600, 660]]);
    expect(r.available).toBe(true);
    const input = {
      roomLabel: 'Room B-204',
      start: minutesToHHMM(1320),
      end: minutesToHHMM(1440),
      isAvailable: true,
      reasonCode: toReasonCode(r),
    };
    expect(input.end).toBe('24:00');
    expect(validateInput(input)).toEqual([]); // accepted
    const out = await explainAvailability(input);
    expect(out.source).toBe('llm');
    expect(out.explanation).toContain('22:00 to 24:00');
  });
});

describe('F-INVENTED — unparseable start becomes "00:00"', () => {
  it('App passes minutesToHHMM(startMin ?? 0), so the explanation mentions a time the user never entered', async () => {
    const startMin = hhmmToMinutes('ab:cd'); // null
    expect(startMin).toBeNull();
    const out = await explainAvailability({
      roomLabel: 'Room B-204',
      start: minutesToHHMM(startMin ?? 0), // same expression as App.tsx handleExplain
      end: '12:00',
      isAvailable: false,
      reasonCode: 'INVALID_TIME',
    });
    expect(out.explanation).toContain('00:00');
  });
});

describe('F-CRASH — unknown reasonCode', () => {
  it('fallbackExplanation throws instead of returning a safe fallback', async () => {
    await expect(
      explainAvailability({
        roomLabel: 'Room B-204',
        start: '11:00',
        end: '12:00',
        isAvailable: false,
        reasonCode: 'SOMETHING_ELSE' as ReasonCode,
      })
    ).rejects.toThrow();
  });
});

describe('F-TIMER — timeout timer is never cleared', () => {
  it('a 3000 ms timer is still pending after a successful call', async () => {
    vi.useFakeTimers();
    const p = explainAvailability({
      roomLabel: 'Room B-204',
      start: '11:00',
      end: '12:00',
      isAvailable: true,
      reasonCode: 'AVAILABLE',
    });
    // let the adapter promise resolve (microtasks only)
    for (let i = 0; i < 5; i++) await Promise.resolve();
    const res = await p;
    expect(res.source).toBe('llm');
    expect(vi.getTimerCount()).toBe(1); // the 3000 ms timer is still pending
    vi.useRealTimers();
  });
});

describe('F-3 — inconsistent isAvailable/reasonCode', () => {
  it('fallback text says "is available" for an unavailable status', async () => {
    const out = await explainAvailability({
      roomLabel: 'R', start: '11:00', end: '12:00', isAvailable: false, reasonCode: 'AVAILABLE',
    });
    expect(out.explanation.toLowerCase()).toContain('is available');
  });
});

describe('F-5 — contradiction check is keyword-based', () => {
  it('an unavailable explanation saying "you can book this available slot" passes validateOutput', async () => {
    const { validateOutput } = await import('./lib/explain/contract');
    expect(validateOutput({ explanation: 'You can book this available slot now.' }, false)).toEqual([]);
  });
});
