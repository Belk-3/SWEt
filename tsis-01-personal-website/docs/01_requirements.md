# Requirements baseline

The full list with stable IDs is in [`requirements.csv`](requirements.csv): 13 functional requirements (FR), 9 non-functional requirements (NFR), 8 user stories (US) and 11 acceptance criteria (AC) in Given / When / Then form. This file explains the context behind them.

## Target audience

| Audience | What they need |
| --- | --- |
| KBTU teachers | Check my education, subjects and projects; grade the site against the TSIS requirements |
| Internship employers and recruiters (networking, system administration) | Understand my skills quickly and open my code |
| Classmates and other students | Find my projects and a way to contact me |

Visitors read Kazakh, Russian or English and use both desktop and mobile devices.

## User goals

1. Read the site in their own language and switch language at any moment (US-01, US-02).
2. See my education and completed subjects (US-03).
3. Open my projects' source code (US-04).
4. Move around the site comfortably on a phone (US-05) or with a keyboard (US-07).
5. Contact me without the site storing their data (US-06).
6. Know what the site collects (US-08).

## Scope

In scope: a static personal website in Kazakh, Russian and English with these sections: introduction, education, subjects, activities, projects, plans, contact and privacy (FR-04 to FR-11). Also in scope: a language switcher (FR-01 to FR-03), a responsive navigation menu (FR-12), a contact form that opens the visitor's email app (FR-10), a custom 404 page (FR-13), and deployment to InfinityFree over HTTPS.

## Constraints

- **Deadline:** 6 December 2026, 23:59 (UTC+5). All work happens on that day, so the plan is short and strictly prioritised.
- **Hosting:** InfinityFree free plan with a free subdomain (`bekzhanm.freedev.app`). No paid hosting, domains or AI subscriptions.
- **Technology:** plain HTML, CSS and JavaScript served as static files. No build step and no server-side code, so the `src/` folder can be uploaded to `htdocs` as it is.
- **Automated checks:**
  - `data-testid` language buttons on every main page;
  - `<html lang>` updated on every switch;
  - `data-section` markers;
  - UTF-8, viewport meta and meaningful titles;
  - alt text on every image;
  - no horizontal scroll at 375 px;
  - HTTPS only.
- **Public repository:** no secrets, no private data, including in the commit history.
- **Individual work:** the design and texts must be my own and not similar to other students' sites.

## Risks

| ID | Risk | Likelihood | Impact | Response |
| --- | --- | --- | --- | --- |
| RK-01 | Not finished by the deadline | medium | high | Must-have items first (iteration 1); iteration 2 only after a working, deployed version |
| RK-02 | Hosting problems (new account, DNS, SSL, InfinityFree's browser check) | medium | high | Account and subdomain created first; SSL confirmed active on the subdomain; deploy early and test the public URL |
| RK-03 | Wrong or unnatural Kazakh and Russian translations | medium | medium | I review all three languages myself; same keys in all JSON files |
| RK-04 | AI-generated text invents skills, awards or experience | medium | high | Every claim checked against my CV and transcript before commit |
| RK-05 | Private data published by mistake | low | high | Classification in `02_content_privacy.md`; search for private data before tagging v1.0 |
| RK-06 | Site looks like another student's site | low | high | Own layout, own texts, no copied template |

## Exclusions

- No login or restricted area (`has_auth: false`), so no private content is stored on the site.
- No backend, database, CMS or blog.
- No analytics, no cookies of the site's own (the host's `__test` security cookie is outside the site's control) and no third-party trackers.
- No photographs.
- No languages other than Kazakh, Russian and English.
- No custom domain.

## Backlog and iterations

Priorities follow MoSCoW. Iteration 1 builds a complete, deployable site. Iteration 2 adds the remaining features and the fixes from testing, the agentic review and the user test.

| # | Item | Requirements | Priority | Iteration |
| --- | --- | --- | --- | --- |
| B-01 | Page skeleton with all content sections and `data-section` markers | FR-04 to FR-09, FR-11 | Must | 1 |
| B-02 | Kazakh, Russian and English texts in JSON files; language switcher that updates `<html lang>`, the title and the meta description | FR-01, FR-02, NFR-07, NFR-09 | Must | 1 |
| B-03 | Responsive layout and mobile menu | FR-12, NFR-01, NFR-02 | Must | 1 |
| B-04 | Privacy-safe content checked against the CV | NFR-04 | Must | 1 |
| B-05 | First deployment to InfinityFree over HTTPS | NFR-05, NFR-09 | Must | 1 |
| B-06 | Remember the language; `?lang=` links | FR-03 | Should | 2 |
| B-07 | Contact form with validation in three languages (mailto) | FR-10, NFR-05 | Should | 2 |
| B-08 | Accessibility pass: skip link, focus styles, contrast, reduced motion | NFR-03 | Should | 2 |
| B-09 | Custom 404 page | FR-13 | Could | 2 |
| B-10 | Performance and compatibility checks; fixes from testing and review | NFR-06, NFR-08 | Should | 2 |
| B-11 | Subtle scroll animations | (none) | Could | 2 |

Changes after each teacher supervision checkpoint are recorded in [`08_checkpoints.md`](08_checkpoints.md).
