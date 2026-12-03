# Project memory

## Product intent & audience

- Smart Campus room availability checker: one room, fictional booking data, fixed preview scenario.
- Users check room availability against stored fictional bookings; no booking creation.

## Brand personality & voice

- Not yet inferred from UI/design work.

## Visual design & UX direction

- Must support usable desktop and mobile layout (AC6).
- Clear availability feedback required.
- Tech stack: Vite + React (JSX), Tailwind CSS, React hooks, Lucide React icons.
- Path alias `@/` → `src/` for imports.

## Decisions, constraints & rationale

- `canBook.ts` is the single source of truth for booking validity; avoid duplicated validation logic.
- Booking fixtures must not be mutated during checks.
- No backend, database SDK (e.g. Supabase), login, or booking creation.
- Preserve existing validation messages and their order.
- AGENTS.md lives at project root only; duplicate `src/AGENTS.md` was deleted.
- Verification gate: `npm test`, `npm run typecheck`, `npm run lint`, `npm run build` must all pass before acceptance; paste real output.
- Human review gate on diff and test output before accepting/publishing.
- Forbidden: secrets/credentials, database SDKs, publishing/deploying without approval, edits outside requested scope.

## Open questions & assumptions

- Pre-existing lint failure: unused `DAY_START` in `src/components/DayTimeline.tsx` blocks the all-four-pass verification gate; fix deferred as out-of-scope pending user approval.