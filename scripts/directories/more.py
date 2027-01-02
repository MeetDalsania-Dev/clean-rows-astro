"""Builds the free lists of Build 23 with the functions of build.py.

usage: python3 scripts/directories/more.py <folder with the raw files> [slug ...]

Writes public/directories/files/*.csv and *.xlsx plus src/data/directories/*.json.
The extra table of each page is in the same JSON file. SOURCES.md says where each raw file comes from.
Only organizations are kept. Rows in the name of a person are taken out and counted.
"""
import os, re, sys, statistics
HERE = os.path.dirname(os.path.abspath(__file__))
text = open(os.path.join(HERE, "build.py"), encoding="utf-8").read()
text = text.replace("if isinstance(v, int):\n                sh.write_number", "if isinstance(v, (int, float)):\n                sh.write_number")  # teachers can be 4.5
exec(text.split("# ---------------------------------------------------------------- raw files with mixed case")[0])
import glob
import openpyxl

# Names of people that the rules below cannot see were read by hand. They stand in private_names.json
# in the folder with the raw files and never in this repo, because the repo is public.
PRIV = json.load(open(os.path.join(RAW, "private_names.json"), encoding="utf-8"))
only = set(sys.argv[2:])
want = lambda s: not only or s in only
med = lambda v: statistics.median(v) if v else 0
half = lambda v: n0(int(v + 0.5))
share = lambda a, b: "less than 1 percent" if a and 100 * a / b < 0.5 else f"{int(100 * a / b + 0.5)} percent"
the = lambda s: STATES.get(s, s)


def put(slug, title, columns, rows, show, states, facts, extra):
    """save() of build.py, then the extra table goes into the same file."""
    save(slug, title, columns, rows, show, states, facts)
    p = os.path.join(DATA, slug + ".json")
    d = json.load(open(p))
    d["extra"] = extra
    json.dump(d, open(p, "w"), indent=1, ensure_ascii=False)


# The finished files and the district names teach the spelling of names in capitals.
for f in sorted(glob.glob(os.path.join(FILES, "*.csv"))):
    if re.search(r"banks|colleges|community_health|credit_unions", f):
        with open(f, encoding="utf-8-sig", newline="") as fh:
            learn([" ".join(list(r.values())[:4]) for r in csv.DictReader(fh)])
lea = rd("ccd/ccd_lea_029_2526_w_0a_050626.csv", "latin1") if want("school_districts") or want("private_schools") else []
learn([x["LEA_NAME"] + " " + x["LCITY"] + " " + x["LSTREET1"] for x in lea])
FORCE.update({"isd": "ISD", "cisd": "CISD", "usd": "USD", "sd": "SD", "csd": "CSD", "hsd": "HSD", "boces": "BOCES", "sda": "SDA", "acsi": "ACSI", "abc": "ABC", "sspx": "SSPX", "rsm": "RSM", "stem": "STEM", "steam": "STEAM", "miami-dade": "Miami-Dade", "desoto": "DeSoto", "mckinley": "McKinley", "mcallen": "McAllen", "bnos": "Bnos", "bais": "Bais", "yaakov": "Yaakov", "vino": "Vino", "uta": "UTA", "lev": "Lev", "nyc": "NYC", "hy": "Hy", "vee": "Vee"})

# ------------------------------------------------ school districts (NCES CCD)
if want("school_districts"):
    fed = [x for x in lea if x["FIPST"] == "59" and x["LEA_TYPE"] in ("1", "2") and x["SY_STATUS_TEXT"] not in ("Closed", "Inactive", "Future")]  # Bureau of Indian Education, one entry for nearly every school
    reg = [x for x in lea if x["LEA_TYPE"] in ("1", "2") and x["FIPST"] != "59"]
    keep = [x for x in reg if x["SY_STATUS_TEXT"] not in ("Closed", "Inactive", "Future")]
    G = lambda a, b: "" if a in ("", "N", "M", "-1") or b in ("", "N", "M") else (a if a == b else f"{a} to {b}")
    gr = lambda t: {"PK": "PK", "KG": "K", "UG": "Ungraded", "AE": "Adult"}.get(t, t.lstrip("0") or t)
    rows = []
    for x in keep:
        a = "L" if x["LSTREET1"] else "M"
        rows.append([nice(re.sub(r"\s*\(\d+\)$| in the county of Denver and State of C$", "", x["LEA_NAME"])), addr(x[a + "STREET1"]), place(x[a + "CITY"]), x[a + "STATE"], zip5(x[a + "ZIP"]), phone(x["PHONE"]), web(x["WEBSITE"]), G(gr(x["GSLO"]), gr(x["GSHI"])), num(x["OPERATIONAL_SCHOOLS"]), "Yes" if x["LEA_TYPE"] == "2" else "No", x["LEAID"]])
    rows.sort(key=lambda r: r[0]); rows.sort(key=lambda r: -(r[8] or 0))
    check("lea", rows, lambda r: r[10])
    SCH = lambda rs: sum(r[8] or 0 for r in rs)
    big = lambda rs: rs and max(rs, key=lambda r: r[8] or 0)[0] or "None"
    states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), n0(SCH(rs)), n0(sum(1 for r in rs if r[8] == 1)), n0(sum(1 for r in rs if (r[8] or 0) >= 20)), big(rs)])
    ts = top_states(rows, lambda r: r[3])
    band = [("No school of its own", 0, 0), ("1 school", 1, 1), ("2 to 4 schools", 2, 4), ("5 to 9 schools", 5, 9), ("10 to 24 schools", 10, 24), ("25 to 99 schools", 25, 99), ("100 schools or more", 100, 9999)]
    ex = []
    for l, lo, hi in band:
        m = [r for r in rows if lo <= (r[8] or 0) <= hi]
        ex.append([l, n0(len(m)), share(len(m), len(rows)), n0(SCH(m)), share(SCH(m), SCH(rows)), the(C(r[3] for r in m).most_common(1)[0][0])])
    small = sum(1 for r in rows if 1 <= (r[8] or 0) <= 4)
    facts = dict(total=n0(len(rows)), s=[[a, n0(b)] for a, b in ts], schools=n0(SCH(rows)), one=n0(sum(1 for r in rows if r[8] == 1)), none=n0(sum(1 for r in rows if not r[8])), noneTop=[[the(a), n0(b)] for a, b in C(r[3] for r in rows if not r[8]).most_common(3)], small=n0(small), smallS=share(small, len(rows)), over100=n0(sum(1 for r in rows if (r[8] or 0) >= 100)), over100S=share(sum(r[8] for r in rows if (r[8] or 0) >= 100), SCH(rows)), middle=half(med([r[8] or 0 for r in rows])), web=n0(sum(1 for r in rows if r[6])), phone=n0(sum(1 for r in rows if r[5])), part=n0(sum(1 for r in rows if r[9] == "Yes")), first=[rows[0][0], rows[0][3], n0(rows[0][8])], closed=n0(len(reg) - len(keep)), charter=n0(sum(1 for x in lea if x["LEA_TYPE_TEXT"].startswith("Independent charter") and x["SY_STATUS_TEXT"] not in ("Closed", "Inactive", "Future"))), service=n0(sum(1 for x in lea if x["LEA_TYPE_TEXT"].startswith("Service") and x["SY_STATUS_TEXT"] not in ("Closed", "Inactive", "Future"))), all=n0(len(lea)), second=[rows[1][0], rows[1][3], n0(rows[1][8])], nyc=n0(sum(1 for x in keep if x["LEA_TYPE"] == "2" and x["ST"] == "NY")), fed=n0(len(fed)), base=n0(sum(1 for r in rows if r[3] in FIFTY)))
    put("school_districts", "List of school districts in the US", ["School district", "Address", "City", "State", "ZIP", "Phone", "Website", "Grades", "Schools", "Part of a supervisory union", "NCES district ID"], rows, [0, 2, 3, 8, 7, 6], states, facts, ex)

