#!/usr/bin/env python3
# One more table for each free directory. Run it after build.py:
#   python3 scripts/directories/extra.py
# It reads the ten CSV files in public/directories/files and writes
# src/data/directories/extra.json, so page text, table and download never differ.
import csv, json, os, statistics
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
STATES = dict(l.split(":") for l in "AL:Alabama AK:Alaska AZ:Arizona AR:Arkansas CA:California CO:Colorado CT:Connecticut DE:Delaware DC:District_of_Columbia FL:Florida GA:Georgia HI:Hawaii ID:Idaho IL:Illinois IN:Indiana IA:Iowa KS:Kansas KY:Kentucky LA:Louisiana ME:Maine MD:Maryland MA:Massachusetts MI:Michigan MN:Minnesota MS:Mississippi MO:Missouri MT:Montana NE:Nebraska NV:Nevada NH:New_Hampshire NJ:New_Jersey NM:New_Mexico NY:New_York NC:North_Carolina ND:North_Dakota OH:Ohio OK:Oklahoma OR:Oregon PA:Pennsylvania RI:Rhode_Island SC:South_Carolina SD:South_Dakota TN:Tennessee TX:Texas UT:Utah VT:Vermont VA:Virginia WA:Washington WV:West_Virginia WI:Wisconsin WY:Wyoming PR:Puerto_Rico".split())
state = lambda c: STATES.get(c, c).replace("_", " ")
rd = lambda slug: list(csv.DictReader(open(os.path.join(ROOT, "public/directories/files", f"list_of_{slug}_clean_rows.csv"), encoding="utf-8-sig")))
n0 = lambda v: f"{v:,.0f}"
num = lambda t: float(t) if t not in ("", None) else None
def pct(a, b):
    v = 100 * a / b if b else 0
    return f"{v:.0f} percent" if v >= 1 or v == 0 else "less than 1 percent"
def bands(rows, key, cuts):
    """cuts: (label, low, high). Rows without a value are left out."""
    return [(label, [r for r in rows if num(r[key]) is not None and lo <= num(r[key]) < hi]) for label, lo, hi in cuts]
total = lambda rs, k: sum(num(r[k]) or 0 for r in rs)
most = lambda rs: state(Counter(r["State"] for r in rs).most_common(1)[0][0])
INF = float("inf")
out = {}

r = rd("banks"); A = total(r, "Total assets in USD"); k = "Total assets in USD"
b = bands(r, k, [("Less than $100 million", 0, 1e8), ("$100 million to $500 million", 1e8, 5e8), ("$500 million to $1 billion", 5e8, 1e9), ("$1 billion to $10 billion", 1e9, 1e10), ("$10 billion to $100 billion", 1e10, 1e11), ("$100 billion or more", 1e11, INF)])
non = [x for x in r if x["Type"] == "Noninsured"]
out["banks"] = dict(rows=[[l, n0(len(x)), pct(len(x), len(r)), pct(total(x, k), A), n0(total(x, "Branches")), most(x)] for l, x in b],
    facts=dict(blank=n0(len(r) - sum(len(x) for _, x in b)), insured=n0(len(r) - len(non)), notInsured=n0(len(non)), under500=n0(len(b[0][1]) + len(b[1][1])), under500Share=pct(len(b[0][1]) + len(b[1][1]), len(r)),
    under500Assets=pct(total(b[0][1] + b[1][1], k), A), over100Assets=pct(total(b[5][1], k), A)))

r = rd("credit_unions"); A = total(r, k)
b = bands(r, k, [("Less than $10 million", 0, 1e7), ("$10 million to $50 million", 1e7, 5e7), ("$50 million to $100 million", 5e7, 1e8), ("$100 million to $500 million", 1e8, 5e8), ("$500 million to $1 billion", 5e8, 1e9), ("$1 billion to $10 billion", 1e9, 1e10), ("$10 billion or more", 1e10, INF)])
med = lambda x, key: n0(statistics.median([num(y[key]) for y in x if num(y[key]) is not None]))
out["credit_unions"] = dict(rows=[[l, n0(len(x)), n0(total(x, "Members")), med(x, "Full time employees"), pct(total(x, k), A)] for l, x in b],
    facts=dict(blank=n0(len(r) - sum(len(x) for _, x in b)), small=n0(len(b[0][1])), big=n0(len(b[-1][1])), bigShare=pct(total(b[-1][1], k), A)))

r = rd("hospitals")
b = bands(r, "Beds", [("Fewer than 25 beds", 0, 25), ("25 to 49 beds", 25, 50), ("50 to 99 beds", 50, 100), ("100 to 199 beds", 100, 200), ("200 to 499 beds", 200, 500), ("500 beds or more", 500, INF)])
b.append(("No bed figure", [x for x in r if num(x["Beds"]) is None]))
ty = lambda x, t: n0(sum(1 for y in x if y["Type"] == t))
own = lambda x, t: n0(sum(1 for y in x if y["Ownership"].startswith(t)))
out["hospitals"] = dict(rows=[[l, n0(len(x)), ty(x, "Acute care hospital"), ty(x, "Critical access hospital"), own(x, "Nonprofit"), own(x, "For profit"), n0(total(x, "Beds")) if l != "No bed figure" else "Not reported"] for l, x in b],
    facts=dict(under100=n0(sum(len(x) for _, x in b[:3])), under100Share=pct(sum(len(x) for _, x in b[:3]), sum(len(x) for _, x in b[:6])), over500BedsShare=pct(total(b[5][1], "Beds"), total(r, "Beds")), gov=own(r, "Government")))

