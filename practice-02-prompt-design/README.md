# Practice 02 — Prompt Design

The same task — *analyse a list of student marks (average, highest, lowest, pass rate) with input validation* — was given to an AI assistant with four different prompts. The generated code is kept **unchanged**; a shared harness checks it.

| File | Prompt | Result (`test_output.txt`) |
|---|---|---|
| `a.py` | A — minimal, one line | 0/6 — wrong input type (expects a dict), metrics not measurable |
| `b.py` | B — role + requirements | 6/6, 4/4 metrics; weak on probes (string `pass_mark` → `TypeError`, `pass_mark = 150` accepted) |
| `c.py` | C — requirements + examples | 6/6, 4/4 metrics |
| `revised.py` | Revised prompt after comparing A–C | 6/6, 4/4 metrics; all probes rejected with clear `ValueError`s |

`run_tests.py` reports three things for every variant: **coverage** of the four required metrics, **behaviour** on six required cases, and **probes** — extra inputs (booleans, tuples, string or out-of-range `pass_mark`, rounding) that separate implementations which all pass the required cases.

```bash
python run_tests.py
```

Lesson: a vague prompt produced code that does not even accept the intended input; adding constraints and examples fixed the contract, and probing beyond the required cases showed which prompt produced robust validation.