# ------------------------------------------------ private schools (NCES PSS)
ORIENT = dict(x.split("=") for x in "1=Roman Catholic|2=African Methodist Episcopal|3=Amish|4=Assembly of God|5=Baptist|6=Brethren|7=Calvinist|8=Christian, no denomination|9=Church of Christ|10=Church of God|11=Church of God in Christ|12=Church of the Nazarene|13=Disciples of Christ|14=Episcopal|15=Friends|16=Greek Orthodox|17=Islamic|18=Jewish|19=Latter Day Saints|20=Lutheran, Missouri Synod|21=Lutheran, ELCA|22=Lutheran, Wisconsin Synod|23=Lutheran, other|24=Mennonite|25=Methodist|26=Pentecostal|27=Presbyterian|28=Seventh Day Adventist|29=Other religion|30=Not religious".split("|"))
GRADE = ["", "Ungraded", "PK", "K", "K", "1", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]
KIND = {"1": "Elementary or secondary", "2": "Montessori", "3": "Special program", "4": "Special education", "5": "Career or technical", "6": "Alternative or other", "7": "Early childhood"}
if want("private_schools"):
    src = rd("pss/pss2324_pu.csv", "latin1")
    keep = [x for x in src if x["P425"] != "1" and x["P420"] != "1"]
    rows = []
    for x in keep:
        loc = bool(x["PL_ADD"])
        a, b = GRADE[int(x["LOGR2024"])], GRADE[int(x["HIGR2024"])]
        rows.append([nice(x["PINST"]), addr(x["PL_ADD"] if loc else x["PADDRS"]), place(x["PL_CIT"] if loc else x["PCITY"]), x["PL_STABB"] if loc else x["PSTABB"], zip5(x["PL_ZIP"] if loc else x["PZIP"]), place(x["PCNTNM"]), phone(x["PPHONE"]), a if a == b else f"{a} to {b}", num(x["NUMSTUDS"]), round(float(x["NUMTEACH"]), 1) if x["NUMTEACH"] else None, ORIENT[x["ORIENT"]], KIND[x["P415"]], x["PPIN"]])
    # Amish schools and schools with a "care of" line often use the home of a parent as address.
    care = r"\s*,?\s*\bC ?/ ?O\b.*$|\s*\bCARE OF\b.*$"
    private = 0
    for r in rows:
        if re.search(care, r[0] + " | " + r[1], re.I) or r[10] == "Amish":
            r[0] = re.sub(care, "", r[0], flags=re.I); r[1] = ""; r[6] = ""; private += 1
    named = sum(1 for r in rows if not r[0] or r[0] in PRIV["school_names"])
    rows = [r for r in rows if r[0] and r[0] not in PRIV["school_names"]]
    for r in rows:
        if r[9] is not None and r[9] == int(r[9]): r[9] = int(r[9])
    rows.sort(key=lambda r: r[0]); rows.sort(key=lambda r: -(r[8] or 0))
    check("pss", rows, lambda r: r[12])
    ST = lambda rs: sum(r[8] or 0 for r in rs)
    cath = lambda rs: sum(1 for r in rs if r[10] == "Roman Catholic")
    nonr = lambda rs: sum(1 for r in rs if r[10] == "Not religious")
    states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), n0(ST(rs)), n0(cath(rs)), n0(len(rs) - cath(rs) - nonr(rs)), n0(nonr(rs))])
    ts = top_states(rows, lambda r: r[3]); oc = C(r[10] for r in rows)
    ex = []
    for o, v in oc.most_common(12):
        m = [r for r in rows if r[10] == o]; t = [r for r in m if r[9]]
        ex.append([o, n0(v), share(v, len(rows)), n0(ST(m)), half(med([r[8] for r in m])), f"{ST(t) / sum(r[9] for r in t):.1f}"])
    under50 = sum(1 for r in rows if r[8] < 50)
    kt = C(r[11] for r in rows)
    facts = dict(total=n0(len(rows)), students=n0(ST(rows)), studentsM=f"{ST(rows) / 1e6:.1f} million", s=[[a, n0(b)] for a, b in ts], relig=n0(len(rows) - oc["Not religious"]), religS=share(len(rows) - oc["Not religious"], len(rows)), cath=n0(oc["Roman Catholic"]), cathS=share(oc["Roman Catholic"], len(rows)), cathSt=share(ST([r for r in rows if r[10] == "Roman Catholic"]), ST(rows)), non=n0(oc["Not religious"]), middle=half(med([r[8] for r in rows])), under50=n0(under50), under50S=share(under50, len(rows)), over1000=n0(sum(1 for r in rows if r[8] >= 1000)), over500=n0(sum(1 for r in rows if r[8] >= 500)), home=n0(sum(1 for x in src if x["P425"] == "1")), hs=n0(sum(1 for x in src if x["P420"] == "1")), out=n0(len(src) - len(rows)), answered=n0(len(src)), private=n0(sum(1 for r in rows if r[10] == "Amish" or not r[1])), named=n0(named), both=n0(sum(1 for x in src if x["P425"] == "1" and x["P420"] == "1")), ratio50=n0(sum(1 for r in rows if r[9] and r[8] / r[9] > 50)), phone=n0(sum(1 for r in rows if r[6])), mont=n0(kt["Montessori"]), sped=n0(kt["Special education"]), early=n0(kt["Early childhood"]), regular=n0(kt["Elementary or secondary"]), boys=n0(sum(1 for x in keep if x["P335"] == "3")), girls=n0(sum(1 for x in keep if x["P335"] == "2")), amish=n0(oc["Amish"]), jewish=n0(oc["Jewish"]), jewishMid=half(med([r[8] for r in rows if r[10] == "Jewish"])), amishMid=half(med([r[8] for r in rows if r[10] == "Amish"])), official="30,553", officialStudents="5,096,365")
    put("private_schools", "List of private schools in the US", ["School", "Address", "City", "State", "ZIP", "County", "Phone", "Grades", "Students", "Teachers", "Religion", "Type", "NCES school ID"], rows, [0, 2, 3, 8, 10, 6], states, facts, ex)

# ------------------------------------------------ wineries, distilleries, distributors (TTB)
# A row stays only when the permit holder is clearly an organization. No street is published,
# because small permit holders can work from home.
FORM = r"\b(LLC|PLLC|INC|INCORPORATED|CORP|CORPORATION|CO|COMPANY|COMPANIES|LTD|LIMITED|LC|LP|LLP|LLLP|PC|PBC|SRL|GMBH|SA|PLC|USA|ENTERPRISES?|ASSOCIATION|ASSOCIATES|COOPERATIVE|COOP|UNIVERSITY|COLLEGE|FOUNDATION|CHURCH|ABBEY|MONASTERY|CITY OF|TOWN OF|COUNTY OF|STATE OF|COUNTY|TRIBE|NATION|SOCIETY|MUSEUM|GROUP|HOLDINGS?|VENTURES?|PARTNERS|INDUSTRIES|INTERNATIONAL)\b|LLC$"
WORK = r"\b(WINE|WINES|WINERY|WINERIES|WINEWORKS|WINEGROWERS|WINEMAKERS|VINEYARDS?|VINTNERS?|VINO|VINOS|VINTAGE|VINICULTURE|VITICULTURE|CELLARS?|ESTATES?|MEADERY|MEADWORKS|MEADS?|CIDERY|CIDERS?|CIDERWORKS|DISTILLERY|DISTILLERS?|DISTILLING|DISTILLERIES|DISTILLATION|DISTILLATES|SPIRITS?|LIQUORS?|BREWERY|BREWING|BREWERS|BREWHOUSE|BREWPUB|BEVERAGES?|IMPORTS?|IMPORTERS?|EXPORTS?|TRADING|DISTRIBUTORS?|DISTRIBUTION|DISTRIBUTING|WHOLESALE|WHOLESALERS?|FARMS?|ORCHARDS?|RANCH|PRODUCTS|FOODS?|MARKETING|MARKET|MARKETS|STORES?|SHOP|RESTAURANTS?|GROCERY|GROCERS|SELECTIONS|MERCHANTS?|BRANDS?|BOTTLING|BOTTLERS|DRINKS|SUPPLY|LOGISTICS|WAREHOUSE|PACKAGE|SERVICES|SOLUTIONS|CONSULTING|MANAGEMENT|PRODUCTIONS?|DESIGNS?|VODKA|WHISKEY|WHISKY|BOURBON|RUM|TEQUILA|GIN|SAKE|BEERS?|KITCHEN|CAFE|BAR|TAVERN|PUB|HOTEL|RESORT|CLUB|INN)\b"
def plain(t):
    t = re.sub(r"['’\"()]", "", re.sub(r"[.,/\-]", " ", (t or "").upper()))
    return re.sub(r"\b((?:[A-Z] ){1,4}[A-Z])\b", lambda m: m.group(1).replace(" ", ""), re.sub(r"\s+", " ", t)).strip()
