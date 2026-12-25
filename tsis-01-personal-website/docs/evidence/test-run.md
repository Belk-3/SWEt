# Test run T6, 2026-12-06

Raw output of the checks behind `docs/tests.csv`. Each `## T-NN` heading matches a `test_id` there.

## Setup

- Site: https://bekzhanm.freedev.app, deployed from commit `86309bf`, assets loaded with `?v=2026-12-06.1`.
- Repository checks: run on `main` at `86309bf`, clean working tree, Windows 11, Git Bash and Python 3.
- Browser: the built-in Chromium browser pane of the Claude desktop app. `navigator.languages` is `["ru","en-US","kk"]`. The browser reports `prefers-reduced-motion: reduce`, so the fade-in on scroll is switched off by design and was not seen.
- Cache bypass: every page was opened with its own query string (`?t=t6run1`, `?t=t6run3`, `?t=t6run4`, `?t=t6rec1`, `?t=t6rec2`, `?t=t6loop`, `?t=t6http`), and `fetch()` checks used `cache: "no-store"`.
- Viewport: 375 × 812, 768 × 900 and 1280 × 800 were emulated with the browser pane's resize tool. At 768 and 1280 the page has a vertical scrollbar, so `clientWidth` is 753 and 1265.
- Method: checks are JavaScript run in the page with the browser pane's JavaScript tool. The results are its JSON output, unchanged. Where the script clicks a button, it is a real DOM `click()`. Keyboard input (T-10) was real key presses sent by the browser pane. `curl` 8.18.0 was used for the external links.
- Not used: the visitor's real email app, Firefox, Edge and a real phone. These are covered by the manual rows T-26 and T-27.

## T-01

AC-01: select KK. Page `https://bekzhanm.freedev.app/?t=t6run4`. All visible text nodes were collected (not inside `[hidden]`, `display:none` or `visibility:hidden`). The script listed those without any Cyrillic letter, and the Kazakh-only letters found.

```json
"kk": {
  "htmlLang": "kk",
  "title": "Bekzhan M — KBTU, есептеу техникасы және БҚ",
  "description": "Bekzhan M жеке сайты: KBTU, «Есептеу техникасы және бағдарламалық қамтамасыз ету», 3-курс. Білім, пәндер, жобалар, жоспарлар және байланыс.",
  "menuLabel": "Мәзір",
  "nav": ["Білім","Пәндер","Оқудан тыс","Жобалар","Жоспарлар","Байланыс","Құпиялылық"],
  "noticeVisible": false,
  "textNodes": 175,
  "kazakhLetters": "іұғөәқҚңүҰ",
  "nodesWithoutCyrillic": ["BM","Bekzhan M","KK","RU","EN","C2","B2+","B1","01","KBTU,","02","03",
    "AI Basics: Overview of AI","Huawei Talent · 2025","Search and AI (CRA Training Program)",
    "Calculus through Data & Modelling: Techniques of Integration","Johns Hopkins University · Coursera · 2026","04",
    "University Information System","Java 21","Gson","JSON",": University Information System","↗",
    "Smart Campus","TypeScript","React","Vite","Tailwind CSS","Vitest",": Smart Campus",
    "Shanyraq","Angular 17","Django REST Framework","SQLite",": Shanyraq","HTML","CSS","JavaScript",
    "Web-Dev","Python","all-labs-pp2",":","05","06","student@example.com","GitHub","github.com/Belk-3",
    "Telegram","t.me/bbb_sens","07","© 2026 Bekzhan M"]
}
```

Every node without Cyrillic is a fixed name, a code, a number, a technology, a certificate title or a contact address. `docs/02_content_privacy.md` allows these to stay unchanged. No English sentence is left.

## T-02

AC-02: from KK, select RU, then EN (same run as T-01).

```json
"ru": {
  "htmlLang": "ru",
  "title": "Bekzhan M — KBTU, вычислительная техника и ПО",
  "description": "Личный сайт Bekzhan M: KBTU, «Вычислительная техника и программное обеспечение», 3-й курс. Образование, дисциплины, проекты, планы и контакты.",
  "menuLabel": "Меню",
  "nav": ["Образование","Дисциплины","Вне учёбы","Проекты","Планы","Контакты","Конфиденциальность"],
  "noticeVisible": false,
  "textNodes": 175,
  "nodesWithoutCyrillic": 52,
  "kazakhOnlyLetters": 3
},
"en": {
  "htmlLang": "en",
  "title": "Bekzhan M — KBTU, Computer Systems and Software",
  "description": "Personal website of Bekzhan M: KBTU, Computer Systems and Software, 3rd year. Education, subjects, projects, plans and contacts.",
  "menuLabel": "Menu",
  "nav": ["Education","Subjects","Activities","Projects","Plans","Contact","Privacy"],
  "noticeVisible": false,
  "textNodes": 175,
  "nodesWithCyrillic": ["Reading: fantasy web novels, and earlier manhwa and manga. I am currently reading the novel “Безграничный маг”."]
}
```

The three Kazakh letters in RU all come from one text node, the olympiad's proper name:

