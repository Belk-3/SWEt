import { describe, expect, it } from 'vitest';
import { buildExplainInput } from './buildInput';
import { explainAvailability } from './explainService';
import { canBook, type CanBookResult } from '../canBook';
import { hhmmToMinutes } from '../time';

const ROOM = 'Room B-204';
const EXISTING = [[600, 660]] as const;
const INVALID: CanBookResult = {
  available: false,
  reasons: ['Start time must be in HH:MM format.'],
  codes: ['INVALID_TIME'],
};

describe('buildExplainInput (A5 / M2, risk R6)', () => {
  it('normalises parsed times to HH:MM', () => {
    const r = canBook(660, 720, 540, false, EXISTING);
    const input = buildExplainInput(ROOM, '11:00', '12:00', 660, 720, r);
    expect(input).toEqual({ roomLabel: ROOM, start: '11:00', end: '12:00', isAvailable: true, reasonCode: 'AVAILABLE' });
  });

  it('keeps 24:00 for an end-of-day slot', () => {
    const r = canBook(1320, 1440, 540, false, EXISTING);
    expect(buildExplainInput(ROOM, '22:00', '24:00', 1320, 1440, r).end).toBe('24:00');
  });

  it('does not invent 00:00 for an unparseable start', async () => {
    const startMin = hhmmToMinutes('9');
    expect(startMin).toBeNull();
    const input = buildExplainInput(ROOM, '9', '12:00', startMin, 720, INVALID);
    expect(input.start).toBe('9');
    const out = await explainAvailability(input);
    // the template legitimately says "within 00:00–24:00", so check the slot itself
    expect(out.explanation).not.toContain('Check that 00:00 and');
    expect(out.explanation).toContain('Check that 9 and 12:00');
  });

  it('shows (empty) for an empty field', () => {
    expect(buildExplainInput(ROOM, '   ', '12:00', null, 720, INVALID).start).toBe('(empty)');
  });

  it('caps very long typed input', () => {
    const long = 'x'.repeat(500);
    expect(buildExplainInput(ROOM, long, '12:00', null, 720, INVALID).start).toBe(`${'x'.repeat(16)}…`);
  });
});