def holder(owner):
    """The permit holder without a trade name behind DBA and without the name of a general partner."""
    t = re.split(r"\bDBA\b|\bD/B/A\b", owner or "", flags=re.I)[0].strip(" ,-")
    return re.sub(r",[^,]*(,\s*(LLC|L\.L\.C\.|INC\.?|LP|LTD\.?|CORP\.?))?,?\s*\(?\s*(ITS\s+)?GENERAL PARTNER\)?\s*$", "", t, flags=re.I).strip(" ,")
FIRM = r"\b(LLC|INC|INCORPORATED|CORP|CORPORATION|CO|COMPANY|LTD|LIMITED|LP|LLP|LLLP)\b"
def is_org(owner):
    o = plain(holder(owner))
    if re.search(r"\bPARTNERS?\b", o) and re.search(r" AND |&", owner, re.I) and not re.search(FIRM, o): return False  # two people who share a permit
    if re.search(FORM, o): return True
    if re.search(r"\b(TRUST|ESTATE OF)\b", o): return False
    if re.search(r"\b(JR|SR|II|III|IV|MR|MRS|DR)\b", o) and not re.search(r"\b(WINERY|VINEYARDS?|DISTILLERY|CELLARS)\b", o): return False
    return bool(re.search(WORK, o))
# What the name says about a wholesaler. Our own reading, the page says so.
STORE = r"\b(LIQUORS?|LIQUOR STORE|PACKAGE|STORES?|MARKETS?|MARKETPLACE|SUPERMARKETS?|SUPER ?CENTER|GROCER(Y|S|IES)?|FOODS?|FOOD STORES|PHARMACY|DRUGS?|WALGREENS?|SAFEWAY|HY VEE|FAREWAY|FRED MEYER|HANNAFORD|COSTCO|SAMS CLUB|SAMS (EAST|WEST)|THRIFTY PAYLESS|RITE AID|ALBERTSONS|KROGER|WALMART|WAL MART|TARGET|CVS|SPECS FAMILY|WINE SHOP|BOTTLE SHOP|SHOP|MART|DELI|CAFE|RESTAURANTS?|GRILL|BAR|BISTRO|PIZZA|KITCHEN|HOTEL|RESORT|CLUB|TAVERN|PUB|7 ELEVEN|CONVENIENCE|OIL|PETROLEUM|GAS|TOTAL WINE|BEVMO|RD AMERICA)\b"
DIST = r"\b(DISTRIBUTORS?|DISTRIBUTION|DISTRIBUTING|DISTRIBUTORSHIP|WHOLESALE|WHOLESALERS?|BEVERAGE CO|GLAZERS|BREAKTHRU|REPUBLIC NATIONAL|JOHNSON BROTHERS|YOUNGS MARKET|ANHEUSER BUSCH|SALES)\b"
IMPO = r"\b(IMPORTS?|IMPORTERS?|IMPORTING|IMPORT EXPORT|SELECTIONS|TRADING|TRADERS?)\b"
PROD = r"\b(WINERY|WINERIES|VINEYARDS?|CELLARS?|VINTNERS?|WINES|ESTATES?|BREWERY|BREWING|DISTILLERY|DISTILLING|DISTILLERS|MEADERY|CIDERY|CIDER)\b"
def kind(r):
    t = plain(r[0] + " " + r[1])
    if re.search(DIST, re.sub("COSTCO WHOLESALE", "COSTCO", t)) and not re.search(r"\b(COSTCO|SAMS|WALGREENS?)\b", t): return "Distributor"
    if re.search(STORE, t): return "Store, bar or restaurant"
    if re.search(IMPO, t): return "Importer or trader"
    if re.search(PROD, t) or r[6] != "None": return "Producer or wine brand"
    return "Not clear from the name"
TTB = {"wineries": "FRL_Wine_Producer_and_Blender_Permit_List.csv", "distilleries": "FRL_Spirits_Producers_and_Bottlers_List.csv", "alcohol_distributors": "FRL_Alcohol_Wholesaler_Permit_List.csv"}
if any(want(s) for s in TTB):
    raw = {s: rd("ttb/" + f) for s, f in TTB.items()}
    key = lambda x: (re.sub(r"\b(LLC|INC|CORP|CORPORATION|CO|COMPANY|LTD|LP|THE)\b| ", "", plain(x["Owner_Name"])), x["State"])
    holds = {s: {key(x) for x in v} for s, v in raw.items()}
    LABEL = {"wineries": "Wine producer", "distilleries": "Spirits producer", "alcohol_distributors": "Wholesaler"}
    LONG_ = {"N": "North", "S": "South", "E": "East", "W": "West"}
    saint = lambda t: re.sub(r"^([NSEW])\.? (?=[A-Z][a-z])", lambda m: LONG_[m.group(1)] + " ", re.sub(r"^(Saint|St)\.? (?=\w)", "St. ", re.sub(r"^(St|Mt)\.(?=[A-Z])", r"\1. ", t)))  # the register spells one town in three ways
    def tname(t):
        t = nice(t)
        t = re.sub(r"\bL\.? ?L\.? ?C\b\.?", "LLC", t, flags=re.I)
        t = re.sub(r"^HY-VEE", "Hy-Vee", re.sub(r"^Rd America", "RD America", t))
        return re.sub(r"\b(Llc|Lp|Llp)\b", lambda m: m.group(1).upper(), t)
    for slug, raws in raw.items():
        keep = [x for x in raws if is_org(x["Owner_Name"]) and x["Permit_Number"] not in PRIV["permits"]]
        if not want(slug): continue
        rows = []
        for x in keep:
            other = "; ".join(LABEL[s] for s in TTB if s != slug and key(x) in holds[s])
            own = tname(holder(x["Owner_Name"])); op = tname(x["Operating_Name"])
            op = re.sub(r"^(DBA|D/B/A)[: ]+", "", op, flags=re.I)
            if "@" in op or not re.search(r"[A-Za-z]{2}", op): op = ""
            rows.append([op or own, own, saint(place(x["City"])), x["State"], zip5(x["Prem_Zip"]), saint(place(x["Prem_County"])), other or "None", x["Permit_Number"]])
        if slug == "alcohol_distributors":
            for r in rows: r.insert(7, kind(r))
        rows.sort(key=lambda r: (r[3], r[2], r[0].lower()))
        check(slug, rows, lambda r: r[-1])
        cities = C((r[2], r[3]) for r in rows); comp = C(key(x) for x in keep)
        comps = len({k[0] for k in comp})
        o1, o2 = [LABEL[s] for s in TTB if s != slug]
        hold = lambda rs, t: sum(1 for r in rs if t in r[6])
        cityn = lambda rs: len({(r[2], r[3]) for r in rs})
        def topcity(rs):
            if not rs: return "None"
            (c_, s_), v = C((r[2], r[3]) for r in rs).most_common(1)[0]
            return f"{c_} ({v})" if len({r[3] for r in rs}) == 1 else f"{c_}, {the(s_)} ({v})"
        states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), n0(cityn(rs)), n0(hold(rs, o1)), n0(hold(rs, o2)), topcity(rs)])
        ts = top_states(rows, lambda r: r[3], 6)
        by = collections.defaultdict(list)
        for x in keep: by[key(x)[0]].append(x)
        ex = []
        if slug == "alcohol_distributors":
            for k, m in sorted(by.items(), key=lambda t: (-len(t[1]), t[0]))[:15]:
                ex.append([tname(C(x["Owner_Name"] for x in m).most_common(1)[0][0]), n0(len(m)), n0(len({x["State"] for x in m})), the(C(x["State"] for x in m).most_common(1)[0][0])])
        else:
            for (c_, s_), v in cities.most_common(15):
                m = [r for r in rows if (r[2], r[3]) == (c_, s_)]; tot = sum(1 for r in rows if r[3] == s_)
                ex.append([c_, the(s_), n0(v), share(v, tot), n0(hold(m, "Wholesaler")), n0(hold(m, "Spirits producer" if slug == "wineries" else "Wine producer"))])
        few = [(the(s), sum(1 for r in rows if r[3] == s)) for s in FIFTY if s != "DC"]; few.sort(key=lambda t: t[1])
        facts = dict(total=n0(len(rows)), raw=n0(len(raws)), out=n0(len(raws) - len(keep)), companies=n0(comps), s=[[a, n0(b)] for a, b in ts], topS=share(ts[0][1], len(rows)), top3S=share(sum(b for _, b in ts[:3]), len(rows)), few=[[a, n0(b)] for a, b in few[:3]], o1=n0(hold(rows, o1)), o1S=share(hold(rows, o1), len(rows)), o2=n0(hold(rows, o2)), o2S=share(hold(rows, o2), len(rows)), alone=n0(sum(1 for r in rows if r[6] == "None")), aloneS=share(sum(1 for r in rows if r[6] == "None"), len(rows)), brew=n0(sum(1 for r in rows if re.search(r"brew", r[0] + r[1], re.I))), cider=n0(sum(1 for r in rows if re.search(r"cider", r[0] + r[1], re.I))), mead=n0(sum(1 for r in rows if re.search(r"\bmead|meadery", r[0] + r[1], re.I))), cities=[[a, the(b), n0(v)] for (a, b), v in cities.most_common(5)], places=n0(len(cities)), multi=n0(sum(1 for m in by.values() if len(m) > 1)), over10=n0(sum(1 for m in by.values() if len(m) >= 10)), store=n0(sum(1 for r in rows if re.search(r"liquor|package store|wine shop|sam's club|costco|total wine", r[0] + " " + r[1], re.I))))
        first = {"wineries": "Winery", "distilleries": "Distillery", "alcohol_distributors": "Distributor"}[slug]
        title = {"wineries": "List of wineries in the US", "distilleries": "List of distilleries in the US", "alcohol_distributors": "List of alcohol distributors in the US"}[slug]
        if slug == "alcohol_distributors":
            kd = C(r[7] for r in rows); facts["kinds"] = [[a, n0(b), share(b, len(rows))] for a, b in kd.most_common()]
            facts["dist"] = n0(kd["Distributor"]); facts["storeN"] = n0(kd["Store, bar or restaurant"]); facts["storeS"] = share(kd["Store, bar or restaurant"], len(rows))
            K = ["Distributor", "Importer or trader", "Store, bar or restaurant", "Producer or wine brand"]
            states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), *[n0(sum(1 for r in rs if r[7] == t)) for t in K], topcity(rs)])
            put(slug, title, [first, "Company", "City", "State", "ZIP", "County", "Other permits", "Kind by name", "TTB permit number"], rows, [0, 1, 2, 3, 7, 6], states, facts, ex)
        else:
            put(slug, title, [first, "Company", "City", "State", "ZIP", "County", "Other permits", "TTB permit number"], rows, [0, 1, 2, 3, 5, 6], states, facts, ex)

