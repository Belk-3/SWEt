# AI workflow and agentic review

## AI workflow

I used Claude Code (model `claude-opus-5-5`, Claude Opus 5.5) in two sessions of the Claude desktop app:

1. **Planning session.** It read the assignment and made the plan (exchange 01). It also helped me draft the documents in `docs/`, which I reviewed and corrected; those drafting messages are not copied into `ai/`. It checked the deployed site in its browser, and that check found defects D-01 to D-04.
2. **Development session.** It was opened in the repository folder, so its only context was `AGENTS.md` and `docs/`, not my personal notes. It wrote all the code: implementation in exchanges 02 and 03, then debugging (04), refactoring (05), testing (06) and the agentic review (07). Exchange 07 was added after the submission, from the exported transcript.

All exchanges, with exact prompts and complete responses, are in `ai/exchange-01.md` to `ai/exchange-07.md`.

## Context given to the agent

The review prompt did not just say "review my code". It gave the agent:

- **Files to read:**
  - `AGENTS.md`: scope, commands, conventions, required markers;
  - `docs/requirements.csv`: FR, NFR and AC with stable IDs;
  - `docs/02_content_privacy.md`: what may and may not be published;
  - `docs/03_design.md`: architecture and decisions;
  - `docs/tests.csv`: test results, including the two FAILs.
- **The code and the live site:** `src/` and https://bekzhanm.freedev.app.
- **Review criteria:**
  - the requirements and acceptance criteria;
  - security: HTTPS, input handling, how the `mailto:` link is built, external links, secrets;
  - accessibility (WCAG 2.1 AA);
  - maintainability: duplication, naming, comments, the asset version string, JSON key parity;
  - the hosting provider's behaviour: the security check and caching.
- **Output format:** 6 to 10 findings, each with ID, file and line, problem, impact, fix, severity and a way to verify it. Uncertain findings had to be marked, and the list was not to be padded.

The agent returned 8 findings (3 medium, 5 low). It also listed what it checked and found fine: `mailto:` encoding, no `innerHTML`, external links, HTTPS, key parity, the recovery from the security check, and accessibility basics.

## Review findings

I checked every finding myself before deciding. Summary: 6 accepted, 1 corrected, 1 rejected.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | AC-11, NFR-04 and the design say "no cookies", but the live site has InfinityFree's `__test` cookie. Reword the documents, not the site | accepted | Confirmed by T-11 (FAIL): the site text was right, but the requirement was out of date | `docs/requirements.csv` (AC-11, NFR-04), `docs/01_requirements.md`, `docs/03_design.md`; re-test T-28 PASS |
| R-02 | Browsers that cached the page before `86309bf` keep old files. Hard-reload (Ctrl+F5) every device; add a post-upload check | corrected | The post-upload check is useful, but a hard reload is not needed. One normal reload is enough, because the server now sends `Cache-Control: no-cache` for HTML. I verified this in T-29 | T-29 PASS, `docs/evidence/test-run.md#t-29`; post-upload step in `README.md` and `AGENTS.md` (7d24e89) |
| R-03 | A 1000-letter Cyrillic message makes a `mailto:` link of about 6,000 characters, which some email apps cut off. Lower `maxlength` | accepted | The arithmetic is right (one Cyrillic letter is 6 characters after URL encoding). 300 letters brings the link down to about 2,000 characters (2,052 for 300 Kazakh letters) | `src/index.html` `maxlength="300"` (7d24e89); form tests T-08, T-09 |
| R-04 | Every JSON parse error is treated as the host's security check, so a typo in a dictionary would cause a pointless reload | accepted | Confirmed by reading `src/assets/js/i18n.js`: `notJson` was set for any parse error | `src/assets/js/i18n.js` (7d24e89); T-17 re-run |
| R-05 | `window.siteI18n` and `t()` are never used, and the comment says they serve `main.js` | accepted | Confirmed with `grep -rn siteI18n src`: only defined, never called | `src/assets/js/i18n.js` (7d24e89) |
| R-06 | The contact address appears in 6 places; move it out of the translated sentences | rejected | In Kazakh the address sits inside the sentence and takes a case ending ("…student@example.com мекенжайына жазыңыз"). Splitting it into a separate element would make the Kazakh and Russian sentences unnatural. The address rarely changes, and `grep -rn "kbtu.kz" src` finds every copy | `src/assets/i18n/kk.json` (`form.opened`); no change |
| R-07 | Add basic security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`; no full CSP | accepted | The live site sent none of them. They are cheap and do not affect the host's check page. CSP was left out because it might block InfinityFree's inline check script | `src/.htaccess` (7d24e89); response headers on the live site; T-17 re-run |
| R-08 | Sections that have not faded in yet may hide the focus ring from keyboard users for 600 ms | accepted | Plausible and not tested before (the test browser used reduced motion). A one-line CSS rule removes the risk | `src/assets/css/style.css` `:focus-within` rule (7d24e89) |

In the same step I also fixed defect **D-06** from the user test: the name is now «Бекжан М.» in the Kazakh and Russian versions.

## Evaluation of the AI tool

**What worked well.**
- **Speed.** The first working version of the site appeared in about fifteen minutes (exchange 02). It already had all eight sections, the three languages and the required markers.
- **Following the rules.** The agent kept to the constraints in `AGENTS.md`: no frameworks, no external requests, no new storage. It did not invent skills, grades or awards.
- **Debugging.** Given exact steps and evidence, it found the root cause of the language failure on InfinityFree quickly and added a guard against a reload loop (exchange 04).
- **Self-review.** Its review of its own code was useful: 6 of 8 findings were accepted as they were.

**Where it needed me.**
- **Facts about me.** The AI cannot know them. Both wrong facts in the first version (school city and plans) came from my own inventory, and only I could correct them.
- **The real host.** It could not foresee how the hosting provider behaves. Local tests passed, and both main defects (D-01, D-04) appeared only on the live site.
- **Its own test browser.** Its checks were limited by that browser: reduced motion, an intercepted `mailto:` and blocked new tabs. I covered these gaps by hand and with a human tester.
- **Bad advice.** Two review findings needed my judgement. R-02 asked for more than was needed (a hard reload), and R-06 would have broken the Kazakh grammar.
- **Git workflow.** The agent proposed a feature branch (`feat/site-iteration-1`) and I agreed without reading closely. My first push then went to `main`, which did not have the new code yet. I merged the branch into `main`, and since then I check the branch before every push.

**How I verified the output.** I read every diff before committing. I checked the live site in Firefox and on an iPhone in two browsers, and asked a classmate to test it. I searched the repository and its history for private data. The review fixes were tested locally by the agent, and the security headers and T-17 were checked again on the live site (exchange 07).

**Overall.** The agent wrote all of the code, and I wrote the requirements, the content and the decisions. The quality of its output followed the quality of my context: a vague first prompt gave a plan, while precise prompts with file references, constraints and evidence gave working code.