```json
"ruKazakhLetterNodes": ["Серебряная медаль по информатике, олимпиада «Қазақстан Білім», 2020"]
```

The only Cyrillic in EN is the novel title, which is kept in the original on purpose.

## T-03

AC-03: select a language, then load the same address again. The browser's first language is `ru`, so the RU case alone could come from the browser language. The EN case shows that the saved choice is used.

```json
{
  "navigatorLanguages": ["ru","en-US","kk"],
  "selected": "ru",
  "storageBeforeReload": "ru",
  "afterReloadRu": { "htmlLang": "ru", "storage": "ru", "title": "Bekzhan M — KBTU, вычислительная техника и ПО" },
  "selectedEn": { "storage": "en" },
  "afterReloadEn": { "htmlLang": "en", "storage": "en", "storageKeys": ["lang"], "title": "Bekzhan M — KBTU, Computer Systems and Software" }
}
```

A third case, run on the 404 page: RU was chosen on `/deep/missing/path.html?t=t6run3`, then the home link was clicked. The home page opened in Russian (see T-16).

## T-04

AC-04 together with AC-07, at 375 × 812, language EN, page `?t=t6run1`. The menu button was clicked, then the "Education" link inside the menu.

```json
"ac0407": {
  "hash": "#education",
  "menuExpanded": "false",
  "navDisplay": "none",
  "headerBottom": 61,
  "educationTop": 69,
  "headingVisible": true,
  "innerWidth": 375,
  "scrollWidth": 375,
  "educationText": "01 Education UNIVERSITY KBTU, Almaty Bachelor’s programme “Computer Systems and Software”, 3rd year SCHOOL Kazakh-Turkish Lyceum (KTL), Taldykorgan Physics and mathematics track"
}
```

Before the click on the link, the button had `aria-expanded="true"` and the menu was shown. A screenshot was checked in the session: the "Education" heading is visible below the sticky header.

## T-05

AC-05: the subjects section, page `?t=t6run4`, EN. `gradeLike` is a search for GPA, decimal grades, letter grades with + or -, percentages and points in the section text.

```json
"subjects": {
  "count": 11,
  "gradeLike": [],
  "items": [
    {"name":"Information and Communication Technologies (ICT)","descLen":94,"inProgress":false},
    {"name":"Programming Principles I and II","descLen":104,"inProgress":false},
    {"name":"Discrete Structures","descLen":90,"inProgress":false},
    {"name":"Algorithms and Data Structures","descLen":102,"inProgress":false},
    {"name":"Databases","descLen":73,"inProgress":false},
    {"name":"Object-Oriented Programming and Design","descLen":110,"inProgress":false},
    {"name":"Operating Systems and System Programming","descLen":72,"inProgress":false},
    {"name":"Web Development","descLen":92,"inProgress":false},
    {"name":"Software Engineering","descLen":74,"inProgress":true},
    {"name":"Computer Architecture","descLen":79,"inProgress":true},
    {"name":"Advanced Networking","descLen":71,"inProgress":true}
  ]
}
```

## T-06

AC-06: the repository links in the projects section, page `?t=t6run4`.

```json
"projects": [
  {"href":"https://github.com/Belk-3/OOP-Design","target":"_blank","rel":"noopener noreferrer"},
  {"href":"https://github.com/Belk-3/SWEt","target":"_blank","rel":"noopener noreferrer"},
  {"href":"https://github.com/Nurisssss/Shanyraq","target":"_blank","rel":"noopener noreferrer"},
  {"href":"https://github.com/Belk-3/Web-Dev","target":"_blank","rel":"noopener noreferrer"},
  {"href":"https://github.com/Belk-3/all-labs-pp2","target":"_blank","rel":"noopener noreferrer"},
  {"href":"https://github.com/Belk-3/tsis01-[student-id]","target":"_blank","rel":"noopener noreferrer"}
]
```

Real click on the OOP-Design link (page `?t=t6run1`): the browser tried to open `https://github.com/Belk-3/OOP-Design` in a new tab, and the site stayed open in the original tab. The browser pane does not allow agent clicks to open new tabs, so it blocked that tab, and the repository page itself was not shown. Whether each address works was checked with curl:

```text
https://github.com/Belk-3/OOP-Design -> 200 https://github.com/Belk-3/OOP-Design
https://github.com/Belk-3/SWEt -> 200 https://github.com/Belk-3/SWEt
https://github.com/Nurisssss/Shanyraq -> 200 https://github.com/Nurisssss/Shanyraq
https://github.com/Belk-3/Web-Dev -> 200 https://github.com/Belk-3/Web-Dev
https://github.com/Belk-3/all-labs-pp2 -> 200 https://github.com/Belk-3/all-labs-pp2
https://github.com/Belk-3/tsis01-[student-id] -> 200 https://github.com/Belk-3/tsis01-[student-id]
```

## T-07

AC-07 at 375 px: same run as T-04. The menu closed (`menuExpanded: "false"`, `navDisplay: "none"`), the section was shown, and `scrollWidth` 375 equals `innerWidth` 375.

## T-08