# PART 2
xl = lambda f, s=0: [[("" if v is None else v) for v in r] for r in openpyxl.load_workbook(os.path.join(RAW, f), read_only=True).worksheets[s].iter_rows(values_only=True)]
val = lambda v: None if v in ("", ".", None) else float(v)
whole = lambda v: None if v is None else int(v + 0.5)

# ------------------------------------------------ electric utilities (EIA 861 and 861S)
# A utility is here when it has at least one customer on its own wires in 2025. Part A is power and
# wires together, part C is wires only. Part B and D are sellers without wires.
if want("electric_utilities"):
    OWN = ["Investor owned", "Cooperative", "Municipal", "Political subdivision", "State", "Federal"]
    U = {}
    def util(i, name, own):
        return U.setdefault(int(i), dict(name=name, own=own.capitalize(), st=C(), cust=0, mwh=0, rev=0, hr=0, hs=0, ami=None, met=None, cty=set()))
    long = [r for f, s in (("eia/Sales_Ult_Cust_2025.xlsx", 0), ("eia/Sales_Ult_Cust_2025.xlsx", 1)) for r in xl(f, s)]
    have = {(r[1], r[6], r[3]) for r in long}
    long += [r for r in xl("eia/Delivery_Companies_2025.xlsx") if (r[1], r[6], r[3]) not in have]
    served = collections.defaultdict(C)  # state -> utility -> customers
    skipped = C()
    for r in long:
        if r[0] != 2025 or str(r[7]).capitalize() not in OWN or r[3] not in ("A", "C"):
            if r[0] == 2025 and r[7]: skipped[(r[7], r[1])] += 1
            continue
        u = util(r[1], r[2], r[7]); c_ = val(r[23]) or 0
        u["st"][r[6]] += c_; u["cust"] += c_; u["mwh"] += val(r[22]) or 0; u["rev"] += val(r[21]) or 0
        served[r[6]][int(r[1])] += c_
        if r[3] == "A": u["hr"] += val(r[9]) or 0; u["hs"] += val(r[10]) or 0
    short = [r for r in xl("eia/Short_Form_2025.xlsx") if r[0] == 2025]
    for r in short:
        u = util(r[1], r[2], r[3]); c_ = val(r[8]) or 0
        u["st"][r[4]] += c_; u["cust"] += c_; u["mwh"] += val(r[7]) or 0; u["rev"] += val(r[6]) or 0
        served[r[4]][int(r[1])] += c_
    for s in (0, 1):
        for r in xl("eia/Advanced_Meters_2025.xlsx", s):
            if r[0] == 2025 and int(r[1]) in U:
                u = U[int(r[1])]; tot = [val(r[i]) for i in (11, 16, 26)]
                if any(v is not None for v in tot):
                    u["ami"] = (u["ami"] or 0) + (tot[1] or 0); u["met"] = (u["met"] or 0) + sum(v or 0 for v in tot)
    home = {int(r[1]): r[3] for s in (0, 1) for r in xl("eia/Utility_Data_2025.xlsx", s) if r[0] == 2025}
    for s in (0, 1):
        for r in xl("eia/Service_Territory_2025.xlsx", s):
            if r[0] == 2025 and int(r[1]) in U: U[int(r[1])]["cty"].add((r[4], r[5]))
    def ename(t):
        t = re.sub(r"\s*-?\s*\((?:[A-Z]{2}|Granite State Electri)\)?$", "", t.strip())
        for a, b in (("Elec", "Electric"), ("El", "Electric"), ("Pwr", "Power"), ("Lt", "Light"), ("Lgt", "Light"), ("Utils", "Utilities"), ("Util", "Utility"), ("Coop", "Cooperative"), ("Coop.", "Cooperative"), ("Auth", "Authority"), ("Assn", "Association"), ("Assoc", "Association"), ("Dist", "District"), ("Dept", "Department"), ("Serv", "Service"), ("Pub", "Public"), ("Comm", "Commission"), ("Illum", "Illuminating"), ("Mun", "Municipal"), ("Wtr", "Water"), ("Bd", "Board"), ("Sys", "System"), ("Member", "Membership"), ("Rrl", "Rural")):
            t = re.sub(rf"(?<![\w']){re.escape(a)}(?![\w'])\.?", b, t)
        t = re.sub(r"\b((?:[A-Z] ){2,4}[A-Z])\b", lambda m: m.group(1).replace(" ", ""), t)  # E M C is EMC
        return nice(re.sub(r"\s+", " ", t))
    none = [u for u in U.values() if not u["cust"]]
    rows = []
    for i, u in U.items():
        if not u["cust"]: continue
        st = home.get(i) if home.get(i) in STATES and home.get(i) in u["st"] else u["st"].most_common(1)[0][0]
        also = ", ".join(sorted(s for s, v in u["st"].items() if s != st and v))
        rows.append([ename(u["name"]), st, also, u["own"], whole(u["cust"]), whole(u["mwh"]), whole(u["rev"] * 1000), round(100 * u["hr"] * 1000 / (u["hs"] * 1000), 1) if u["hs"] else None, None if not u["met"] else whole(100 * u["ami"] / u["met"]), len(u["cty"]) or None, "; ".join(sorted({c_ for s, c_ in u["cty"] if s == st})), str(i)])
    rows.sort(key=lambda r: (-r[4], r[0]))
    check("eia", rows, lambda r: r[-1])
    big = lambda s: U[served[s].most_common(1)[0][0]] if served.get(s) else None
    CU = sum(r[4] for r in rows)
    pub = lambda rs: sum(1 for r in rs if r[3] in ("Municipal", "Political subdivision", "State", "Federal"))
    states = []
    for s in sorted(FIFTY, key=lambda k: STATES[k]):
        rs = [r for r in rows if r[1] == s]; b = served[s].most_common(1)[0]
        states.append([STATES[s], n0(len(rs)), n0(sum(1 for r in rs if r[3] == "Investor owned")), n0(sum(1 for r in rs if r[3] == "Cooperative")), n0(pub(rs)), n0(whole(sum(served[s].values()))), ename(U[b[0]]["name"])])
    tr = [r for r in rows if r[1] not in FIFTY]; tc = C()
    for s in served:
        if s not in FIFTY: tc.update(served[s])
    states.append(["Territories", n0(len(tr)), n0(sum(1 for r in tr if r[3] == "Investor owned")), n0(sum(1 for r in tr if r[3] == "Cooperative")), n0(pub(tr)), n0(whole(sum(tc.values()))), ename(U[tc.most_common(1)[0][0]]["name"])])
    states.append(["Total", n0(len(rows)), n0(sum(1 for r in rows if r[3] == "Investor owned")), n0(sum(1 for r in rows if r[3] == "Cooperative")), n0(pub(rows)), n0(CU), rows[0][0]])
    ex = []
    for o in OWN:
        m = [r for r in rows if r[3] == o]; ids = [U[int(r[-1])] for r in m]
        price = 100 * sum(u["hr"] for u in ids) / max(1, sum(u["hs"] for u in ids)); mt = sum(u["met"] or 0 for u in ids)
        ex.append([o, n0(len(m)), n0(sum(r[4] for r in m)), share(sum(r[4] for r in m), CU), half(med([r[4] for r in m])), f"{price:.1f} cents", share(sum(u["ami"] or 0 for u in ids), mt)])
    ts = top_states(rows, lambda r: r[1]); oc = C(r[3] for r in rows)
    under = [r for r in rows if r[4] < 5000]; over = [r for r in rows if r[4] >= 1000000]
    facts = dict(total=n0(len(rows)), s=[[a, n0(b)] for a, b in ts], cust=n0(CU), custM=f"{CU / 1e6:.0f} million", own={k: n0(v) for k, v in oc.items()}, muniS=share(oc["Municipal"], len(rows)), iouS=share(sum(r[4] for r in rows if r[3] == "Investor owned"), CU), middle=half(med([r[4] for r in rows])), under=n0(len(under)), underS=share(len(under), len(rows)), underC=share(sum(r[4] for r in under), CU), over=n0(len(over)), overS=share(sum(r[4] for r in over), CU), first=[[r[0], the(r[1]), n0(r[4])] for r in rows[:5]], multi=n0(sum(1 for r in rows if r[2])), zero=n0(len(none)), short=n0(len({r[1] for r in short})), sellers=n0(len({k[1] for k in skipped if k[0] == "Retail Power Marketer" and k[1] != 88888})), ami=share(sum(U[int(r[-1])]["ami"] or 0 for r in rows), sum(U[int(r[-1])]["met"] or 0 for r in rows)), revenue=money(sum(r[6] for r in rows)), price=n0(sum(1 for r in rows if r[7])), noami=n0(sum(1 for r in rows if r[8] == 0)), nometer=n0(sum(1 for r in rows if r[8] is None)), co=n0(sum(1 for r in rows if r[10])))
    put("electric_utilities", "List of electric utilities in the US", ["Utility", "State", "Also serves", "Ownership", "Customers", "Sales in MWh", "Revenue in dollars", "Home price in cents per kWh", "Smart meters in percent", "Counties", "Counties in the home state", "EIA utility number"], rows, [0, 1, 3, 4, 7, 8], states, facts, ex)

