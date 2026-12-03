# Background-agent task — Issue #2 (hypothetical)

A bounded task for an asynchronous coding agent. The agent proposes; a human decides.

## Task
Add a regression test for the 121-minute duration limit (Issue #2).
Cover 0, 120 and 121 minutes, overlap, blocked room, adjacent intervals,
and check that existing bookings are unchanged. Assert the decision and
reason code, not the message text. Use only the fictional booking data already in the repo.

## Allowed
- **Files:** create or edit test files only: `practice-13-week14/src/lib/*.test.ts`.
- **Read:** the whole repository, to inspect code.
- **Commands:** `npm ci`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `git` on its own branch.
- **Runtime:** Node.js LTS in an isolated sandbox (container), fresh clone of the repo, time limit 30 minutes.
- **Network:** only the npm registry, for `npm ci`.

## Forbidden
- Editing application code (`src/lib/*.ts` without `.test`, `src/components/`), booking data or configs.
- Reading or adding secrets, `.env` files, tokens or credentials.
- Any access to production systems or real user data.
- Deployment or publishing of any kind.
- Pushing to `main`, merging, approving its own PR, force-push, changing branch protection.
- Adding dependencies.

## Must return
1. A branch `test/duration-121` with commits referencing `#2`.
2. The diff (`git diff main...test/duration-121`).
3. Full logs of `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, real output only.
4. A pull request into `main` with: `Closes #2`, problem, changed files, test evidence, risks.
   If any check fails, the agent reports the failure instead of hiding it.

## Human approval (merge gate)
1. A human reviewer (not the agent, not the PR author) reads the diff against Issue #2's acceptance criteria.
2. The reviewer re-runs `npm ci && npm test` locally and checks the agent's logs match.
3. The reviewer confirms only test files changed (`git diff --stat main...test/duration-121`).
4. Merge only after an Approve review and green tests. Otherwise: NO MERGE, PR stays open, the blocker is written in the PR.

## Rollback
- Before merge: close the PR and delete the branch; `main` is untouched.
- After merge: `git revert <merge-commit>` on a new branch, open a PR, review, merge.
  History is kept; nothing is force-pushed.
