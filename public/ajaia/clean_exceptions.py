#!/usr/bin/env python3
"""
clean_exceptions.py - Ajaia / Corrigan Peak, DET-121 support script.

Normalizes the FreightWorks exception export (terminal, carrier code, timestamp)
and prints a summary count by event type, plus a list of records that could
not be cleaned with confidence and why.

Usage:  python3 clean_exceptions.py exceptions.csv [--out cleaned.csv]
Self-test: python3 clean_exceptions.py --selftest
Standard library only (Python 3.8+).
"""
import csv
import re
import sys
from collections import Counter
from datetime import datetime

# Known terminal aliases -> canonical name. Unknown values are flagged, not guessed.
TERMINAL_ALIASES = {
    "terminal 1": "Terminal 1", "t1": "Terminal 1",
    "terminal 2": "Terminal 2", "t2": "Terminal 2",
    "terminal 3": "Terminal 3", "t3": "Terminal 3",
}

# Formats seen in the export. Order matters: ISO first, then US-style.
TS_FORMATS = [
    ("%Y-%m-%d %H:%M:%S", False),
    ("%Y-%m-%dT%H:%M:%SZ", True),   # explicit UTC
    ("%m/%d/%Y %H:%M", False),
]


def norm_terminal(raw):
    key = re.sub(r"\s+", " ", (raw or "").strip().lower())
    return TERMINAL_ALIASES.get(key)


def norm_carrier(raw):
    code = (raw or "").strip().upper()
    return code if re.fullmatch(r"[A-Z]{2,4}", code) else None


def norm_ts(raw):
    """Return (iso_string, is_utc, note) or (None, None, reason)."""
    raw = (raw or "").strip()
    for fmt, is_utc in TS_FORMATS:
        try:
            dt = datetime.strptime(raw, fmt)
        except ValueError:
            continue
        note = None
        if fmt.startswith("%m/%d"):
            # Month/day order can only be trusted when the day is > 12.
            if dt.day <= 12:
                return None, None, f"ambiguous date order (MM/DD vs DD/MM): {raw}"
            note = "seconds missing in source; set to :00"
        return dt.strftime("%Y-%m-%d %H:%M:%S"), is_utc, note
    return None, None, f"unrecognized timestamp format: {raw}"


def clean(rows):
    cleaned, issues = [], []
    for r in rows:
        rid = r.get("exception_id", "?")
        problems, notes = [], []

        terminal = norm_terminal(r.get("terminal"))
        if terminal is None:
            problems.append(f"unknown terminal '{r.get('terminal')}'")
        elif terminal != (r.get("terminal") or "").strip():
            notes.append(f"terminal '{r.get('terminal')}' -> '{terminal}'")

        carrier = norm_carrier(r.get("carrier_code"))
        if carrier is None:
            problems.append("carrier_code missing or invalid - needs Corrigan Peak to confirm")

        ts, is_utc, ts_note = norm_ts(r.get("event_ts"))
        if ts is None:
            problems.append(ts_note)
        else:
            if ts_note:
                notes.append(ts_note)
            if is_utc:
                notes.append("source marked UTC (Z); other rows have no timezone - "
                             "kept as-is, needs confirmation of the terminal's local zone")

        out = {
            "exception_id": rid,
            "terminal": terminal or "",
            "event_type": (r.get("event_type") or "").strip().lower(),
            "carrier_code": carrier or "",
            "event_ts": ts or "",
            "ts_is_utc": "yes" if is_utc else ("no" if ts else ""),
            "confidence": "low" if problems or is_utc else "high",
            "notes": "; ".join(problems + notes),
        }
        cleaned.append(out)
        if problems or is_utc:
            issues.append((rid, problems + ([n for n in notes if "UTC" in n])))
    return cleaned, issues


def summarize(cleaned):
    return Counter(r["event_type"] for r in cleaned)


def print_report(cleaned, issues):
    counts = summarize(cleaned)
    print("Exceptions by event type")
    print("------------------------")
    for etype, n in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0])):
        print(f"{etype:<22}{n}")
    print(f"{'TOTAL':<22}{sum(counts.values())}")
    print()
    print("Cleaned records")
    print("---------------")
    for r in cleaned:
        print(f"{r['exception_id']}  {r['terminal']:<10} {r['event_type']:<21} "
              f"{r['carrier_code'] or '(missing)':<9} {r['event_ts'] or '(unparsed)'}  "
              f"[{r['confidence']}]")
    print()
    print("Records not cleaned with confidence")
    print("-----------------------------------")
    if not issues:
        print("None")
    for rid, why in issues:
        print(f"{rid}: " + " | ".join(why))


def selftest():
    rows = list(csv.DictReader(open("exceptions.csv", newline="")))
    cleaned, issues = clean(rows)
    by_id = {r["exception_id"]: r for r in cleaned}
    # Terminals all resolve to the same canonical value
    assert {r["terminal"] for r in cleaned} == {"Terminal 3"}
    # Carrier codes are upper-cased; SWFT variants collapse to one code
    assert by_id["CPX-88213"]["carrier_code"] == "SWFT"
    assert by_id["CPX-88215"]["carrier_code"] == "SWFT"
    # Mixed timestamp formats land on one format
    assert by_id["CPX-88214"]["event_ts"] == "2026-08-14 09:45:00"
    assert by_id["CPX-88217"]["event_ts"] == "2026-08-15 08:02:00"
    # Missing carrier and the UTC-marked row are flagged, not silently "fixed"
    flagged = {rid for rid, _ in issues}
    assert flagged == {"CPX-88215", "CPX-88216"}, flagged
    # Counts match a hand count of the source file (2 missed, 2 doc, 1 sub)
    assert summarize(cleaned) == Counter(missed_pickup=2, doc_mismatch=2, carrier_substitution=1)
    # Edge cases: ambiguous date and unknown terminal are refused, not guessed
    assert norm_ts("03/04/2026 08:00")[0] is None
    assert norm_terminal("Terminal 9") is None
    print("Self-test passed: 8 checks against hand-verified expectations.")


def main(argv):
    if "--selftest" in argv:
        selftest()
        return
    if len(argv) < 2:
        print(__doc__)
        sys.exit(1)
    rows = list(csv.DictReader(open(argv[1], newline="")))
    cleaned, issues = clean(rows)
    print_report(cleaned, issues)
    if "--out" in argv:
        path = argv[argv.index("--out") + 1]
        with open(path, "w", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(cleaned[0].keys()))
            w.writeheader()
            w.writerows(cleaned)
        print(f"\nWrote {path}")


if __name__ == "__main__":
    main(sys.argv)
