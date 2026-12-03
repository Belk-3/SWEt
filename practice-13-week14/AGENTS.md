# Project
Smart Campus room availability checker.
One room, fictional booking data, fixed preview scenario.

# Project constraints
- Preserve existing booking behavior.
- Do not add a backend, database, login or booking creation.

# Acceptance contract
- AC1: Reject invalid or past times. Start must be strictly after the simulated now (start equal to now is not allowed), start must be less than end, both must be within 00:00-24:00, and both must be whole minutes.
- AC2: Duration must not exceed 120 minutes.
- AC3: Reject blocked-room requests.
- AC4: Reject overlap with an existing booking. Touching endpoints are allowed (a slot that ends exactly when an existing booking starts, or starts exactly when an existing booking ends, is not an overlap).
- AC5: Stored fictional booking data stays unchanged during checks.
- AC6: Provide clear availability feedback and a usable desktop and mobile layout.

# Engineering rules
- Prefer minimal and safe changes.
- Keep canBook.ts as the single source of truth for booking validity.
- Avoid duplicated booking validation logic.
- Do not mutate booking fixtures.
- Avoid unnecessary design patterns and dependencies.
- Preserve existing validation messages and their order.
- Do not add the Supabase client or any database SDK to dependencies.

# Safe commands
- npm test
- npm run typecheck
- npm run lint
- npm run build

# Verification
- Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`. All four must pass before proposing acceptance.
- Paste the real command output; do not summarize or fabricate results.
- Add regression tests for booking rules.
- Report every changed file and explain why.
- Never claim tests passed without running them.

# Forbidden actions
- Do not introduce secrets or credentials.
- Do not add database SDKs or backend services.
- Do not publish or deploy without explicit human approval.
- Do not edit files outside the requested scope.

# Review gate
- A human reviews the diff and the test output before any change is accepted or published.

# Explain availability feature
- The LLM only explains an existing canBook result; it never decides availability or changes bookings.
- canBook.ts remains the single source of truth for booking validity; reasonCode.ts derives codes from its output only.
- Mock mode only: no network calls, no API keys in the browser; any future real adapter must keep secrets server-side.
- Explanations are validated for length, sentence count, and consistency with the availability status; failures fall back to deterministic text.