AC-08: the contact form, page `?t=t6run1`, 1280 × 800. A capture-phase click listener on `document` recorded every `mailto:` link that was clicked and cancelled it, so no email app opened. For each language: submit with all fields empty, then with name `Test`, email `test@` and message `Hello`.

```json
"formAction": null,
"formMethod": null,
"kk": {
  "empty":   {"errors":[{"id":"cf-name-error","text":"Атыңызды енгізіңіз."},{"id":"cf-email-error","text":"Электрондық пошта мекенжайын енгізіңіз."},{"id":"cf-message-error","text":"Хабарлама жазыңыз."}],"focused":"cf-name","ariaInvalid":["true","true","true"]},
  "invalid": {"errors":[{"id":"cf-email-error","text":"Дұрыс пошта мекенжайын енгізіңіз, мысалы: name@example.com."}],"focused":"cf-email"},
  "mailtosSoFar": 0
},
"ru": {
  "empty":   {"errors":[{"id":"cf-name-error","text":"Введите ваше имя."},{"id":"cf-email-error","text":"Введите адрес электронной почты."},{"id":"cf-message-error","text":"Напишите сообщение."}],"focused":"cf-name","ariaInvalid":["true","true","true"]},
  "invalid": {"errors":[{"id":"cf-email-error","text":"Введите корректный адрес почты, например name@example.com."}],"focused":"cf-email"},
  "mailtosSoFar": 0
},
"en": {
  "empty":   {"errors":[{"id":"cf-name-error","text":"Please enter your name."},{"id":"cf-email-error","text":"Please enter your email address."},{"id":"cf-message-error","text":"Please write a message."}],"focused":"cf-name","ariaInvalid":["true","true","true"]},
  "invalid": {"errors":[{"id":"cf-email-error","text":"Please enter a valid email address, for example name@example.com."}],"focused":"cf-email"},
  "mailtosSoFar": 0
}
```

`mailtosSoFar: 0` after all six invalid submissions: no `mailto:` link was created, and the form has no `action`, so nothing was sent anywhere.

## T-09

AC-09: valid input, right after T-08 (language EN). Name `Test User`, email `test.user@example.com`, message `Hello Bekzhan,` + new line + `line two & ?=`.

```json
"valid": {
  "errors": [],
  "mailtos": ["mailto:student@example.com?subject=Message%20from%20the%20website%3A%20Test%20User&body=Hello%20Bekzhan%2C%0D%0Aline%20two%20%26%20%3F%3D%0D%0A%0D%0A%E2%80%94%20Test%20User%0D%0Atest.user%40example.com"],
  "decoded": [{"to":"student@example.com","subject":"Message from the website: Test User","body":"Hello Bekzhan,\r\nline two & ?=\r\n\r\n— Test User\r\ntest.user@example.com"}],
  "openedNoticeVisible": true,
  "openedNoticeText": "Your email app should now open with the message filled in. If nothing happens, write to student@example.com.",
  "localStorageKeys": ["lang"],
  "cookiesVisibleToJs": ["__test"]
}
```

The `&`, `?` and `=` in the message are percent-encoded, and the line breaks are CRLF. Only the `lang` key is in localStorage. The only cookie is InfinityFree's `__test` (see T-11). The test cancelled the `mailto:` click, so opening a real email app was not checked; that is part of the manual rows T-26 and T-27.

## T-10

AC-10: page `?t=t6run1`, 1280 × 800, EN. A `focusin` listener logged each focused element and its computed outline at the moment it got focus. Then Tab was pressed 14 times with real key presses. The page still had focus in the contact form from T-08, so the log starts there, goes to the end of the page and wraps to the top.

```json
[
  {"el":"textarea#cf-message","text":"Hello Bekzhan,\nline two & ?=","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"button","text":"Send","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"a","text":"Source code (opens in a new ta","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"a","text":"Skip to content","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"a","text":"BM\n        Bekzhan M","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"button[lang-kk]","text":"KK","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"button[lang-ru]","text":"RU","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"button[lang-en]","text":"EN","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"a","text":"Education","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"a","text":"Subjects","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"a","text":"Activities","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"a","text":"Projects","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"a","text":"Plans","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true},
  {"el":"a","text":"Contact","outline":"solid 2.66667px rgb(194, 65, 12)","focusVisible":true}
]
```

The first element of the page in Tab order is "Skip to content". The order follows the visual order: skip link, brand, language buttons, navigation, then content and footer. A screenshot taken after the 14th Tab shows the orange ring around "Contact" in the header. The middle of the page (intro buttons, links in the projects and contact sections, form fields) was not tabbed through one by one in this run. It uses the same `:focus-visible` rule, and the form fields and the Send button appear in the log above.

## T-11

AC-11: the privacy section in each language, page `?t=t6run4`.

