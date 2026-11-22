"""
AI-Driven Software Engineering - Practice #02
Shared test harness for the outputs of Prompt A / B / C / Revised.

The prompts fix only the calling convention, not the function name or the
metric names, so the harness adapts. It reports three things:

  1. COVERAGE  - which of the four required metrics the model chose to
                 compute (average, highest, lowest, pass_rate).
  2. BEHAVIOUR - the six required test cases.
  3. PROBES    - extra inputs that separate implementations which all
                 pass the six required cases.

Usage: save each answer's code unchanged as a.py, b.py, c.py, revised.py
in this folder, then run:  python run_tests.py
Do not fix the AI's code - a failure is a result.
"""

import builtins
import importlib
import inspect
import re

# A demo block calling input() at module level would hang the import forever.
def _blocked_input(prompt=""):
    raise RuntimeError(
        "the code calls input() at module level - delete the demo block at the "
        "bottom of the file (leave the function itself untouched) and note it in the report"
    )
builtins.input = _blocked_input

# ------------------------------------------------------------------ metrics

ALIASES = {
    "average":   ["average", "avg", "mean", "averagemark", "meanmark", "averagescore", "classaverage"],
    "highest":   ["highest", "max", "maximum", "highestmark", "maxmark", "top", "best"],
    "lowest":    ["lowest", "min", "minimum", "lowestmark", "minmark", "worst"],
    "pass_rate": ["passrate", "passpercentage", "passpercent", "passingrate",
                  "percentpassed", "passratio", "passed", "passrateperc"],
}

def norm(key):
    return re.sub(r"[^a-z0-9]", "", str(key).lower())

def find_metric(result, metric):
    if not isinstance(result, dict):
        return False, None, None
    normalized = {norm(k): (k, v) for k, v in result.items()}
    for alias in ALIASES[metric]:
        if alias in normalized:
            k, v = normalized[alias]
            return True, v, k
    return False, None, None

# --------------------------------------------------------------- test cases

CASES = [
    ("[40, 60, 80]",   [40, 60, 80],   50, "dict",
     {"average": 60.0, "highest": 80, "lowest": 40, "pass_rate": 66.67}),
    ("[100]",          [100],          50, "dict",
     {"average": 100.0, "highest": 100, "lowest": 100, "pass_rate": 100.0}),
    ("[49.5, 50]",     [49.5, 50],     50, "dict",
     {"average": 49.75, "highest": 50, "lowest": 49.5, "pass_rate": 50.0}),
    ("[]",             [],             50, "error", None),
    ('[40, "60"]',     [40, "60"],     50, "error", None),
    ("[-1, 50, 101]",  [-1, 50, 101],  50, "error", None),
]

PROBES = [
    ("rounding",             [40, 60, 80],           50),
    ("booleans as marks",    [True, False],          50),
    ("tuple instead of list", (40, 60, 80),          50),
    ("pass_mark as string",  [40, 60],               "50"),
    ("pass_mark = 150",      [40, 60],               150),
    ("inclusive boundary",   [50],                   50),
]

REFERENCE = CASES[0]

# ----------------------------------------------------------- function lookup

SKIP = {"main", "print_results", "display", "show", "test", "demo", "run_test"}

def pick_function(mod, module_name):
    own = [(n, f) for n, f in vars(mod).items()
           if inspect.isfunction(f) and getattr(f, "__module__", None) == module_name
           and not n.startswith("_")]
    if not own:
        return None, None, "no module-level functions found"

    by_name = dict(own)
    if "analyze_marks" in by_name:
        return by_name["analyze_marks"], "analyze_marks", ""

    scored = []
    for n, f in own:
        if n.lower() in SKIP:
            continue
        try:
            nparams = len(inspect.signature(f).parameters)
        except (ValueError, TypeError):
            nparams = 0
        if nparams == 0:
            continue
        s = sum(w in n.lower() for w in ("analy", "mark", "grade", "score", "stat", "result"))
        scored.append((s, n, f))
    if not scored:
        return None, None, f"no function taking arguments; found: {[n for n, _ in own]}"
    scored.sort(key=lambda t: -t[0])
    _, name, fn = scored[0]
    note = f"function is named '{name}', not analyze_marks"
    if len(scored) > 1:
        note += f" (candidates: {[n for _, n, _ in scored]})"
    return fn, name, note


def call(fn, marks, pass_mark):
    try:
        params = inspect.signature(fn).parameters
        n = len([p for p in params.values()
                 if p.kind in (p.POSITIONAL_ONLY, p.POSITIONAL_OR_KEYWORD)])
    except (ValueError, TypeError):
        n = 1
    args = (marks,) if n <= 1 else (marks, pass_mark)
    how = "fn(marks)" if n <= 1 else "fn(marks, pass_mark)"
    try:
        return fn(*args), None, how
    except Exception as e:
        return None, e, how

