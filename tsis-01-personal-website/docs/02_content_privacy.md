# Content, privacy and ethics

## Content inventory (kk, ru, en)

Every item below appears in all three languages (Kazakh, Russian, English). The "Lang" column shows the translation status. Proper names (KBTU, GitHub, Huawei, Coursera, project names) stay in their original form in every language.

| ID | Section (`data-section`) | Item | Source | Owner | Lang (kk / ru / en) |
| --- | --- | --- | --- | --- | --- |
| C-01 | intro | Display name "Bekzhan M" and a one-paragraph introduction | my own text | me | planned |
| C-02 | intro | Languages I speak: Kazakh C2, Russian C2, English B2+, Turkish B1 | my own text | me | planned |
| C-03 | education | KBTU (Almaty), bachelor programme "Computer Systems and Software", 3rd year | my own text | me | planned |
| C-04 | education | Previous school: Kazakh-Turkish Lyceum (KTL), Taldykorgan, physics and mathematics track | my own text | me | planned |
| C-05 | subjects | Completed IT subjects with short descriptions: ICT, Programming Principles I and II, Discrete Structures, Algorithms and Data Structures, Databases, Object-Oriented Programming and Design, Operating Systems and System Programming, Web Development | my transcript (names only) and my own descriptions | me | planned |
| C-06 | subjects | Subjects in progress (fall 2026): Software Engineering, Computer Architecture, Advanced Networking | my own text | me | planned |
| C-07 | activities | Hobbies: skiing, volleyball, reading (fantasy web novels; earlier manhwa and manga; currently the novel "Безграничный маг", title kept in the original in all three languages) | my own text | me | planned |
| C-07a | activities | Experience: mathematics tutor at a learning centre, summer 2025 (3 months), lessons in Kazakh and Russian | my CV | me | planned |
| C-08 | activities | Achievement: silver medal in informatics, Kazakhstan Bilim Olympiad (KBO), 2020 | my CV | me | planned |
| C-09 | activities | Certificates (titles only): "AI Basics: Overview of AI" and "Search and AI (CRA Training Program)", Huawei Talent, 2025; "Calculus through Data & Modelling: Techniques of Integration", Johns Hopkins University on Coursera, 2026 | my CV | me | planned |
| C-10 | projects | University Information System: Java 21, Gson, JSON; team of 4, OOP course; link to github.com/Belk-3/OOP-Design | my repository | me and teammates (link to my own copy) | planned |
| C-11 | projects | Smart Campus room booking: TypeScript, React, Vite, Tailwind CSS, Vitest; Software Engineering course; link to github.com/Belk-3/SWEt | my repository | me | planned |
| C-12 | projects | Shanyraq real-estate marketplace: Angular 17, TypeScript, Django REST Framework, SQLite; team of 3; link to the public team repository github.com/Nurisssss/Shanyraq | team repository on a teammate's account | team of 3, I am a co-author | planned |
| C-13 | projects | Course labs: Python (Programming Principles II), HTML, CSS, JavaScript (Web Development); github.com/Belk-3/Web-Dev, github.com/Belk-3/all-labs-pp2 | my repositories | me | planned |
| C-14 | projects | This website: link to its public repository | this repository | me | planned |
| C-15 | plans | Next semester: an internship as a network engineer or system administrator; long-term: DevOps, and later systems architecture | my own text | me | planned |
| C-16 | contact | University email student@example.com, GitHub Belk-3, Telegram t.me/bbb_sens | my accounts | me | planned |
| C-17 | privacy | Short privacy statement | my own text | me | planned |
| C-18 | all | Icons and fonts | decided in T3/T4, listed in LICENSES.md | third parties | n/a |

There are no photographs on the site. The header shows a text monogram "BM" made with CSS instead of a photo.

## Public / private / omitted

| Personal detail | Classification | Reason |
| --- | --- | --- |
| First name and surname initial ("Bekzhan M") | public | enough to identify me professionally |
| Full surname | omitted on the site | not needed for the site's purpose. It appeared only in the submission files, because the course requires it; those files are not in this copy |
| Student ID | omitted from the page text | the course requires it in the repository name, so it appears only in the URL of the "This website" repository link |
| University, programme, year of study | public | required content |
| Previous school and city | public | required content |
| School graduation year, years of study | omitted | owner's choice; not needed |
| National exam (ENT) score, GPA, subject grades | omitted | grades must not be published |
| Transcript, certificates as files or scans | omitted | documents must not be published; only titles are listed |
| Olympiad result and certificate titles | public | achievements the owner is comfortable sharing |
| University email, GitHub, Telegram | public | professional contact channels |
| Personal email, phone number, home address | omitted | private identifiers |
| Photos of me or of other people | omitted | owner's choice; no photos means no consent questions |
| Names of teammates and teachers | omitted | other people; no permission requested |
| Investments, unfinished side projects | omitted | owner's choice: private or not ready to show |

Nothing is stored in an authenticated area, because the site has no login (`has_auth: false`).

## Permissions

- **Other people.** The site names no other person and shows no photos of anyone. Team projects say "team of 3" or "team of 4" without names.
- **Shanyraq.** I am one of three authors, but the repository is hosted on a teammate's GitHub account, so the link shows the teammate's username. The repository is public, and the teammate was told about the link before launch.
- **Internship plans.** The site does not name the teacher who may help with an internship.
- **Third-party assets.** Every icon, font or library goes into `LICENSES.md` with its source, owner and license before it is committed.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | What could go wrong | Mitigation |
| --- | --- | --- |
| Oversharing | Phone, home address, grades or documents leak into the site or the commit history | Classification table above; manual review of every commit before push; grep for the phone number and personal email before tagging v1.0 |
| Copyright | Copied text, icons or fonts without a license | Own text only; every reused asset listed in `LICENSES.md` with its license; no stock photos |
| False claims | AI-generated text adds skills, awards or experience I do not have | Every sentence checked against my CV and transcript; anything not confirmed is removed (T4 inspection) |
| Bias in generated text | AI text exaggerates ("expert", "passionate leader"), uses stereotypes, or translations change the meaning | Neutral tone rule in `AGENTS.md`; I review the Kazakh, Russian and English texts myself (I speak all three) |
| Account security | GitHub or InfinityFree account taken over; hosting or FTP passwords committed | 2FA enabled on GitHub; hosting and FTP passwords only in a password manager, never in the repository; secret scan before v1.0 |

## Contact method

Visitors contact me through my university email (`student@example.com`), GitHub or Telegram. These links open in the visitor's own mail or messenger app, so the site collects and stores no personal data. My phone number and personal email are not published.
