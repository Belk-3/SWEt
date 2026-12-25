# Supervision checkpoints

**What actually happened.** The teacher announced the five checkpoints in class. I did not take part in an individual checkpoint review, so no teacher feedback is recorded here. According to the teacher, a few students are selected for a defence of their work. As the integrity rules require ("If something did not happen, say so"), each section below records a **self-check** instead of a teacher review: the checkpoint's criteria, the evidence at that moment, and what changed afterwards. All dates are 6 December 2026 (UTC+5).

## 01 Requirements

- **Teacher review:** not held individually.
- **Criteria:** scope, public and private content, stories, criteria, backlog.
- **Evidence:**
  - `docs/01_requirements.md` and `docs/requirements.csv`: 13 FR, 9 NFR, 8 US, 11 AC (commit `faddd5b`, 17:26);
  - `docs/02_content_privacy.md` (commit `40c45e2`).
- **What changed afterwards:**
  - Iteration 1 review: Almaty was added next to KBTU, and the technologies were added for every project.
  - The Shanyraq link was added after the teammate was told about it.
  - My own re-check corrected two facts: the school is in Taldykorgan, not Almaty; and the next-semester plan is an internship as a network engineer or system administrator, with DevOps as a long-term goal.

## 02 Design

- **Teacher review:** not held individually.
- **Criteria:** sitemap, wireframes, UML, architecture, multilingual plan.
- **Evidence:** `docs/03_design.md` and `docs/diagrams/` (sitemap, wireframes, use-case, sequence and component diagrams), commit `640805e`.
- **What changed afterwards:** in iteration 2 the header became two rows from 768 px up, so that the keyboard order matches the screen (`ai/exchange-03.md`). The design document was updated to match.

## 03 Prototype

- **Teacher review:** not held individually.
- **Criteria:** first deployed or local version, repository structure, identified risks.
- **Evidence:**
  - First local version `3645a51` (`docs/evidence/first-output/`).
  - Iteration 2 `d4c7317`, uploaded to https://bekzhanm.freedev.app.
- **What changed afterwards:** the check of the deployed site found that Kazakh and Russian did not load when InfinityFree's security cookie was stale (risk RK-02 came true). The fix is recorded in `ai/exchange-04.md` and `docs/04_testing.md`.

## 04 Quality

- **Teacher review:** not held individually.
- **Criteria:** traceability, executed tests, defects, agentic review, corrections.
- **Evidence:** `docs/tests.csv`, `docs/04_testing.md`, `docs/05_ai_review.md`.
- **What changed afterwards:** Two failed tests (T-11, T-18) were fixed and re-tested (T-28, T-29). The agentic review gave 8 findings: 6 accepted, 1 corrected, 1 rejected; the fixes and D-06 are in commit 7d24e89.

## 05 Launch

- **Teacher review:** not held individually; demonstration only if I am selected for the defence.
- **Criteria:** public URL, final evidence, reflection, short demonstration.
- **Evidence:** `docs/06_deployment.md`, `docs/07_reflection.md`, tag `v1.0`.
- **What changed afterwards:** Upload 4 (the reviewed version) went live on 6 December 2026; the release is tagged v1.0.
