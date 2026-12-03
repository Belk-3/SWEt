import type { ReasonCode } from '../availability';

export interface ExplainInput {
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: ReasonCode;
}

export interface ExplainOutput {
  explanation: string;
}

export const REASON_CODES: readonly ReasonCode[] = [
  'AVAILABLE',
  'INVALID_INPUT',
  'PAST_TIME',
  'INVALID_DURATION',
  'BLOCKED',
  'OVERLAP',
];

const HH_MM = /^([01]?\d|2[0-3]):[0-5]\d$|^24:00$/;

export interface ValidationError {
  field: string;
  message: string;
}

export function validateInput(input: unknown): ValidationError[] {
  const errors: ValidationError[] = [];
  if (typeof input !== 'object' || input === null) {
    errors.push({ field: 'root', message: 'Input must be an object.' });
    return errors;
  }
  const i = input as Record<string, unknown>;

  if (typeof i.roomLabel !== 'string' || i.roomLabel.trim() === '') {
    errors.push({ field: 'roomLabel', message: 'roomLabel must be a non-empty string.' });
  } else if (i.roomLabel.length > 80) {
    errors.push({ field: 'roomLabel', message: 'roomLabel must be 80 characters or fewer.' });
  }

  if (typeof i.start !== 'string' || !HH_MM.test(i.start)) {
    errors.push({ field: 'start', message: 'start must be a valid HH:MM string.' });
  }
  if (typeof i.end !== 'string' || !HH_MM.test(i.end)) {
    errors.push({ field: 'end', message: 'end must be a valid HH:MM string.' });
  }
  if (typeof i.isAvailable !== 'boolean') {
    errors.push({ field: 'isAvailable', message: 'isAvailable must be a boolean.' });
  }
  if (typeof i.reasonCode !== 'string' || !REASON_CODES.includes(i.reasonCode as ReasonCode)) {
    errors.push({ field: 'reasonCode', message: 'reasonCode must be one of: ' + REASON_CODES.join(', ') });
  }

  return errors;
}

export function validateOutput(output: unknown, isAvailable: boolean): ValidationError[] {
  const errors: ValidationError[] = [];
  if (typeof output !== 'object' || output === null) {
    errors.push({ field: 'root', message: 'Output must be an object.' });
    return errors;
  }
  const o = output as Record<string, unknown>;
  if (typeof o.explanation !== 'string' || o.explanation.trim() === '') {
    errors.push({ field: 'explanation', message: 'explanation must be a non-empty string.' });
    return errors;
  }
  const text = o.explanation.trim();
  if (text.length > 300) {
    errors.push({ field: 'explanation', message: 'explanation must be 300 characters or fewer.' });
  }
  const sentenceCount = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  if (sentenceCount > 2) {
    errors.push({ field: 'explanation', message: 'explanation must be at most 2 sentences.' });
  }
  const lower = text.toLowerCase();
  if (isAvailable && /unavailable|not available/.test(lower)) {
    errors.push({ field: 'explanation', message: 'Available result must not say "unavailable" or "not available".' });
  }
  if (!isAvailable && /\bis available\b|is free\b/.test(lower)) {
    errors.push({ field: 'explanation', message: 'Unavailable result must not say "is available" or "is free".' });
  }
  return errors;
}