```json
"kk": [
  "Сайттың өзі cookie орнатпайды, аналитика мен трекерлерді қолданбайды және басқа сайттардан ештеңе жүктемейді. Хостинг провайдерінің (InfinityFree) қауіпсіздік тексерісі боттарды бұғаттау үшін бір техникалық cookie — __test орнатады.",
  "Сайт тек бір нәрсені сақтайды — сіз таңдаған тілді. Ол браузеріңізде (localStorage, «lang» кілті) сақталады және ешқайда жіберілмейді. Оны өшіру үшін браузердегі осы сайттың деректерін тазалаңыз.",
  "Байланыс формасы мен сілтемелер сіздің пошта қолданбаңызды немесе Telegram-ды ашады. Сайттың өзі хабарламаларыңызды қабылдамайды және сақтамайды.",
  "InfinityFree хостинг провайдері серверге кіру журналдарын стандартты түрде сақтауы мүмкін: мысалы, IP мекенжай, сұрау уақыты және сұралған бет."
],
"ru": [
  "Сам сайт не устанавливает cookie, не использует аналитику и трекеры и ничего не загружает с других сайтов. Проверка безопасности хостинг-провайдера (InfinityFree) устанавливает один технический cookie __test, чтобы блокировать ботов.",
  "Сайт сохраняет только одно — выбранный вами язык. Он хранится в вашем браузере (localStorage, ключ «lang») и никуда не отправляется. Чтобы удалить его, очистите данные этого сайта в браузере.",
  "Форма и контактные ссылки открывают ваше почтовое приложение или Telegram. Сам сайт ваши сообщения не получает и не хранит.",
  "Хостинг-провайдер InfinityFree может хранить стандартные журналы доступа к серверу: например, IP-адрес, время запроса и запрошенную страницу."
],
"en": [
  "The site itself sets no cookies, uses no analytics or trackers and loads nothing from other websites. The hosting provider’s security check (InfinityFree) sets one technical cookie, __test, to block bots.",
  "The site saves one thing: the language you choose. It is kept in your own browser (localStorage, key “lang”) and is never sent anywhere. Clearing this site’s data in your browser removes it.",
  "The contact form and links open your own email app or Telegram. The site itself does not receive or store your messages.",
  "The hosting provider, InfinityFree, may keep standard server access logs, such as the IP address, the time of a request and the page requested."
]
```

What the browser holds for this site: `localStorage` keys `["lang"]`, cookies `["__test"]`. The text is true for the deployed site. AC-11 says the section must state that the site uses "no cookies". The deployed site does set a cookie, the host's `__test`, and the text says so. As written, AC-11 cannot be met on InfinityFree, so the test is recorded as FAIL against the wording of the criterion, not against the site.

## T-12

Navigation at 1280 × 800: every in-page link (skip link, brand, the seven menu links, the two intro buttons) points to an element that exists.

```json
"nav": [
  {"href":"#main","exists":true},{"href":"#intro","exists":true},{"href":"#education","exists":true},
  {"href":"#subjects","exists":true},{"href":"#activities","exists":true},{"href":"#projects","exists":true},
  {"href":"#plans","exists":true},{"href":"#contact","exists":true},{"href":"#privacy","exists":true},
  {"href":"#projects","exists":true},{"href":"#contact","exists":true}
]
```

At 1280 and 768 the menu button is hidden and the seven links are always shown in the header (`menuButtonVisible: false` in T-13). At 375 the links are behind the menu button (T-04). Every section is one click away.

## T-13

Responsive sweep, page `?t=t6run1`. For each width and language, the script lists every element whose right edge is beyond the viewport, ignoring `position: fixed` and visually hidden elements.

```json
"sweep375": {
  "kk": {"htmlLang":"kk","scrollWidth":375,"clientWidth":375,"headerHeight":61,"menuButtonVisible":true,"overflowing":[]},
  "ru": {"htmlLang":"ru","scrollWidth":375,"clientWidth":375,"headerHeight":61,"menuButtonVisible":true,"overflowing":[]},
  "en": {"htmlLang":"en","scrollWidth":375,"clientWidth":375,"headerHeight":61,"menuButtonVisible":true,"overflowing":[]}
},
"sweep768": {
  "kk": {"htmlLang":"kk","scrollWidth":753,"clientWidth":753,"headerHeight":94,"menuButtonVisible":false,"overflowing":[]},
  "ru": {"htmlLang":"ru","scrollWidth":753,"clientWidth":753,"headerHeight":126,"menuButtonVisible":false,"overflowing":[]},
  "en": {"htmlLang":"en","scrollWidth":753,"clientWidth":753,"headerHeight":94,"menuButtonVisible":false,"overflowing":[]}
},
"sweep1280": {
  "kk": {"htmlLang":"kk","scrollWidth":1265,"clientWidth":1265,"headerHeight":94,"menuButtonVisible":false,"overflowing":[]},
  "ru": {"htmlLang":"ru","scrollWidth":1265,"clientWidth":1265,"headerHeight":94,"menuButtonVisible":false,"overflowing":[]},
  "en": {"htmlLang":"en","scrollWidth":1265,"clientWidth":1265,"headerHeight":94,"menuButtonVisible":false,"overflowing":[]}
}
```

At 768 px in Russian the navigation wraps onto two lines, so the header is 126 px high instead of 94. Anchor jumps use the measured header height (`--header-offset`), so headings are not hidden under it.

