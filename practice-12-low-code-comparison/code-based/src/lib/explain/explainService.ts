import type { ExplainInput, ExplainOutput } from './contract';
import { validateInput, validateOutput } from './contract';
import { fallbackExplanation, mockAdapter, type MockAdapter, type MockOptions } from './mockAdapter';

export type ExplainSource = 'llm' | 'fallback';

export interface ExplainResult {
  explanation: string;
  source: ExplainSource;
}

export async function explainAvailability(
  input: ExplainInput,
  adapter: MockAdapter = mockAdapter,
  timeoutMs = 3000,
  options?: MockOptions
): Promise<ExplainResult> {
  const inputErrors = validateInput(input);
  if (inputErrors.length > 0) {
    return { explanation: fallbackExplanation(input), source: 'fallback' };
  }

  try {
    const timer = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Timeout')), timeoutMs)
    );
    const output: ExplainOutput = await Promise.race([
      adapter.generate(input, options),
      timer,
    ]);

    const outputErrors = validateOutput(output, input.isAvailable);
    if (outputErrors.length > 0) {
      return { explanation: fallbackExplanation(input), source: 'fallback' };
    }
    return { explanation: output.explanation, source: 'llm' };
  } catch {
    return { explanation: fallbackExplanation(input), source: 'fallback' };
  }
}
