# Low-fidelity wireframes

Boxes show layout only. The real colours, fonts and spacing are set in `src/assets/css/style.css`.

## Desktop (1280 px)

```
+--------------------------------------------------------------------------------+
| [BM] Bekzhan M     Education Subjects Activities Projects Plans Contact  KK RU EN| <- sticky header
+--------------------------------------------------------------------------------+
|                                                                                |
|  #intro                                                                        |
|  Bekzhan M                                                                     |
|  3rd-year Computer Systems and Software student at KBTU, Almaty                |
|  Short introduction (2-3 sentences)                                            |
|  [ View projects ]  [ Contact ]          Languages: KK C2 | RU C2 | EN B2+ | TR B1|
|                                                                                |
+--------------------------------------------------------------------------------+
|  #education                         |  #subjects                               |
|  KBTU - programme, 3rd year         |  +-----------+ +-----------+ +---------+ |
|  Kazakh-Turkish Lyceum (KTL),       |  | PP I, II  | | ADS       | | OOP     | |
|  physics and mathematics track      |  | short desc| | short desc| | ...     | |
|                                     |  +-----------+ +-----------+ +---------+ |
|                                     |  In progress: SE, Comp. Arch., Networking|
+--------------------------------------------------------------------------------+
|  #activities                                                                   |
|  Hobbies: skiing, volleyball, reading | Achievements: olympiad, certificates   |
|  Experience: mathematics tutor (summer 2025)                                   |
+--------------------------------------------------------------------------------+
|  #projects                                                                     |
|  +------------------+ +------------------+ +------------------+ +------------+ |
|  | Project name     | | Project name     | | Project name     | | ...        | |
|  | 1-2 lines        | | 1-2 lines        | | 1-2 lines        | |            | |
|  | Java . OOP       | | Angular . DRF    | | ...              | |            | |
|  | [Repository ->]  | | [Repository ->]  | | [Repository ->]  | |            | |
|  +------------------+ +------------------+ +------------------+ +------------+ |
+--------------------------------------------------------------------------------+
|  #plans   Next: internship (network / sysadmin) -> later DevOps -> architecture |
+--------------------------------------------------------------------------------+
|  #contact                           |  Form                                    |
|  Email (KBTU) / GitHub / Telegram   |  Name    [______________]                |
|                                     |  Email   [______________]                |
|                                     |  Message [______________]  error text    |
|                                     |  [ Send ] -> opens email app             |
+--------------------------------------------------------------------------------+
|  #privacy  short statement          |  footer: (c) 2026 Bekzhan M, repo link   |
+--------------------------------------------------------------------------------+
```

## Mobile (375 px)

```
+-----------------------------+
| [BM]       KK RU EN   [=]   |  <- sticky header; [=] is the menu button (data-testid="menu")
+-----------------------------+
| #intro                      |
| Bekzhan M                   |
| 3rd-year student, KBTU      |
| Short introduction          |
| [ View projects ]           |
| [ Contact ]                 |
+-----------------------------+
| #education                  |
| KBTU ...                    |
| KTL ...                     |
+-----------------------------+
| #subjects                   |
| +-------------------------+ |
| | Subject                 | |  <- cards stack in one column
| | short description       | |
| +-------------------------+ |
| +-------------------------+ |
| | ...                     | |
| +-------------------------+ |
+-----------------------------+
| #activities / #projects /   |
| #plans  (one column)        |
+-----------------------------+
| #contact                    |
| links                       |
| Name    [_______________]   |
| Email   [_______________]   |
| Message [_______________]   |
| [ Send ]                    |
+-----------------------------+
| #privacy + footer           |
+-----------------------------+

Menu open:
+-----------------------------+
| [BM]       KK RU EN   [x]   |
+-----------------------------+
| Education                   |
| Subjects                    |
| Activities                  |
| Projects                    |
| Plans                       |
| Contact                     |
+-----------------------------+
```
