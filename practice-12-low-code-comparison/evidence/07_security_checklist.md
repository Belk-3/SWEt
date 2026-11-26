# Security checklist — Task #07 (Lecture #12)

Scope: the two implementations of this practice only. No third-party service was scanned;
all runtime checks were manual, with fictional data, on our own app (DAST perspective).

| # | Check | Code-based (Bolt.new, React) | Low-code (Power Apps canvas app) |
|---|---|---|---|
| S1 | Input validation (injection) | `validate.ts` accepts only `H:MM`/`HH:MM` and a whole number; anything else → `INVALID_INPUT`. No SQL/DB, so no SQL injection surface. | `IsMatch` with full-match regex on all 3 text inputs; anything else → `INVALID_INPUT`. No data source/connector, so no injection into a query. |
| S2 | Output handling (XSS) | React escapes all text; no `dangerouslySetInnerHTML`, `innerHTML` or `eval` in `src/` (grep, 0 hits). Input `<script>alert(1)</script>` → rejected as `INVALID_INPUT`, nothing executed. | Label controls render plain text, not HTML. Input `<script>alert(1)</script>` → `INVALID_INPUT`; the message does not echo the raw input (screenshot `LC_SEC_script_tag_rejected.jpg`). |
| S3 | Data exposure | Only fictional booking `10:00–11:00`; nothing stored, no network calls, no `localStorage`. | Only fictional booking in a named formula; no Dataverse table, no connector, nothing stored. |
| S4 | Secrets | No API keys / `.env` / `import.meta.env` in `src/` (grep, 0 hits). The Explain feature uses a mock adapter, no real LLM key. | No connections or credentials in the app. The app lives in the university tenant; no secret appears in formulas or screenshots. |
| S5 | Permissions & sharing | Bolt **Publish** makes the demo **public** (anyone with the URL). Acceptable only because data is fictional. Bolt project itself is private to the account. | App is private to the maker until shared. Sharing needs a user/group in the **KBTU tenant** with a Power Apps license; not shared during this practice. No public link possible on this plan. |
| S6 | Connector / agent access (least privilege) | Bolt agent has write access to the whole project; limited by AGENTS.md ("do not publish without approval", "no DB SDK"). Publishing was done by a human after review. | No connectors added. Claude (AI agent) only drafted YAML; the human pasted it into Studio. |
| S7 | Dependencies (SCA) | 3 runtime deps (react, react-dom, lucide-react). `npm audit --omit=dev`: 0 vulnerabilities (v14 and v15, `05_…`, `11_…`). We are responsible for updating them. | No dependencies we manage; Microsoft patches the runtime/controls (control versions pinned in YAML: `Label@2.5.1`, `Classic/TextInput@2.3.2`, `Classic/Toggle@2.1.0`, `Classic/Button@2.2.0`). We depend on the vendor's update schedule. |
| S8 | Untrusted imports | AI-generated code reviewed + re-tested locally before publish. | Pasted YAML is code: reviewed before paste; Studio parses and type-checks it (a YAML error was caught: PA1001). |
| S9 | Authentication | Not required by the scenario (no login). | Platform login (Microsoft Entra ID, university account) is required even to run the app. |

**Residual risks**
- Code-based: public demo URL (fictional data only).
- Code-based v14 derived the reason code from message text with regular expressions — this caused defect D1. v15 removed it (direct priority checks), but the past-time and duration rules now exist twice (`availability.ts` and `canBook.ts`): a future change to one copy can silently diverge (keep the differential test).
- Code-based v15: the bullet text still comes from `canBook` and can disagree with the reason code (D2, e.g. PAST_TIME with "End must be after start.") — not a security hole, but misleading feedback.
- Low-code: availability depends on the university licence/tenant; after graduation the app and its data are deleted unless exported (`.msapp` / YAML).
- Low-code: no automated tests and no diff review in Studio; a formula edit is only checked by hand.