## T-14

Links and assets.

Repository (`86309bf`):

```text
$ grep -rn "http://" src
src/assets/img/favicon.svg:1:<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
```

The only `http://` is the SVG namespace name. It is an identifier, not a request.

Deployed page `?t=t6run4`:

```json
"assets": ["assets/img/favicon.svg","assets/css/style.css?v=2026-12-06.1","assets/js/i18n.js?v=2026-12-06.1","assets/js/main.js?v=2026-12-06.1"],
"httpResources": []
```

All distinct external links in `src/index.html` and `src/404.html` (`grep -oE 'href="https://[^"]+"' src/index.html src/404.html | sort | uniq -c`):

```text
      1 src/404.html:href="https://github.com/Belk-3/tsis01-[student-id]"
      1 src/index.html:href="https://github.com/Belk-3"
      1 src/index.html:href="https://github.com/Belk-3/OOP-Design"
      1 src/index.html:href="https://github.com/Belk-3/SWEt"
      1 src/index.html:href="https://github.com/Belk-3/Web-Dev"
      1 src/index.html:href="https://github.com/Belk-3/all-labs-pp2"
      2 src/index.html:href="https://github.com/Belk-3/tsis01-[student-id]"
      1 src/index.html:href="https://github.com/Nurisssss/Shanyraq"
      1 src/index.html:href="https://t.me/bbb_sens"
```

Status of each (`curl -sL -o /dev/null -w '%{http_code} %{url_effective}\n' <url>`):

```text
https://github.com/Belk-3 -> 200 https://github.com/Belk-3
https://github.com/Belk-3/tsis01-[student-id] -> 200 https://github.com/Belk-3/tsis01-[student-id]
https://t.me/bbb_sens -> 200 https://t.me/bbb_sens
https://github.com/Nurisssss/Shanyraq -> 200 https://github.com/Nurisssss/Shanyraq
https://github.com/Belk-3/OOP-Design -> 200 https://github.com/Belk-3/OOP-Design
https://github.com/Belk-3/SWEt -> 200 https://github.com/Belk-3/SWEt
https://github.com/Belk-3/Web-Dev -> 200 https://github.com/Belk-3/Web-Dev
https://github.com/Belk-3/all-labs-pp2 -> 200 https://github.com/Belk-3/all-labs-pp2
```

The email link `mailto:student@example.com` was not followed. The in-page links are in T-12, and the 404 page's links in T-16.

## T-15

Accessibility: images, labels, contrast, `html lang`, landmarks. Page `?t=t6run1`, 1280 × 800.

```json
"meta": { "htmlLang": "en", "imgCount": 0, "imgsWithoutAlt": 0, "svgsInline": 0 },
"labels": [
  {"id":"cf-name","label":"Your name","type":"text","autocomplete":"name"},
  {"id":"cf-email","label":"Your email","type":"email","autocomplete":"email"},
  {"id":"cf-message","label":"Message","type":"textarea","autocomplete":null}
],
"landmarks": "header:1 nav:1 main:1 footer:1"
```

Each field has a `<label for>`. Errors are linked with `aria-describedby`, and the invalid field gets `aria-invalid="true"` (T-08). `html lang` follows the language (T-01, T-02).

Contrast: for every visible element that holds text, the WCAG 2 contrast ratio between its text colour and the first non-transparent background behind it. Pass level is 4.5:1, or 3:1 for large text.

```json
"contrast": [
  {"lang":"kk","checked":162,"minRatio":5.32,"fails":[],"worst":{"t":"02","fg":"rgb(14, 106, 91)","bg":"rgb(236,232,223)","fontSize":"14px"}},
  {"lang":"ru","checked":162,"minRatio":5.32,"fails":[],"worst":{"t":"02","fg":"rgb(14, 106, 91)","bg":"rgb(236,232,223)","fontSize":"14px"}},
  {"lang":"en","checked":162,"minRatio":5.32,"fails":[],"worst":{"t":"02","fg":"rgb(14, 106, 91)","bg":"rgb(236,232,223)","fontSize":"14px"}}
]
```

Limits: the scan does not see text over gradients or images (the site has none). It does not cover hover states or the focus ring colour against its background.

## T-16

The 404 page.

First, a `fetch()` to a missing URL returned InfinityFree's security check page instead of the site:

```json
{"status":200,"type":"text/html","cacheControl":"no-cache","hasCustomTitle":false,"deepStatus":200,"deepCustom":false}
{"status":200,"len":871,"aes":true,"head":"<html><body><script type=\"text/javascript\" src=\"/aes.js\" ></script><script>function toNumbers(d){..."}
```

So the test used real navigation instead. `https://bekzhanm.freedev.app/no-such-page-t6?t=t6run3`:

```json
{
  "url": "https://bekzhanm.freedev.app/no-such-page-t6?t=t6run3",
  "status": 404,
  "title0": "Page not found — Bekzhan M",
  "robots": "noindex",
  "testids": ["lang-kk","lang-ru","lang-en","menu"],
  "cssLoaded": "sticky",
  "res": ["/assets/css/style.css?v=2026-12-06.1 200","/assets/js/i18n.js?v=2026-12-06.1 200","/assets/js/main.js?v=2026-12-06.1 200","/assets/i18n/en.json 200"],
  "kk": {"lang":"kk","title":"Бет табылмады — Bekzhan M","h1":"Бет табылмады","home":"Басты бетке өту"},
  "ru": {"lang":"ru","title":"Страница не найдена — Bekzhan M","h1":"Страница не найдена"},
  "urlAfter": "https://bekzhanm.freedev.app/no-such-page-t6?t=t6run3"
}
```

Deeper path `https://bekzhanm.freedev.app/deep/missing/path.html?t=t6run3`: the browser reported status 404. The page showed the custom 404 page in Russian, with styles and links `/#education` … `/#privacy` and `/`. Clicking "На главную страницу" opened `https://bekzhanm.freedev.app/` in Russian.

## T-17

Recovery after a failed dictionary load caused by InfinityFree's check.

**Natural case** (`?t=t6run1`, nothing changed by the test): InfinityFree's check fired by itself during the session.

```json
"recoveryNatural": {
  "consoleError": "i18n: could not load \"en\" Error: en.json is not JSON (probably the hosting security check page)",
  "navName": "https://bekzhanm.freedev.app/?t=t6run1&i18n-retry=1&i=1",
  "referrer": "https://bekzhanm.freedev.app/?t=t6run1&i18n-retry=1",
  "finalUrl": "https://bekzhanm.freedev.app/?t=t6run1",
  "htmlLang": "en"
}
```

**Forced case** on a freshly loaded page (`?t=t6rec2`, versioned assets). The test deleted the `__test` cookie, then clicked KK.

```json
"rec2pre": {
  "url": "https://bekzhanm.freedev.app/?t=t6rec2",
  "navTransfer": 5390,
  "assets": ["assets/css/style.css?v=2026-12-06.1","assets/js/i18n.js?v=2026-12-06.1","assets/js/main.js?v=2026-12-06.1"],
  "cookieNames": ["__test"],
  "cookieAfterDelete": "",
  "lang": "ru"
}
```

Console:

```text
[error] i18n: could not load "kk" Error: kk.json is not JSON (probably the hosting security check page)
    at loadDictionary (https://bekzhanm.freedev.app/assets/js/i18n.js?v=2026-12-06.1:98:21)
    at async setLanguage (https://bekzhanm.freedev.app/assets/js/i18n.js?v=2026-12-06.1:200:20)
```

After the reload:

```json
"rec2post": {
  "url": "https://bekzhanm.freedev.app/?t=t6rec2",
  "referrer": "https://bekzhanm.freedev.app/?t=t6rec2&i18n-retry=1",
  "navType": "navigate",
  "lang": "kk",
  "title": "Bekzhan M — KBTU, есептеу техникасы және БҚ",
  "storage": "kk",
  "cookieNames": ["__test"],
  "noticeHidden": true
}
```

**Loop guard**: the address already contained `i18n-retry=1`, the cookie was deleted, and RU was clicked. A marker variable set before the click survived, which shows the page was not reloaded.

```json
"loopPre":  {"url":"https://bekzhanm.freedev.app/?t=t6loop&i18n-retry=1","cookie":""},
"loopPost": {"marker":"same-document","url":"https://bekzhanm.freedev.app/?t=t6loop&i18n-retry=1","lang":"kk","storage":"kk",
             "noticeHidden":false,"noticeText":"Бұл тілді жүктеу мүмкін болмады. Бет қазіргі тілде қалады."}
```

The page stayed in Kazakh, showed the notice in Kazakh, and did not reload again.

## T-18

The home page at `/` without a query string, opened in this browser as a returning visitor would.

**First observation** (`/?t=t6rec1`, reached by the home link on the 404 page and then `history.replaceState`). The `__test` cookie was deleted, and a `fetch()` confirmed the dictionaries now returned the check page. Then KK was clicked:

```json
"recBefore": {"url":"https://bekzhanm.freedev.app/?t=t6rec1","cookies":["__test"],"cookiesAfterDelete":"","lang":"ru","storage":"ru",
              "probe":{"status":200,"type":"text/html","isCheckPage":true}}
```

```text
[error] i18n: could not load "kk" SyntaxError: Unexpected token '<', "<html><bod"... is not valid JSON
```

The page did not reload. It showed "Не удалось загрузить этот язык. Страница остаётся на текущем языке." and stayed in Russian. The error text is from the old `i18n.js` (before `f713dcf`), which has no recovery. This page was not the current HTML:

```json
"staleRoot": {
  "navName": "https://bekzhanm.freedev.app/",
  "navStatus": 200,
  "navTransferSize": 0,
  "navEncodedBody": 5004,
  "scriptSrcs": ["assets/css/style.css","assets/js/i18n.js","assets/js/main.js"]
}
```

`transferSize: 0` means the browser took `/` from its own cache, and the asset addresses have no `?v=`. That copy was cached when this browser opened the site before `86309bf`, when the host still gave HTML a 30-day cache.

