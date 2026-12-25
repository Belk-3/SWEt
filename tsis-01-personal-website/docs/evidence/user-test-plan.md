# Manual user test: plan and record (T6)

One person who did not build the site tests it on the **deployed** site (https://bekzhanm.freedev.app), on their own phone. I watch or follow over a call or chat. I do not help unless they are completely stuck, and I write down what they actually did and said.

## Tester

| Field | Value |
| --- | --- |
| Tester | Tester 1 (name not published; agreed to take part) |
| Background | [fill in: e.g. classmate / friend, IT or non-IT] |
| Device and browser | [fill in: e.g. Android phone, Chrome] |
| Date and time | [fill in] |
| Format | [in person / remote over Telegram] |

## Tasks

The tester gets only the link and these tasks, in the language they prefer.

| # | Task for the tester | What it checks | AC |
| --- | --- | --- | --- |
| U-1 | Open the link. Switch the site to Kazakh, then to Russian, then to English. | Language switching on a phone | AC-01, AC-02 |
| U-2 | Find where Bekzhan studies and which school Bekzhan finished. | Navigation, menu on a phone | AC-04, AC-07 |
| U-3 | Find one completed subject and say in your own words what it was about. | Subjects are clear, no grades | AC-05 |
| U-4 | Open the code of any project. Then come back to the site. | Links open in a new tab | AC-06 |
| U-5 | Choose Russian, close the tab and open the link again. Which language is it in? | Saved language | AC-03 |
| U-6 | Try to send a message with an empty name and a wrong email. What happens? Then fill it in correctly. | Form validation, mailto | AC-08, AC-09 |
| U-7 | Find what the site does with your data. | Privacy section | AC-11 |
| U-8 | Anything confusing, ugly or broken? Anything that reads unnaturally in Kazakh or Russian? | Open feedback | none |

## Record

| # | Done without help? (yes / no) | What the tester did or said | Defect? |
| --- | --- | --- | --- |
| U-1 | | | |
| U-2 | | | |
| U-3 | | | |
| U-4 | | | |
| U-5 | | | |
| U-6 | | | |
| U-7 | | | |
| U-8 | | | |

Defects found here go into `docs/tests.csv` (FAIL rows with a fix) and `docs/04_testing.md` (Defects and corrections).