# ------------------------------------------------ transit agencies (FTA National Transit Database)
if want("transit_agencies"):
    cols = {c["fieldName"]: c["name"] for c in json.load(open(os.path.join(RAW, "ntd/jm7a-9hsy.json"), encoding="utf-8"))["columns"]}
    src = [{cols.get(k, k): v for k, v in x.items()} for x in rd("ntd/jm7a-9hsy.csv")]
    keep = [x for x in src if x["Reporter Type"] in ("Full Reporter", "Reduced Reporter", "Rural Reporter")]
    TYPE = {"City, County": "City or county", "Independent": "Transit authority", "MPO": "Planning agency", "Other Publicly": "Other public corporation", "Private Provider": "Private company", "Private-For": "Private company", "Private-Non": "Nonprofit", "State Gov": "State agency", "Subsidiary": "Unit of a transit agency", "Tribe": "Tribe", "University": "University", "Area Agency": "Area agency on aging"}
    ty = lambda t: next(v for k, v in TYPE.items() if t.startswith(k))
    by = collections.OrderedDict()
    same = lambda x: (re.sub(r"\b(the|inc|incorporated|llc|co|company|corp|corporation)\b|\W+", "", x["Agency Name"].lower()), x["City"].lower(), x["State"])
    for x in keep: by.setdefault(same(x), []).append(x)
    rows = []
    for m in by.values():
        m.sort(key=lambda y: -(num(y["Total VOMS"]) or 0)); x = m[0]; i = x["NTD ID"]; v = [num(y["Total VOMS"]) for y in m if y["Total VOMS"]]
        own_caps = lambda t: t if re.fullmatch(r"[A-Z]{3,8}", t) else "" if re.search(r"^N/?A$|[A-Z]\d+[A-Z]+\d", t) else nice(t)
        dba = own_caps(x["Doing Business As"]); nm = nice(x["Agency Name"])
        ad = addr(x["Address Line 1"]) or (f"PO Box {x['P.O. Box']}" if x["P.O. Box"] else "")
        rows.append([nm, "" if dba.lower() == nm.lower() else dba, own_caps(x["Division/Department"]) if len({y["Division/Department"] for y in m}) == 1 else "", ad, place(x["City"]), x["State"], zip5(x["Zip Code"]), web(x["URL"]), ty(x["Organization Type"]), "Rural" if x["Reporter Type"].startswith("Rural") else "City, large" if x["Reporter Type"].startswith("Full") else "City, small" if x["Organization Type"] != "Tribe" else "Tribal", sum(v) if v else None, num(x["Service Area Pop"]) or None, num(x["Service Area Sq Miles"]) or None, i.zfill(5)])
    rows.sort(key=lambda r: r[0]); rows.sort(key=lambda r: -(r[10] or 0))
    check("ntd", rows, lambda r: r[-1])
    V = lambda rs: sum(r[10] or 0 for r in rs)
    big = lambda rs: (rs and max(rs, key=lambda r: r[10] or 0)[0]) or "None"
    states = state_rows(rows, lambda r: r[5], lambda rs: [n0(len(rs)), n0(V(rs)), n0(sum(1 for r in rs if r[9] == "Rural")), n0(sum(1 for r in rs if (r[10] or 0) >= 100)), big(rs)])
    band = [("1 to 5 vehicles", 1, 5), ("6 to 10 vehicles", 6, 10), ("11 to 25 vehicles", 11, 25), ("26 to 100 vehicles", 26, 100), ("101 to 500 vehicles", 101, 500), ("More than 500 vehicles", 501, 10 ** 6)]
    cnt = [r for r in rows if r[10]]
    ex = []
    for l, lo, hi in band:
        m = [r for r in cnt if lo <= r[10] <= hi]; k = C(r[8] for r in m).most_common(1)[0]
        ex.append([l, n0(len(m)), share(len(m), len(cnt)), n0(V(m)), share(V(m), V(cnt)), f"{k[0]} ({share(k[1], len(m))})"])
    ts = top_states(rows, lambda r: r[5]); tc = C(r[8] for r in rows); sm = [r for r in cnt if r[10] <= 10]; bg = [r for r in cnt if r[10] > 500]
    rt = C(x["Reporter Type"] for x in src)
    facts = dict(total=n0(len(rows)), s=[[a, n0(b)] for a, b in ts], raw=n0(len(src)), veh=n0(V(rows)), rural=n0(sum(1 for r in rows if r[9] == "Rural")), ruralS=share(sum(1 for r in rows if r[9] == "Rural"), len(rows)), city=n0(tc["City or county"]), cityS=share(tc["City or county"], len(rows)), auth=n0(tc["Transit authority"]), non=n0(tc["Nonprofit"]), tribe=n0(tc["Tribe"]), priv=n0(tc["Private company"]), uni=n0(tc["University"]), small=n0(len(sm)), smallS=share(len(sm), len(cnt)), smallV=share(V(sm), V(cnt)), big=n0(len(bg)), bigV=share(V(bg), V(cnt)), middle=half(med([r[10] for r in cnt])), first=[[r[0], n0(r[10])] for r in rows[:5]], blank=n0(len(rows) - len(cnt)), web=n0(sum(1 for r in rows if r[7])), dup=n0(len(keep) - len(rows)), asset=n0(rt["Reduced Asset Reporter"]), stater=n0(rt["State Reporter"]), otherr=n0(len(src) - len(keep) - rt["Reduced Asset Reporter"] - rt["State Reporter"]), dba=n0(sum(1 for r in rows if r[1])))
    put("transit_agencies", "List of public transit agencies in the US", ["Agency", "Name on the bus", "Department", "Address", "City", "State", "ZIP", "Website", "Type", "Service", "Vehicles at peak", "People in the service area", "Square miles", "NTD ID"], rows, [0, 4, 5, 8, 10, 7], states, facts, ex)

