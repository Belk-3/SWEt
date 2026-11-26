import { hhmmToMinutes } from './time';

export interface ParsedInputs {
  startMin: number | null;
  endMin: number | null;
  nowMin: number | null;
}

export interface ValidateInput {
  start: string;
  durationMinutes: string;
  now: string;
}

export function parseInputs(input: ValidateInput): ParsedInputs {
  const startMin = hhmmToMinutes(input.start);

  const durationRaw = input.durationMinutes.trim();
  let durationMin: number | null = null;
  if (durationRaw !== '' && /^-?\d+$/.test(durationRaw)) {
    durationMin = parseInt(durationRaw, 10);
  }

  const nowMin = hhmmToMinutes(input.now);

  let endMin: number | null = null;
  if (startMin !== null && durationMin !== null) {
    endMin = startMin + durationMin;
  }

  return { startMin, endMin, nowMin };
}

