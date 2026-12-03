import type { ExplainInput, ExplainOutput } from './contract';
import type { ReasonCode } from '../availability';

export interface MockOptions {
  delayMs?: number;
  mode?: 'ok' | 'error' | 'timeout';
}

export interface MockAdapter {
  generate(input: ExplainInput, options?: MockOptions): Promise<ExplainOutput>;
}

const TEMPLATES: Record<ReasonCode, (i: ExplainInput) => string> = {
  AVAILABLE: (i) => `${i.roomLabel} is available from ${i.start} to ${i.end}. The slot meets all booking rules.`,
  INVALID_INPUT: (i) => `The requested time for ${i.roomLabel} is invalid. Check that ${i.start} and ${i.end} are whole minutes within 00:00–24:00 and that end is after start.`,
  PAST_TIME: (i) => `The start time ${i.start} for ${i.roomLabel} is not after the current time. Pick a start later than now.`,
  INVALID_DURATION: (i) => `The slot ${i.start}–${i.end} for ${i.roomLabel} has an invalid duration. Duration must be greater than 0 and at most 120 minutes.`,
  BLOCKED: (i) => `${i.roomLabel} is blocked for maintenance during ${i.start}–${i.end}. Choose a different time or room.`,
  OVERLAP: (i) => `The slot ${i.start}–${i.end} for ${i.roomLabel} overlaps an existing booking. Choose a non-overlapping time.`,
};

export const mockAdapter: MockAdapter = {
  async generate(input: ExplainInput, options?: MockOptions): Promise<ExplainOutput> {
    const mode = options?.mode ?? 'ok';
    const delay = options?.delayMs ?? 0;
    if (delay > 0) await new Promise((r) => setTimeout(r, delay));
    if (mode === 'error') throw new Error('Mock adapter error.');
    if (mode === 'timeout') await new Promise(() => {}); // never resolves
    const text = TEMPLATES[input.reasonCode](input);
    return { explanation: text };
  },
};

export function fallbackExplanation(input: ExplainInput): string {
  return TEMPLATES[input.reasonCode](input);
}