# ------------------------------------------------ public housing authorities (HUD)
if want("housing_authorities"):
    src = rd("hud/h.csv")
    TERR = {"RQ": "PR", "GQ": "GU", "VQ": "VI", "TQ": "MP"}
    PROG = {"Low-Rent": "Public housing", "Section 8": "Vouchers", "Combined": "Both"}
    FY = {"3/31": "31 March", "6/30": "30 June", "9/30": "30 September", "12/31": "31 December"}
    def hname(t):
        t = nice(t)
        t = re.sub(r"\b[A-Z]{4,}\b", lambda m: m.group(0) if m.group(0).lower() in FORCE else m.group(0).capitalize(), t)
        t = re.sub(r"\b(OF|THE|AND)\b", lambda m: m.group(0).lower(), t)
        for a, b in ((r"Hsg", "Housing"), (r"Auth", "Authority"), (r"Dept", "Department"), (r"Redev", "Redevelopment"), (r"Dev", "Development"), (r"Metropolitian", "Metropolitan"), (r"Exec", "Executive"), (r"Hra", "HRA"), (r"Pha", "PHA"), (r"Cda", "CDA")):
            t = re.sub(rf"\b{a}\b\.?", b, t, flags=re.I)
        t = re.sub(r"(?<=HRA of )([A-Z. ]+)(?=,|$)", lambda m: place(m.group(1)).replace("ST.", "St."), t)
        return re.sub(r"\bof the of\b", "of the", re.sub(r", Texa$", "", t))
    rows = []
    gone = [x for x in src if x["FORMAL_PARTICIPANT_NAME"].strip().upper() in PRIV["housing_names"]]  # reads like the name of a person
    for x in src:
        if x in gone: continue
        c2 = x["PARTICIPANT_CODE"][:2]; st = TERR.get(c2, c2)
        ph, vo = num(x["ACC_UNITS"]) or 0, num(x["SECTION8_UNITS_CNT"]) or 0
        po = num(x["PH_OCCUPIED"]) or 0
        rows.append([hname(x["FORMAL_PARTICIPANT_NAME"]), addr(x["STD_ADDR"]), place(x["STD_CITY"]), st, zip5(x["STD_ZIP5"]), phone(x["HA_PHN_NUM"]), PROG[x["HA_PROGRAM_TYPE"]], ph, vo, ph + vo, whole(100 * po / ph) if ph and po <= ph else None, x["PHAS_DESIGNATION"].replace("Performer", "performer").replace("Physical", "physical").replace("Financial", "financial"), FY[x["HA_FYE"]], num(x["CAPFUND_AMNT"]) or None, x["PARTICIPANT_CODE"]])
    rows.sort(key=lambda r: r[0]); rows.sort(key=lambda r: -r[9])
    check("hud", rows, lambda r: r[-1])
    P = lambda rs: sum(r[7] for r in rs); W = lambda rs: sum(r[8] for r in rs)
    big = lambda rs: (rs and max(rs, key=lambda r: r[9])[0]) or "None"
    states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), n0(sum(1 for r in rs if r[7])), n0(P(rs)), n0(W(rs)), big(rs)])
    band = [("Fewer than 50 homes", 0, 49), ("50 to 99 homes", 50, 99), ("100 to 299 homes", 100, 299), ("300 to 999 homes", 300, 999), ("1,000 to 4,999 homes", 1000, 4999), ("5,000 homes or more", 5000, 10 ** 7)]
    ex = []
    for l, lo, hi in band:
        m = [r for r in rows if lo <= r[9] <= hi]; g = [r[13] for r in m if r[13]]
        ex.append([l, n0(len(m)), share(len(m), len(rows)), n0(P(m)), n0(W(m)), "$" + n0(int(round(med(g), -3)))])
    ts = top_states(rows, lambda r: r[3]); pc = C(r[6] for r in rows); T = P(rows) + W(rows); sm = [r for r in rows if r[9] < 100]; bg = [r for r in rows if r[9] >= 5000]
    rate = C(r[11] for r in rows)
    facts = dict(total=n0(len(rows)), raw=n0(len(src)), gone=n0(len(gone)), s=[[a, n0(b)] for a, b in ts], ph=n0(P(rows)), vo=n0(W(rows)), phM=f"{P(rows) / 1e3:.0f},000", voM=f"{W(rows) / 1e6:.1f} million", only=n0(pc["Public housing"]), vonly=n0(pc["Vouchers"]), both=n0(pc["Both"]), hasph=n0(sum(1 for r in rows if r[7])), small=n0(len(sm)), smallS=share(len(sm), len(rows)), smallH=share(sum(r[9] for r in sm), T), big=n0(len(bg)), bigH=share(sum(r[9] for r in bg), T), middle=half(med([r[9] for r in rows])), first=[[r[0], the(r[3]), n0(r[7]), n0(r[8])] for r in rows[:4]], high=n0(rate["High performer"]), troubled=n0(rate["Troubled performer"]), sub=n0(rate["Substandard financial"] + rate["Substandard physical"]), norate=n0(rate[""]), addr=n0(sum(1 for r in rows if r[1])), phone=n0(sum(1 for r in rows if r[5])), fy=[[a, n0(b)] for a, b in C(r[12] for r in rows).most_common()], cap=money(sum(r[13] or 0 for r in rows)), capn=n0(sum(1 for r in rows if r[13])), capmid="$" + n0(int(round(med([r[13] for r in rows if r[13]]), -3))), empty=n0(sum(1 for r in rows if not r[9])))
    put("housing_authorities", "List of public housing authorities in the US", ["Housing authority", "Address", "City", "State", "ZIP", "Phone", "Programs", "Public housing homes", "Vouchers", "Homes and vouchers", "Public housing occupied in percent", "HUD rating", "Fiscal year ends", "Yearly Capital Fund grant in dollars", "HUD agency code"], rows, [0, 2, 3, 7, 8, 5], states, facts, ex)

