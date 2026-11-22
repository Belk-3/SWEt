import { describe, expect, it } from 'vitest';
import { previewCandidate } from './preview';
import type { Interval } from './time';

const EXISTING: Interval[] = [[600, 660]];

describe('previewCandidate', () => {
  it('returns null when start is null', () => {
    expect(previewCandidate(null, 720, 540, false, EXISTING)).toBeNull();
  });

  it('returns null when end is null', () => {
    expect(previewCandidate(660, null, 540, false, EXISTING)).toBeNull();
  });

  it('returns null when end <= start', () => {
    expect(previewCandidate(720, 720, 540, false, EXISTING)).toBeNull();
    expect(previewCandidate(780, 720, 540, false, EXISTING)).toBeNull();
  });

  it('marks valid=false when nowMin is null', () => {
    const c = previewCandidate(660, 720, null, false, EXISTING);
    expect(c).not.toBeNull();
    expect(c!.valid).toBe(false);
  });

  it('matches canBook for an available slot', () => {
    const c = previewCandidate(660, 720, 540, false, EXISTING);
    expect(c).toEqual({ start: 660, end: 720, valid: true });
  });

  it('matches canBook for an overlapping slot', () => {
    const c = previewCandidate(630, 690, 540, false, EXISTING);
    expect(c).toEqual({ start: 630, end: 690, valid: false });
  });
});