**The server is correct.** `fetch("/", {cache: "no-store"})`:

```json
{"status":200,"type":"text/html; charset=UTF-8","cacheControl":"no-cache","isCheckPage":false,"versions":["?v=2026-12-06.1"]}
```

**A normal visit still gets the old copy**: navigating to `https://bekzhanm.freedev.app/` again:

```json
{"navTransfer":0,"assets":["assets/css/style.css","assets/js/i18n.js","assets/js/main.js"]}
```

Any browser that opened `/` before `86309bf` was uploaded keeps the old page and old scripts until its cached copy expires (up to 30 days after it was cached). The new `no-cache` header only reaches browsers that ask the server again, and these do not. The same old copies also lack the InfinityFree recovery (T-17), so changing the language there can show the error notice.

## T-19

HTTPS.

The deployed page (`?t=t6run4`):

```json
{"url":"https://bekzhanm.freedev.app/?t=t6run4","protocol":"https:","secureContext":true,"navStatus":200,"httpResources":[]}
```

`http://bekzhanm.freedev.app/?t=t6http` opened in the browser ended at `https://bekzhanm.freedev.app/?t=t6http`:

```json
{"href":"https://bekzhanm.freedev.app/?t=t6http","protocol":"https:","redirectCount":0,
 "navName":"https://bekzhanm.freedev.app/?t=t6http&i=1","mixed":0,"secureContext":true}
```

The network log of the browser pane only lists the `https://` requests (`/?t=t6http` 200, then `/?t=t6http&i=1` 200 after the check). So this test cannot tell whether the server's `.htaccess` redirect or the browser's own HTTPS upgrade moved the request to HTTPS.

curl cannot check it either, because InfinityFree closes the connection for non-browser clients:

```text
$ curl -sI http://bekzhanm.freedev.app/
(empty)
$ curl -sv -o /dev/null http://bekzhanm.freedev.app/   (filtered)
* Established connection to bekzhanm.freedev.app (185.27.134.170 port 80)
> GET / HTTP/1.1
> Host: bekzhanm.freedev.app
* Empty reply from server
$ curl -sI https://bekzhanm.freedev.app/?t=t6curl
(empty)
```

## T-20

UTF-8 and Kazakh letters on the live site.

```json
"deployed": {"characterSet":"UTF-8","metaCharset":"utf-8"},
"server /": {"type":"text/html; charset=UTF-8"},
"kk.json": {"content-type":"application/json"}
```

The Kazakh-only letters `і ұ ғ ө ә қ Қ ң ү Ұ` are in the page text (T-01). Check of the KK page (`?t=t6run4`) for the replacement character U+FFFD:

```json
{"htmlLang":"kk","replacementChars":0,"titleHasFFFD":false,"sample":"Білім | Қазақ-түрік лицейі (ҚТЛ), Талдықорған"}
```

A screenshot of the Education section in KK was taken at the same time. "Білім", "Қазақ-түрік лицейі (ҚТЛ), Талдықорған" and "бағдарламалық қамтамасыз ету" render with the correct letters, not as boxes.

## T-21

Meta tags and favicon, page `?t=t6run1`, EN.

```json
"meta": {
  "title": "Bekzhan M — KBTU, Computer Systems and Software",
  "description": "Personal website of Bekzhan M: KBTU, Computer Systems and Software, 3rd year. Education, subjects, projects, plans and contacts.",
  "viewport": "width=device-width, initial-scale=1",
  "charset": "utf-8",
  "characterSet": "UTF-8",
  "colorScheme": "light",
  "icon": "https://bekzhanm.freedev.app/assets/img/favicon.svg",
  "favicon": {"status":200,"type":"image/svg+xml","startsWithSvg":true}
}
```

The title and description change with the language (T-01, T-02). The 404 page has `<meta name="robots" content="noindex">` (T-16).

## T-22

`data-testid` and `data-section` markers on the deployed home page (`?t=t6run4`), and on the 404 page (T-16).

```json
"testids": ["lang-kk","lang-ru","lang-en","menu"],
"testidsOnLangButtons": ["BUTTON:lang-kk","BUTTON:lang-ru","BUTTON:lang-en"],
"sections": ["intro","education","subjects","activities","projects","plans","contact","privacy"]
```

404 page: `"testids": ["lang-kk","lang-ru","lang-en","menu"]`.

## T-23

No secrets or private data in the repository, at `86309bf`.