# ------------------------------------------------ airports (FAA NASR)
if want("airports"):
    base = rd("faa/APT_BASE.csv", "latin1")
    own = {x["SITE_NO"]: x for x in rd("faa/APT_CON.csv", "latin1") if x["TITLE"] == "OWNER"}
    rw = collections.defaultdict(list)
    for x in rd("faa/APT_RWY.csv", "latin1"):
        if num(x["RWY_LEN"]): rw[x["SITE_NO"]].append((num(x["RWY_LEN"]), x["SURFACE_TYPE_CODE"], x["RWY_ID"]))
    usa = [x for x in base if x["COUNTRY_CODE"] == "US" and x["STATE_CODE"] in STATES and x["ARPT_STATUS"] == "O"]
    pub = [x for x in usa if x["FACILITY_USE_CODE"] == "PU"]
    at = lambda x: x["COUNTY_ASSOC_STATE"] if x["COUNTY_ASSOC_STATE"] in STATES else x["STATE_CODE"]  # the state where it stands, not the state of the city it serves
    KIND_ = {"A": "Airport", "B": "Balloonport", "C": "Seaplane base", "G": "Gliderport", "H": "Heliport", "U": "Ultralight field"}
    OW = {"PU": "Public", "PR": "Private", "MA": "Air Force", "MN": "Navy", "MR": "Army", "CG": "Coast Guard"}
    AV = FORM.rsplit(")", 1)[0] + r"|AIRPORT|AIRPARK|AIRFIELD|AVIATION|AVN|FLYING|FLYERS|AERO|ARPT|ASSN|ASSOC|CLUB|HOSPITAL|FARMS?|RANCH|RESORT|ESTATES|HOA|SKYDIVE|SOARING|HARBOR|MARINA|LODGE|CHAMBER|AUTHORITY|DEVELOPMENT|PROPERTIES|INVESTMENTS?|SERVICES?|MANAGEMENT|AVIATORS?|AIRWAYS|SKYPARK|GLIDER|TOWNSHIP|VILLAGE|BOARD|FUND|SCHOOL|PARK|CAMP|BIRTHPLACE|AIR|OWNERS|MINES?|LAND|DEPT|DEPARTMENT|SUPPLY|SEAFOODS|CONSERVANCY|TECHNOLOGY|MINISTRIES|CENTER|RSRT|HELIPORT|CONSERVANCE|POA)\b|LLC$|\bINC$"
    org = lambda t: bool(re.search(AV, plain(t))) and not re.search(r"\b(TRUST|ESTATE OF|FAMILY)\b", plain(t)) and t.strip() not in PRIV["airport_owners"]
    FIX = [("MUNI", "Municipal"), ("MUN", "Municipal"), ("RGNL", "Regional"), ("REGL", "Regional"), ("INTL", "International"), ("FLD", "Field"), ("MEML", "Memorial"), ("MEM", "Memorial"), ("ARPT", "Airport"), ("ARPTS", "Airports"), ("AUTH", "Authority"), ("AUTHY", "Authority"), ("DEPT", "Department"), ("DIV", "Division"), ("TWP", "Township"), ("CNTY", "County"), ("COMM", "Commission"), ("DIST", "District"), ("EXEC", "Executive"), ("GOVT", "Government"), ("GOV", "Government"), ("AVN", "Aviation"), ("ASSN", "Association"), ("CORP", "Corp"), ("NATL", "National"), ("DEV", "Development"), ("SVC", "Service"), ("TRANSP", "Transportation"), ("TRANS", "Transportation"), ("AERO", "Aero"), ("SPB", "Seaplane Base"), ("USFS", "US Forest Service"), ("TWPS", "Townships"), ("HGTS", "Heights"), ("CMSN", "Commission"), ("ACMSN", "Airport Commission"), ("STAE", "State"), ("AM SAMOA", "American Samoa"), ("U S", "US")]
    FORCE.update({"us": "US", "usaf": "USAF", "faa": "FAA", "dot": "DOT", "dot&pf": "DOT&PF", "pf": "PF", "nj": "NJ", "spb": "SPB", "ada": "Ada", "noaa": "NOAA", "nps": "NPS", "blm": "BLM", "hoa": "HOA", "eaa": "EAA", "mcas": "MCAS", "boac": "BOAC", "poa": "POA", "jaars": "JAARS", "usda": "USDA", "usace": "USACE", "wsdot": "WSDOT", "tdot": "TDOT", "cnmi": "CNMI", "vtmraa": "VTMRAA", "mncppc": "MNCPPC", "ccraa": "CCRAA", "maa": "MAA", "nez": "Nez", "ofu": "Ofu"})
    def aname(t, public):
        t = re.sub(r"\s+", " ", t.replace("_", " ")).strip()
        if public: t = re.sub(r"\bCO\b\.?", "COUNTY", t)
        for a, b in FIX: t = re.sub(rf"\b{a}\b\.?", b.upper(), t)
        return re.sub(r"\bCOUNTY\b", "County", nice(t))
    out_, rows, hid = [], [], 0
    for x in pub:
        o = own.get(x["SITE_NO"], {}); nm = o.get("NAME", "").strip(); priv = x["OWNERSHIP_TYPE_CODE"] == "PR"
        if priv and not org(nm): out_.append((x["ARPT_NAME"], nm)); continue
        if re.sub(r"\s+", " ", nm) in PRIV["airport_public_owners"] or any(t in nm for t in PRIV["airport_public_parts"]): nm = ""; o = {}; hid += 1  # a person in the owner field of a public airport: owner and phone stay blank
        r_ = [y for y in rw.get(x["SITE_NO"], []) if x["SITE_TYPE_CODE"] != "A" or y[1] != "WATER" and not y[2].startswith("H")]  # an airport can also have a water lane or a helipad
        L = max(r_) if r_ else None
        fu = x["FUEL_TYPES"].split(","); jet = any(re.match(r"^(A|J|B)", f) for f in fu); gas = any(re.match(r"^(100|80|MOGAS|G100|UL|R)", f) for f in fu)
        rows.append([aname(x["ARPT_NAME"], True), x["ARPT_ID"], KIND_[x["SITE_TYPE_CODE"]], place(x["CITY"]), at(x), place(x["COUNTY_NAME"]), aname(nm, not priv), OW[x["OWNERSHIP_TYPE_CODE"]], "" if priv else phone(o.get("PHONE_NO")), L[0] if L else None, len(r_) or None, "Jet fuel and gasoline" if jet and gas else "Jet fuel" if jet else "Gasoline" if gas else "None listed", "Yes" if x["TWR_TYPE_CODE"].startswith("ATCT") else "No", {"S": "Scheduled service", "U": "Other service"}.get(x["FAR_139_CARRIER_SER_CODE"], "None"), num(x["ACREAGE"]) or None, x["SITE_NO"].rstrip(".") + x["SITE_TYPE_CODE"]])
    rows.sort(key=lambda r: r[0]); rows.sort(key=lambda r: (r[2] != "Airport", -(r[9] or 0)))  # water lanes and helipads after the airports
    check("faa", rows, lambda r: r[-1])
    tow = lambda rs: sum(1 for r in rs if r[12] == "Yes"); air = lambda rs: sum(1 for r in rs if r[13] == "Scheduled service"); jt = lambda rs: sum(1 for r in rs if r[11].startswith("Jet"))
    pubo = lambda rs: sum(1 for r in rs if r[7] == "Public")
    LONG = lambda rs: (lambda r: f"{r[0]} ({n0(r[9])} feet)" if r[9] else "None")(max(rs, key=lambda r: (r[2] == "Airport", r[9] or 0))) if rs else "None"
    states = state_rows(rows, lambda r: r[4], lambda rs: [n0(len(rs)), n0(pubo(rs)), n0(jt(rs)), n0(tow(rs)), n0(air(rs)), LONG(rs)])
    band = [("Under 2,000 feet", 1, 1999), ("2,000 to 2,999 feet", 2000, 2999), ("3,000 to 3,999 feet", 3000, 3999), ("4,000 to 4,999 feet", 4000, 4999), ("5,000 to 6,999 feet", 5000, 6999), ("7,000 to 9,999 feet", 7000, 9999), ("10,000 feet or more", 10000, 99999)]
    ap = [r for r in rows if r[2] == "Airport" and r[9]]
    ex = []
    for l, lo, hi in band:
        m = [r for r in ap if lo <= r[9] <= hi]
        ex.append([l, n0(len(m)), share(len(m), len(ap)), share(jt(m), len(m)), n0(tow(m)), n0(air(m))])
    ts = top_states(rows, lambda r: r[4]); kc = C(r[2] for r in rows); oc = C(r[7] for r in rows)
    facts = dict(total=n0(len(rows)), s=[[a, n0(b)] for a, b in ts], all=n0(len(usa)), pub=n0(len(pub)), privuse=n0(len(usa) - len(pub)), out=n0(len(out_)), hid=n0(hid), moved=n0(sum(1 for x in pub if at(x) != x["STATE_CODE"])), airports=n0(kc["Airport"]), sea=n0(kc["Seaplane base"]), heli=n0(kc["Heliport"]), otherk=n0(len(rows) - kc["Airport"] - kc["Seaplane base"] - kc["Heliport"]), publ=n0(oc["Public"]), publS=share(oc["Public"], len(rows)), priv=n0(oc["Private"]), mil=n0(len(rows) - oc["Public"] - oc["Private"]), tower=n0(tow(rows)), towerS=share(tow(rows), len(rows)), sched=n0(air(rows)), schedS=share(air(rows), len(rows)), cert=n0(sum(1 for r in rows if r[13] != "None")), jet=n0(jt(rows)), jetS=share(jt(rows), len(rows)), five=n0(sum(1 for r in ap if r[9] >= 5000)), fiveS=share(sum(1 for r in ap if r[9] >= 5000), len(ap)), ap=n0(len(ap)), middle=half(med([r[9] for r in ap])), first=[[r[0], the(r[4]), n0(r[9])] for r in rows[:3]], phone=n0(sum(1 for r in rows if r[8])))
    if "-v" in sys.argv: print(sorted(out_)); print(sorted({r[6] for r in rows if r[7] == "Private"}))
    put("airports", "List of airports in the US", ["Airport", "FAA code", "Kind", "City", "State", "County", "Owner", "Owner type", "Phone of the owner", "Longest runway in feet", "Runways", "Fuel", "Control tower", "Airline certificate", "Acres", "FAA site number"], rows, [0, 1, 3, 4, 9, 8], states, facts, ex)

