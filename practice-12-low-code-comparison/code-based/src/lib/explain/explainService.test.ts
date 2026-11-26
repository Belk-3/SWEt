import { describe, expect, it } from 'vitest';
import { explainAvailability } from './explainService';
import { mockAdapter } from './mockAdapter';
import type { ExplainInput } from './contract';

const AVAILABLE_INPUT: ExplainInput = {
  roomLabel: 'Room B-204',
  start: '11:00',
  end: '12:00',
  isAvailable: true,
  reasonCode: 'AVAILABLE',
};

const OVERLAP_INPUT: ExplainInput = {
  ...AVAILABLE_INPUT,
  isAvailable: false,
  reasonCode: 'OVERLAP',
};

const INVALID_DURATION_INPUT: ExplainInput = {
  ...AVAILABLE_INPUT,
  isAvailable: false,
  reasonCode: 'INVALID_DURATION',
};

describe('explainAvailability', () => {
  it('returns llm source on success', async () => {
    const r = await explainAvailability(AVAILABLE_INPUT);
    expect(r.source).toBe('llm');
    expect(r.explanation.length).toBeGreaterThan(0);
  });

  it('returns fallback on adapter error', async () => {
    const r = await explainAvailability(AVAILABLE_INPUT, mockAdapter, 3000, { mode: 'error' });
    expect(r.source).toBe('fallback');
    expect(r.explanation.length).toBeGreaterThan(0);
  });

  it('returns fallback on timeout', async () => {
    const r = await explainAvailability(AVAILABLE_INPUT, mockAdapter, 50, { mode: 'timeout', delayMs: 0 });
    expect(r.source).toBe('fallback');
    expect(r.explanation.length).toBeGreaterThan(0);
  });

  it('returns fallback on invalid output (contradiction)', async () => {
    const badAdapter = {
      async generate(): Promise<{ explanation: string }> {
        return { explanation: 'Room is unavailable.' };
      },
    };
    const r = await explainAvailability(AVAILABLE_INPUT, badAdapter);
    expect(r.source).toBe('fallback');
  });

  it('returns fallback on invalid input', async () => {
    const bad = { ...AVAILABLE_INPUT, roomLabel: '' };
    const r = await explainAvailability(bad);
    expect(r.source).toBe('fallback');
  });

  it('uses overlap template for overlap reason', async () => {
    const r = await explainAvailability(OVERLAP_INPUT);
    expect(r.explanation.toLowerCase()).toContain('overlap');
  });

  it('returns llm source for a 23:00–24:00 available slot', async () => {
    const r = await explainAvailability({ ...AVAILABLE_INPUT, start: '23:00', end: '24:00' });
    expect(r.source).toBe('llm');
    expect(r.explanation).toContain('23:00');
    expect(r.explanation).toContain('24:00');
  });

  it('uses invalid-duration template for INVALID_DURATION reason', async () => {
    const r = await explainAvailability(INVALID_DURATION_INPUT);
    expect(r.source).toBe('llm');
    expect(r.explanation.toLowerCase()).toContain('duration');
  });
});