r = rd("nursing_homes"); c = Counter(x["Chain"] for x in r if x["Chain"]); rows = []
for name, count in c.most_common(15):
    x = [y for y in r if y["Chain"] == name]; f = [y for y in x if num(y["Average residents per day"]) is not None and num(y["Certified beds"])]
    rows.append([name, n0(count), n0(len({y["State"] for y in x})), n0(total(x, "Certified beds")), n0(total(x, "Average residents per day")), pct(total(f, "Average residents per day"), total(f, "Certified beds"))])
top15 = sum(v for _, v in c.most_common(15))
out["nursing_homes"] = dict(rows=rows, facts=dict(top15=n0(top15), top15Share=pct(top15, len(r)), small=n0(sum(1 for v in c.values() if v <= 5))))

r = rd("surgery_centers"); have = [x for x in r if x["Specialties"]]; rows = []
sp = Counter(t for x in have for t in x["Specialties"].split("; "))
for t, v in sp.most_common():
    x = [y for y in have if t in y["Specialties"].split("; ")]
    rows.append([t, n0(v), n0(sum(1 for y in x if y["Specialties"] == t)), pct(v, len(have))])
out["surgery_centers"] = dict(rows=rows, facts=dict(blank=n0(len(r) - len(have)), onlyEndo=n0(sum(1 for y in have if y["Specialties"] == "Endoscopy")), onlyEye=n0(sum(1 for y in have if y["Specialties"] == "Eye surgery"))))

NEW = "2025-01-01"
r = rd("home_health_agencies"); st = Counter(x["State"] for x in r); rows = []
for (city, s), v in Counter((x["City"], x["State"]) for x in r).most_common(15):
    x = [y for y in r if (y["City"], y["State"]) == (city, s)]
    rows.append([city, state(s), n0(v), pct(v, st[s]), n0(sum(1 for y in x if y["Medicare start date"] >= NEW))])
out["home_health_agencies"] = dict(rows=rows, facts=dict(top15=n0(sum(int(q[2].replace(",", "")) for q in rows)), top15Share=pct(sum(int(q[2].replace(",", "")) for q in rows), len(r))))

r = rd("hospices"); rows = []
for l, lo, hi in [("Before 1990", "0", "1990"), ("1990 to 1999", "1990", "2000"), ("2000 to 2009", "2000", "2010"), ("2010 to 2019", "2010", "2020"), ("2020 to 2022", "2020", "2023"), ("2023 or later", "2023", "9999")]:
    x = [y for y in r if y["Medicare start date"] and lo <= y["Medicare start date"][:4] < hi]
    rows.append([l, n0(len(x)), pct(len(x), len(r)), own(x, "For profit"), own(x, "Nonprofit"), most(x)])
out["hospices"] = dict(rows=rows, facts=dict(blank=n0(sum(1 for y in r if not y["Medicare start date"])), since2010=n0(sum(1 for y in r if y["Medicare start date"] >= "2010")), since2010Share=pct(sum(1 for y in r if y["Medicare start date"] >= "2010"), len(r))))

r = rd("dialysis_centers"); c = Counter(x["Chain"] for x in r); rows = []
for name, v in [q for q in c.most_common(12) if q[0] not in ("Other", "")][:9]:
    x = [y for y in r if y["Chain"] == name]; w = [y for y in x if num(y["Stations"])]
    rows.append([name.replace(", Inc.", ""), n0(v), pct(v, len(r)), n0(len({y["State"] for y in x})), n0(total(x, "Stations")), f"{total(w, 'Stations') / len(w):.0f}", n0(sum(1 for y in x if "Home hemodialysis" in y["Services"]))])
out["dialysis_centers"] = dict(rows=rows, facts=dict(inCenter=n0(sum(1 for y in r if "In center" in y["Services"])), home=n0(sum(1 for y in r if "Home hemodialysis" in y["Services"] or "Peritoneal" in y["Services"]))))

r = rd("community_health_centers"); T = total(r, "Sites")
b = bands(r, "Sites", [("1 site", 1, 2), ("2 to 5 sites", 2, 6), ("6 to 10 sites", 6, 11), ("11 to 20 sites", 11, 21), ("21 to 50 sites", 21, 51), ("More than 50 sites", 51, INF)])
out["community_health_centers"] = dict(rows=[[l, n0(len(x)), pct(len(x), len(r)), n0(total(x, "Sites")), n0(total(x, "School sites")), n0(total(x, "Mobile sites"))] for l, x in b],
    facts=dict(one=n0(len(b[0][1])), over20=n0(len(b[4][1]) + len(b[5][1])), over20Share=pct(total(b[4][1], "Sites") + total(b[5][1], "Sites"), T)))

r = rd("colleges"); T = total(r, "Students"); rows = []; f = {}
for ctrl in ("Public", "Private nonprofit", "Private for profit"):
    for lv, word in (("Four years or more", "four years or more"), ("Two years", "two years")):
        x = [y for y in r if y["Control"] == ctrl and y["Level"] == lv]; big = max(x, key=lambda y: num(y["Students"]) or 0)
        rows.append([f"{ctrl}, {word}", n0(len(x)), n0(total(x, "Students")), pct(total(x, "Students"), T), med(x, "Students"), big["College"]])
        f[(ctrl, lv)] = n0(len(x))
out["colleges"] = dict(rows=rows, facts=dict(public4=f[("Public", "Four years or more")], public2=f[("Public", "Two years")], nonprofit4=f[("Private nonprofit", "Four years or more")]))

json.dump(out, open(os.path.join(ROOT, "src/data/directories/extra.json"), "w"), indent=1, ensure_ascii=False)
for s, v in out.items():
    print("##", s, v["facts"]); [print("  ", " | ".join(q)) for q in v["rows"]]