# ------------------------------------------------ landfills (EPA LMOP)
if want("landfills"):
    h, *body = xl("lmop/l.xlsx", 1)
    src = [dict(zip(h, r)) for r in body if r[1]]
    HUMAN = set(PRIV["landfill_owners"])
    BIG = [(r"^(WM|Waste Management)\b", "WM"), (r"^Republic Services", "Republic Services"), (r"^GFL\b", "GFL Environmental"), (r"^Waste Connections", "Waste Connections"), (r"^Rumpke", "Rumpke"), (r"^Casella", "Casella Waste Systems")]
    def lname(t):
        t = nice(str(t or ""))
        t = re.sub(r"\bSLF\b", "Sanitary Landfill", t); t = re.sub(r"\bLF\b", "Landfill", t)
        return re.sub(r"\bRDF\b", "Recycling and Disposal Facility", t)
    olabel = lambda t: re.sub(r", [A-Z]{2}(?=;|$)", "", lname(t))
    rows, gone = [], []
    for x in src:
        o, p_ = str(x["Landfill Owner Organization(s)"]), str(x["Landfill Operator Organization"])
        if o in HUMAN or p_ in HUMAN and not o: gone.append((x["Landfill Name"], o, p_)); continue
        if p_ in HUMAN: p_ = ""
        yr = lambda v: str(v) if v else ""
        rows.append([lname(x["Landfill Name"]), nice(str(x["Physical Address"])), place(str(x["City"])), x["State"], place(str(x["County"])), zip5(str(x["Zip Code"])), x["Current Landfill Status"], olabel(PRIV["landfill_owner_fix"].get(str(x["Landfill ID"]), o)), {"Public/Private": "Public and private"}.get(x["Ownership Type"], x["Ownership Type"]), olabel(p_), yr(x["Year Landfill Opened"]), yr(x["Landfill Closure Year"]), whole(val(x["Waste in Place (tons)"])), whole(val(x["Annual Waste Acceptance Rate (tons per year)"])), yr(x["Annual Waste Acceptance Year"]), x["LFG Collection System In Place?"], str(x["Landfill ID"])])
    rows.sort(key=lambda r: r[0]); rows.sort(key=lambda r: ({"Open": 0, "Closed": 1}.get(r[6], 2), -(r[12] or 0)))
    check("lmop", rows, lambda r: r[-1])
    op = [r for r in rows if r[6] == "Open"]; W = lambda rs: sum(r[12] or 0 for r in rs); gasn = lambda rs: sum(1 for r in rs if r[15] == "Yes")
    ton = lambda v: f"{v / 1e9:.1f} billion" if v >= 1e9 else f"{v / 1e6:.0f} million" if v >= 1e6 else n0(v)
    def bigl(rs):
        m = [r for r in rs if r[6] == "Open" and r[12]]
        return max(m, key=lambda r: r[12])[0] if m else "None"
    states = state_rows(rows, lambda r: r[3], lambda rs: [n0(len(rs)), n0(sum(1 for r in rs if r[6] == "Open")), n0(sum(1 for r in rs if r[6] == "Closed")), n0(gasn(rs)), ton(W(rs)), bigl(rs)])
    def group(o):
        for a, b in BIG:
            if re.search(a, o): return b
        return o
    go = collections.defaultdict(list)
    for r in rows: go["Cities, counties and other public owners" if r[8] == "Public" else group(r[7]) if r[8] == "Private" and r[7] else ""].append(r)
    ex = []
    names = ["Cities, counties and other public owners"] + [k for k, m in sorted(go.items(), key=lambda t: -len(t[1])) if k and not k.startswith("Cities")][:6]
    rest = [r for k, m in go.items() if k not in names for r in m]
    for k, m in [(k, go[k]) for k in names] + [("All other owners and unknown", rest)]:
        o_ = [r for r in m if r[6] == "Open"]
        ex.append([k, n0(len(m)), n0(len(o_)), share(len(o_), len(op)), ton(W(o_)), share(W(o_), W(op)), share(gasn(o_), len(o_))])
    ts = top_states(rows, lambda r: r[3]); so = top_states(op, lambda r: r[3]); oc = C(r[8] for r in rows); ooc = C(r[8] for r in op)
    top2 = [r for k in ("WM", "Republic Services") for r in go[k] if r[6] == "Open"]
    soon = [r for r in op if r[11] and 2024 <= int(r[11]) <= 2035]
    facts = dict(total=n0(len(rows)), s=[[a, n0(b)] for a, b in ts], so=[[a, n0(b)] for a, b in so], raw=n0(len(src)), gone=n0(len(gone)), open=n0(len(op)), closed=n0(sum(1 for r in rows if r[6] == "Closed")), unknown=n0(sum(1 for r in rows if r[6] == "Unknown")), pub=n0(oc["Public"]), pubO=n0(ooc["Public"]), pubOS=share(ooc["Public"], len(op)), priv=n0(oc["Private"]), privO=n0(ooc["Private"]), privW=share(W([r for r in op if r[8] == "Private"]), W(op)), wm=n0(len(go["WM"])), wmO=n0(sum(1 for r in go["WM"] if r[6] == "Open")), rep=n0(len(go["Republic Services"])), repO=n0(sum(1 for r in go["Republic Services"] if r[6] == "Open")), twoS=share(len(top2), len(op)), twoW=share(W(top2), W(op)), waste=ton(W(rows)), wasteO=ton(W(op)), gasO=n0(gasn(op)), gasOS=share(gasn(op), len(op)), nogas=n0(sum(1 for r in op if r[15] == "No")), gasX=n0(sum(1 for r in op if r[15] not in ("Yes", "No"))), top=[[r[0], the(r[3]), ton(r[12]), r[6]] for r in sorted((r for r in rows if r[12]), key=lambda r: -r[12])[:3]], first=[[r[0], the(r[3]), ton(r[12])] for r in rows[:3]], soon=n0(len(soon)), soonS=share(len(soon), len(op)), yearO=n0(sum(1 for r in op if r[11])), addr=n0(sum(1 for r in rows if r[1])))
    if "-v" in sys.argv: print(gone); print([r[0] for r in rows if not re.search(r"landfill|facility|disposal|county|city|balefill|recycl|waste|environmental|site|sanita|inc|llc|refuse|town|base|center|authority|fill|dump|road|municipal|park|regional|valley|creek|hill|street|avenue|area", r[0], re.I)])
    put("landfills", "List of landfills in the US", ["Landfill", "Address", "City", "State", "County", "ZIP", "Status", "Owner", "Owner type", "Operator", "Year opened", "Year closed or planned to close", "Tons in place", "Tons a year", "Year of the yearly tons", "Gas collection", "EPA landfill number"], rows, [0, 2, 3, 6, 7, 12], states, facts, ex)
