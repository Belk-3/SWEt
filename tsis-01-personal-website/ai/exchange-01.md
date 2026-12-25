---
id: 1
date: 2026-12-06
tool: Claude Code (Claude desktop app, Code tab), session opened in my documents folder that holds the course materials
model: claude-opus-5-5 (Claude Opus 5.5)
stage: planning
---
## Prompt summary

Ask the agent to read everything in the TSIS folder (lecture slides "Lesson 14 - TSIS 01", the Submission Guide, the course template and a screenshot of the lecturer's Teams message) and make a plan for the day with a first step. The prompt was short and in Russian; the agent collected the context from the folder itself.

## Exact prompt

Sent on 2026-12-06 10:55:04 UTC.

```text
SWEt Tsis все что нужно в папке 
глянь разбери , составь план и с чего начнем
```

## Complete response

The response is in Russian, the language of the prompt. The agent's text is quoted in full; tool calls are listed by their descriptions. Two privacy edits are marked [redacted]: a list of personal interests that I decided not to publish (see `docs/02_content_privacy.md`), and a local folder path.

- Tool call (10:55): `Bash`: List SWEt repo and SE folder, find TSIS items
- Tool call (10:55): `Bash`: Read SE rules, SWEt note, list TSIS folder
- Tool call (10:55): `Bash`: Find TSIS/SE mentions in projects list
- Tool call (10:55): `Bash`: Check time, TSIS files, PDF tools available
- Tool call (10:55): `Read`: [redacted: local course folder]\TSIS 01 - Personal Website\то что в тимсе сказал лектор.png
- Tool call (10:55): `Bash`: Extract text of TSIS assignment PDF
- Tool call (10:55): `Bash`: Extract text of submission guide PDF
- Tool call (10:55): `Bash`: Print all template files
- Tool call (10:56): `Bash`: Read memory notes and check practices folder
- Tool call (10:57): `ccd.turn__wrap_up`: end-of-turn summary for the app

**Agent (10:57 UTC):**

Разобрал всё, что лежит в папке. Сдать нужно сегодня до 23:59, сейчас 16:00, так что план рассчитан примерно на 8 часов.

## Что требуется

- **Сайт-визитка через vibe coding** на казахском, русском и английском, работает на компьютере и телефоне, хостинг InfinityFree по HTTPS.
- **Сдача не по email.** Нужен публичный репозиторий `tsis01-[student-id]` на GitHub из шаблона лектора, тег `v1.0` и ответ в MS Forms. Без формы будет 0. Оценивают только тот коммит, чей SHA указан в форме.
- **Строгая структура репозитория** по шаблону из `tsis01-template 1`. В `submission/` лежат 5 файлов: `01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`. Если формат неверный, работу отклонят без пересдачи.
- **Сайт проверяет скрипт.** Для него нужно:
  - кнопки `data-testid="lang-kk/ru/en"` на каждой странице;
  - `<html lang>` меняется при переключении языка;
  - блоки `data-section`: intro, education, subjects, activities, projects, plans, contact, privacy;
  - `alt` у всех картинок, на экране 375px нет горизонтальной прокрутки, все ресурсы по https.
- **Только правда.** Тесты, обмены с ИИ и чекпоинты должны быть реальными. Если чего-то не было, так и пишем.

## Что важно знать сразу

- **Это не SWEt**, а отдельный новый репозиторий. По требованию лектора в нём будут твой ID и имя: в названии репозитория и в `submission.json`. Это исключение из правила «никаких личных данных в публичных репо», иначе формат не примут.
- **Группа в форме**: `Thu, 14 - 17`, потому что лекция SE у тебя в четверг 14–17.
- **Только ты можешь:**
  - зарегистрироваться на InfinityFree;
  - проверить сайт вместе с другим человеком;
  - вычитать казахский текст;
  - делать коммиты и пуш (как в SWEt, я только готовлю файлы);
  - заполнить форму.

## План

| Время | Что | Кто |
|---|---|---|
| 16:00–16:30 | InfinityFree: аккаунт, бесплатный поддомен, SSL. Плюс репозиторий на GitHub, договориться с тестером на ~19:30, ответить на вопросы ниже | ты (репозиторий могу создать я, если разрешишь) |
| 16:30–17:30 | T1–T3: требования (≥8 FR, ≥6 NFR, ≥6 US с Given/When/Then), бэклог на 2 итерации, приватность, дизайн, диаграммы Mermaid, вайрфреймы | я пишу, ты правишь, 2 коммита |
| 17:30–19:00 | T4–T5: первый промпт и первая версия (оба сохраняем в `evidence/`), потом доводка: 3 языка, метки для скрипта, адаптив | вместе, ты вычитываешь казахский |
| 19:00–20:00 | T6: автопроверки, ≥12 тестов в `tests.csv`, ручная проверка с человеком | вместе |
| 20:00–20:30 | T7: ИИ-ревью кода (3 совета принято, 1 исправлен, 1 отклонён) | я ревьюю, ты решаешь |
| 20:30–21:15 | T8: загрузка на InfinityFree, проверка по HTTPS на 3 языках и на телефоне, скриншоты | вместе |
| 21:15–22:45 | Рефлексия на 400–600 слов, оба PDF из md, презентация, txt-файлы, `submission.json` | я собираю, ты правишь |
| 22:45–23:30 | Тег `v1.0`, пуш, форма; остаётся 30 минут запаса | ты |

Обмены с ИИ (нужно не меньше 6) берём реальные из нашей работы. Твой сегодняшний запрос — уже обмен №1 (planning). Дальше каждый этап — отдельный твой запрос мне.

## С чего начинаем

**1. Прямо сейчас:** зарегистрируйся на InfinityFree, создай бесплатный поддомен и включи SSL. Это первым делом, потому что DNS и сертификат могут появиться не сразу. Пароль никуда не записывай.

**2. Пока ждёшь, ответь на вопросы для сайта** (публикуем только то, что тебе ок):
1. Школа до КБТУ: название, город, годы.
2. Специальность: ВТиПО, поступил в 2024. Как она правильно называется по-английски?
3. Пройденные предметы: беру архив (ADS, Calculus, Linear Algebra, OOP, PP2, WebDev, HUM) и текущие предметы. Так нормально?
4. Хобби и интересы: что из этого показываем ([redacted: four possible personal interests])?
5. Достижения: олимпиады, сертификаты, что-то ещё?
6. Внеучебное: клубы, волонтёрство, работа?
7. Проекты со ссылками: OOP-Design, SWEt (Smart Campus), Web-Dev, all-labs-pp2. Добавить что-то или убрать?
8. Планы на учёбу и карьеру.
9. Контакты: какой email (лучше не личный), GitHub, LinkedIn или Telegram?
10. Своё фото на сайт или без фото, только инициалы?
11. Имя на сайте: полностью или «Bekzhan M.»?
12. Чекпоинты с лектором (их 5) были? Что он сказал на паре 03.12?
13. Кто будет тестером и во сколько?

Можно отвечать коротко, одним сообщением.


## Output used

- The day plan for T1 to T8 and the order of work: hosting first, then requirements and design, then code.
- The list of the five submission files and the markers required by the automated checks.
- Decisions: a separate public repository `tsis01-[student-id]` created from the template, and the group value `Thu, 14 - 17`.
- The 13 questions: my answers became the content inventory in `docs/02_content_privacy.md`.

## Problems found

1. **Vague prompt.** It named no files or constraints, so the agent had to find the task in the folder. This worked only because the materials were there. Later prompts (exchange 02 onward) point to `AGENTS.md` and the docs explicitly.
2. **Private interests.** The question list named possible interests that I do not want to publish. The agent asked instead of publishing, and I chose to omit them.
3. **Diagram format.** The plan said Mermaid for all diagrams. Mermaid has no use-case diagram type, so the use-case and component diagrams were written in PlantUML.

## Changes made

- The repository was created from the template (`23cdeba`).
- My answers went into the content inventory (`40c45e2`).
- Requirements and design were written (`faddd5b`, `640805e`).
- The work moved to a separate Claude Code session opened in the repository folder. That way the agent's context is only `AGENTS.md` and `docs/`, not my personal notes.

## Verification sources

- `Lesson 14 - Software Engineering - TSIS 01.pdf` and `TSIS #01 Submission Guide 1.pdf`.
- The lecturer's Teams message: the form is mandatory.
- The course template `tsis01-template 1`.
- My timetable: the SE lecture is on Thursday 14:00 to 17:00, so the group is `Thu, 14 - 17`.