# -------------------------------------------------------------- comparison

def compare(metric, expected, value):
    try:
        v = float(value)
    except (TypeError, ValueError):
        return False, f"{value!r} (not a number)"
    if abs(v - expected) < 0.01:
        return True, ""
    if metric == "pass_rate" and abs(v - expected / 100) < 0.0001:
        return False, f"{value} - a ratio, not a percentage"
    return False, f"{value} instead of {expected}"


def coverage(fn):
    _, marks, pm, _, expected = REFERENCE
    result, exc, how = call(fn, marks, pm)
    print(f"  Called as: {how}")
    if exc is not None:
        print(f"  COVERAGE: not measurable - reference input raises {type(exc).__name__}: {exc}\n")
        return
    if result is None:
        print("  COVERAGE: returned None (most likely prints instead of returning) - 0/4\n")
        return
    if not isinstance(result, dict):
        print(f"  COVERAGE: returned {type(result).__name__}, not a dict -> {result!r}\n")
        return

    found, lines = 0, []
    for m in ("average", "highest", "lowest", "pass_rate"):
        ok, val, key = find_metric(result, m)
        if not ok:
            lines.append(f"    - {m:<10} MISSING")
            continue
        found += 1
        good, note = compare(m, expected[m], val)
        renamed = "" if norm(key) == norm(m) else f'  [key named "{key}"]'
        lines.append(f"    + {m:<10} {'ok' if good else 'WRONG'}{('  ' + note) if note else ''}{renamed}")

    extra = [k for k in result if not any(find_metric({k: 1}, m)[0] for m in ALIASES)]
    print(f"  COVERAGE: {found}/4 required metrics")
    print("\n".join(lines))
    if extra:
        print(f"    extra keys added by the model: {extra}")
    print()


def behaviour(fn):
    print("  BEHAVIOUR (6 required cases):")
    passed = 0
    for label, marks, pm, expect, expected in CASES:
        result, exc, _ = call(fn, marks, pm)
        if exc is not None:
            if expect == "error":
                verdict, note = (("PASS", "ValueError") if isinstance(exc, ValueError)
                                 else ("FAIL", f"{type(exc).__name__} instead of ValueError"))
            else:
                verdict, note = "ERROR", f"{type(exc).__name__}: {exc}"
        elif expect == "error":
            verdict, note = "FAIL", f"no error raised, returned {result!r}"
        elif not isinstance(result, dict):
            verdict, note = "FAIL", f"returned {type(result).__name__}: {result!r}"
        else:
            bad, missing = [], []
            for m in ("average", "highest", "lowest", "pass_rate"):
                ok, val, _ = find_metric(result, m)
                if not ok:
                    missing.append(m); continue
                good, cmt = compare(m, expected[m], val)
                if not good:
                    bad.append(f"{m}: {cmt}")
            if missing and not bad:
                verdict, note = "PART", "missing " + ", ".join(missing)
            elif bad:
                verdict = "FAIL"
                note = "; ".join(bad) + (("; missing " + ", ".join(missing)) if missing else "")
            else:
                verdict, note = "PASS", ""
        passed += verdict == "PASS"
        print(f"    {verdict:<5} | {label:<14}" + (f" | {note}" if note else ""))
    print(f"\n  Behaviour total: {passed}/{len(CASES)}\n")


def probes(fn):
    print("  PROBES (beyond the required cases):")
    for name, marks, pm in PROBES:
        result, exc, _ = call(fn, marks, pm)
        if exc is not None:
            print(f"    {name:<21} | {type(exc).__name__}: {exc}")
        else:
            print(f"    {name:<21} | {result}")
    print()


def run_variant(module_name):
    print("=" * 78)
    print(f"  {module_name.upper()}")
    print("=" * 78)
    try:
        mod = importlib.import_module(module_name)
    except ModuleNotFoundError:
        print(f"  [skipped] no file {module_name}.py\n"); return
    except Exception as e:
        print(f"  [import failed] {type(e).__name__}: {e}\n"); return

    fn, name, note = pick_function(mod, module_name)
    if fn is None:
        print(f"  [no usable function] {note}\n"); return
    if note:
        print(f"  NOTE: {note}")
    coverage(fn)
    behaviour(fn)
    probes(fn)


if __name__ == "__main__":
    for name in ("a", "b", "c", "revised"):
        run_variant(name)
