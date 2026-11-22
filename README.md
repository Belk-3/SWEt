# Smart Campus — Room Availability Checker

A small React + TypeScript app (Vite, Tailwind) that checks whether **Room B-204** can be booked for a time slot today.
It uses fictional booking data (10:00–11:00) and a simulated current time. It does **not** create or store bookings.

## Features
- Availability check with clear reasons (past time, over 120 min, blocked room, overlap, invalid input).
- Day timeline (08:00–20:00) with the existing booking, "now" marker and a preview of the requested slot.
- "Explain availability" — a short mock-AI explanation of the result, validated and with a deterministic fallback.
- Light/dark mode, desktop and mobile layout.

## Run locally
```bash
npm ci          # install pinned dependencies from package-lock.json
npm run dev     # http://localhost:5173
```

## Checks
| Command | What it does |
|---|---|
| `npm test` | Vitest unit + regression tests |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (1 known pre-existing error, see AGENTS.md §9) |
| `npm run build` | Production build to `dist/` |

## Project structure
```
src/
  App.tsx                 state + wiring
  components/             UI only (Header, BookingForm, DayTimeline, ResultPanel)
  lib/canBook.ts          booking rules — single source of truth
  lib/reasonCode.ts       one reason code per result
  lib/time.ts             HH:MM <-> minutes
  lib/preview.ts          timeline preview
  lib/explain/            explain feature (contract, service, mock adapter, input builder)
```

## Working with AI agents
See [AGENTS.md](AGENTS.md) for architecture, safe commands, forbidden actions and review gates.
