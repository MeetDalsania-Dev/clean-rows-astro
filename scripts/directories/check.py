"""Second count of the free lists with another method than more.py.

usage: python3 scripts/directories/check.py <slug> [slug ...]
Reads CSV, Excel and JSON of each list and fails when rows, ids or the top states differ.
"""
import csv, json, os, re, sys
from collections import Counter
import openpyxl
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
bad = 0
for slug in sys.argv[1:]:
    base = f"{ROOT}/public/directories/files/list_of_{slug}_clean_rows"
    with open(base + ".csv", encoding="utf-8-sig", newline="") as f:
        c = list(csv.reader(f))
    wb = openpyxl.load_workbook(base + ".xlsx", read_only=True)["List"]
    x = [["" if v is None else str(v) for v in r] for r in wb.iter_rows(min_row=2, values_only=True)]
    j = json.load(open(f"{ROOT}/src/data/directories/{slug}.json"))
    st = c[0].index("State")
    top = Counter(r[st] for r in c[1:]).most_common(3)
    said = [int(v.replace(",", "")) for _, v in j["facts"]["s"][:3]]
    table = sum(int(r[1].replace(",", "")) for r in j["states"][:-1])
    same = sum(1 for a, b in zip(c[1:], x[1:]) if a[-1].lstrip("'") != b[-1])
    text = "\n".join(",".join(r) for r in c)
    problems = []
    if not len(c) - 1 == len(x) - 1 == j["total"] == int(j["facts"]["total"].replace(",", "")) == table: problems.append("row counts differ")
    if c[0] != x[0] or c[0] != j["columns"]: problems.append("columns differ")
    if same: problems.append(f"{same} ids differ between CSV and Excel")
    if [v for _, v in top] != said: problems.append("top states differ")
    if len({r[-1] for r in c[1:]}) != len(c) - 1: problems.append("an id appears twice")
    if re.search(r"[\w.]+@[\w-]+\.\w", text): problems.append("an email address is in the file")
    if os.path.getsize(base + ".xlsx") > 3e6: problems.append("Excel is over 3 MB")
    print(f"{slug:28s} csv {len(c) - 1:6d}  excel {len(x) - 1:6d}  json {j['total']:6d}  state table {table:6d}  xlsx {os.path.getsize(base + '.xlsx') / 1e6:.2f} MB  {'; '.join(problems) or 'all equal'}")
    bad += len(problems)
sys.exit(1 if bad else 0)
