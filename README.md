# Software Engineering — course work

Practices and assignments from the **CSCI2208 Software Engineering** course (KBTU, Fall 2026).
The course is about AI-assisted development: defining requirements first, generating prototypes with AI tools
(Bolt.new, Claude), and then checking, refactoring and testing what the AI produced.

Most of the work revolves around one running example — a **Smart Campus Room Availability Checker**:
a page that tells a student whether a study room can be booked for a given time slot
(no overlaps with existing bookings, max 120 minutes, not in the past, room not blocked).

**Stack:** TypeScript · React · Vite · Tailwind CSS · Vitest · Python (unittest) · PlantUML

## Contents

| Folder | Topic | What's inside |
| --- | --- | --- |
| [`practice-02-prompt-design`](practice-02-prompt-design) | Prompt design | One task, four prompts: AI-generated Python kept unchanged and compared with a shared test harness |
| [`practice-04-uml`](practice-04-uml) | UML modeling | Use case, class and sequence diagrams for the room booking system (PlantUML + PNG) |
| [`assignment-02-uml`](assignment-02-uml) | AI-assisted UML | Class and sequence diagrams for a university course registration system |
| [`practice-06-vibe-coding`](practice-06-vibe-coding) | Vibe coding | Evidence log: user story and acceptance criteria written first, then a Bolt.new prototype and its cleanup |
| [`practice-07-testing-ai-code`](practice-07-testing-ai-code) | Testing AI-generated code | First vs. improved Vitest suite, mutation testing results, UI screenshots |
| [`assignment-03-ai-prototype`](assignment-03-ai-prototype) | AI prototype + tests | Booking rules in Python (v1 → final, 23 unit tests) and the Bolt.new prototype before/after fixes, with screenshots |
| [`practice-09-smart-campus`](practice-09-smart-campus) | Minimal refactoring | Bolt.new project with the booking logic extracted into `src/lib` and covered by tests |
| [`assignment-04-smart-campus`](assignment-04-smart-campus) | Extend & refactor | Final version: room finder, filters, modular structure, 32 passing tests vs. the original prototype |
| [`practice-10-risk-review`](practice-10-risk-review) | Risk review | Read-only AI risk review, verified locally; two mitigations (preview contradiction, unused vulnerable dependency) and a stricter AGENTS.md |
| [`practice-11-explain-availability`](practice-11-explain-availability) | AI-enabled feature | "Explain availability" with a mock LLM adapter, input/output validation, timeout and fallback; review and fixes |
| [`practice-12-low-code-comparison`](practice-12-low-code-comparison) | Code-based vs low-code | The same checker built in Bolt.new (React) and Power Apps (Power Fx) from one contract; same 8 tests, a differential test that caught a priority bug in the AI-generated code, security checklist |
| [`assignment-05`](assignment-05) | Risk governance | Agent-readiness audit, AGENTS.md, risk register, one refactoring, two verified mitigations, release decision (5 commits from baseline to final) |
| [`tsis-01-personal-website`](tsis-01-personal-website) | Individual project | Trilingual personal website (KK/RU/EN, plain HTML/CSS/JS) built with Claude Code: requirements, design, 29 tests, seven AI exchanges, an agentic review with a decision on every finding |

## Running a project

Each React project is a standard Vite app:

```bash
cd assignment-05
npm ci
npm run dev     # start the app
npm test        # run the tests
```

The Python part:

```bash
cd assignment-03-ai-prototype/python
python -m unittest test_booking.py
```

All room and booking data in these projects is fictional.