```text
$ git grep -n -i -E "\+7|@icloud|password|token|secret" -- src docs   (AGENTS.md)
docs/01_requirements.md:41:- **Public repository:** no secrets, no private data, including in the commit history.
docs/02_content_privacy.md:67:| Account security | GitHub or InfinityFree account taken over; hosting or FTP passwords committed | 2FA enabled on GitHub; hosting and FTP passwords only in a password manager, never in the repository; secret scan before v1.0 |
docs/04_testing.md:9:## HTTPS, input validation, secrets, authentication, failure handling, backup
docs/requirements.csv:19:NFR-05,NFR,,"Security: HTTPS only, no http:// assets, no secrets in the repository, external links use rel=noopener, and form input is validated and encoded before it is used",high,2

$ git grep -n -i -E "\+7|@icloud|password|token|secret" -- .   (whole repository)
AGENTS.md:15:| Search for private data before a release | `git grep -n -i -E "\+7|@icloud|password|token|secret" -- src docs` |
AGENTS.md:47:   - there is no private data or secret in the repository.
AGENTS.md:50:- Public repository: no secrets or private data.
README.md:46:> This repository is public. Never commit passwords, tokens, test logins or private data.
ai/exchange-02.md:86:Everything matches. One false positive: the word "tokens" in a CSS comment trips the release grep for "token", so I'll rename it to keep that check clean.
ai/exchange-02.md:157:- `git grep` only searches files git already tracks, so it skips `src/` until you add it. I scanned `src/` directly: the word "tokens" in a CSS comment matched, so I reworded it. Nothing else matched.

$ git log --all -p | grep -c -i -E "@icloud|\+7 ?[0-9(]"   (commit history)
7

$ git log --all -p | grep -v "^@@" | grep -i -E "@icloud|\+7 ?[0-9(]" | grep -v "git grep -n -i"   (history, without diff hunk headers and the grep command itself)
(no matches: the 7 hits above are diff hunk headers like '@@ -689,6 +723,11 @@' and the AGENTS.md grep command)

$ git log --all -p | grep -i -E -c "[a-z0-9._-]+@(gmail|mail\.ru|yandex|icloud|outlook)\."   (personal email domains in history)
0

$ git ls-files | grep -i -E "\.env|credential|secret|\.pem|\.key$"
(none)

$ grep -rn "innerHTML" src
(none)

$ grep -c "<img" src/*.html
src/404.html:0
src/index.html:0
```

Every match is rule text about what must not be committed, not a secret or private value. The only email address on the site is the public university address `student@example.com`. The repository address contains the student ID `[student-id]`, which `docs/02_content_privacy.md` accepts.

## T-24

External links use `target="_blank" rel="noopener noreferrer"`.

Repository check (a Python script over `src/*.html` that reads every `<a href="https://…">`):

```text
OK   src\404.html https://github.com/Belk-3/tsis01-[student-id]
OK   src\index.html https://github.com/Belk-3/OOP-Design
OK   src\index.html https://github.com/Belk-3/SWEt
OK   src\index.html https://github.com/Nurisssss/Shanyraq
OK   src\index.html https://github.com/Belk-3/Web-Dev
OK   src\index.html https://github.com/Belk-3/all-labs-pp2
OK   src\index.html https://github.com/Belk-3/tsis01-[student-id]
OK   src\index.html https://github.com/Belk-3
OK   src\index.html https://t.me/bbb_sens
OK   src\index.html https://github.com/Belk-3/tsis01-[student-id]
```

Deployed page (`?t=t6run4`):

```text
https://github.com/Belk-3/OOP-Design | _blank | noopener noreferrer
https://github.com/Belk-3/SWEt | _blank | noopener noreferrer
https://github.com/Nurisssss/Shanyraq | _blank | noopener noreferrer
https://github.com/Belk-3/Web-Dev | _blank | noopener noreferrer
https://github.com/Belk-3/all-labs-pp2 | _blank | noopener noreferrer
https://github.com/Belk-3/tsis01-[student-id] | _blank | noopener noreferrer
https://github.com/Belk-3 | _blank | noopener noreferrer
https://t.me/bbb_sens | _blank | noopener noreferrer
https://github.com/Belk-3/tsis01-[student-id] | _blank | noopener noreferrer
```

## T-25

The three language files have the same keys (the command from `AGENTS.md`).

```text
$ python -c "...key parity..." (AGENTS.md)
OK
115 keys per file
```

No untranslated text on the deployed site: T-01 and T-02.

## T-26

Manual, Firefox on desktop. To be run and filled in by Bekzhan.

## T-27

Manual, Bekzhan's own phone. To be run and filled in by Bekzhan.


<a id="t-29"></a>
## T-29: re-test of T-18 (stale cached page) after one normal reload

Run by the planning Claude Code session in the app's built-in browser (Chromium), 2026-12-06, about 21:30 (UTC+5).

Before the reload, navigating to `https://bekzhanm.freedev.app/` without a query string:

```
{ "navTransfer": 0,
  "before": ["/assets/css/style.css 0", "/assets/js/i18n.js 0", "/assets/js/main.js 0", "/assets/i18n/kk.json 300"] }
```

After `location.reload()`:

```
{ "url": "https://bekzhanm.freedev.app/", "navType": "reload", "navTransfer": 5439,
  "assets": ["/assets/css/style.css?v=2026-12-06.1 0", "/assets/js/i18n.js?v=2026-12-06.1 0",
             "/assets/js/main.js?v=2026-12-06.1 0", "/assets/i18n/kk.json 300"],
  "school": "Қазақ-түрік лицейі (ҚТЛ), Талдықорған" }
```

A normal reload revalidates the page with the server, which now sends `Cache-Control: no-cache`, so the browser switches to the versioned assets.
