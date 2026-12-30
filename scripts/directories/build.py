"""Builds the free company directories from official files.

usage: python3 scripts/directories/build.py <folder with the raw files>

Writes public/directories/files/*.csv and *.xlsx plus src/data/directories/*.json.
The raw files are not in the repo. SOURCES.md in this folder says where each one comes from.
Only organization level fields are kept. Names of people in the source files are never read.
"""
import csv, json, re, sys, os, collections, datetime
import xlsxwriter
from wordfreq import zipf_frequency

csv.field_size_limit(10 ** 8)
RAW = sys.argv[1]
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
FILES = os.path.join(ROOT, "public/directories/files")
DATA = os.path.join(ROOT, "src/data/directories")
os.makedirs(FILES, exist_ok=True)
os.makedirs(DATA, exist_ok=True)
C = collections.Counter

STATES = dict(x.split("=") for x in """AL=Alabama|AK=Alaska|AZ=Arizona|AR=Arkansas|CA=California|CO=Colorado|CT=Connecticut|DE=Delaware|DC=District of Columbia|FL=Florida|GA=Georgia|HI=Hawaii|ID=Idaho|IL=Illinois|IN=Indiana|IA=Iowa|KS=Kansas|KY=Kentucky|LA=Louisiana|ME=Maine|MD=Maryland|MA=Massachusetts|MI=Michigan|MN=Minnesota|MS=Mississippi|MO=Missouri|MT=Montana|NE=Nebraska|NV=Nevada|NH=New Hampshire|NJ=New Jersey|NM=New Mexico|NY=New York|NC=North Carolina|ND=North Dakota|OH=Ohio|OK=Oklahoma|OR=Oregon|PA=Pennsylvania|RI=Rhode Island|SC=South Carolina|SD=South Dakota|TN=Tennessee|TX=Texas|UT=Utah|VT=Vermont|VA=Virginia|WA=Washington|WV=West Virginia|WI=Wisconsin|WY=Wyoming|PR=Puerto Rico|GU=Guam|VI=US Virgin Islands|AS=American Samoa|MP=Northern Mariana Islands|FM=Micronesia|MH=Marshall Islands|PW=Palau""".split("|"))
FIFTY = [k for k in list(STATES)[:51]]


def rd(name, enc="utf-8-sig"):
    with open(os.path.join(RAW, name), encoding=enc, errors="replace", newline="") as f:
        return [{(k or "").strip(): (v or "").strip() if isinstance(v, str) else "" for k, v in r.items()} for r in csv.DictReader(f)]


# ---------------------------------------------------------------- names
# Several agencies print names in capitals. Words are changed to normal case. A short
# word stays in capitals when the mixed case files show it that way or when it is no known word.
SMALL = {"of", "and", "the", "for", "at", "in", "on", "by", "to", "de", "del", "la", "las", "los", "an", "with", "or", "from"}
FORCE = {k.lower(): k for k in """LLC LLP LP PLLC PC PA USA US UCLA UCSF UCSD UCI UPMC HCA MIT IBM NYU VA VAMC FCU CU SNF LTC LTACH LTAC SCF NF DME ASC ENT GI MD DO OB GYN YMCA YWCA NW NE SW SE II III IV VI VII VIII IX XI XII DBA DVA FMC BMA RAI TRC DCI DSI USRC UMC UAB UNC USC UT UTMB LSU OSU OHSU MUSC UF UW UVA VCU SUNY CUNY SSM CHI CHRISTUS AHMC AHN BJC JFK JPS LDS IHS HSHS OSF WVU WVUH UH UHS UPHS PIH PAM KPC LVHN MVP ADK AMG AMC ACV ATI AZ CA TX FL GA NY NJ NM NC SC ND SD RI MO MN KS KY TN WV WI WY MT ID AK CT DC NH VT NV PR HQ PCA PSA CHC FQHC HMO PACE AFB NAS AFSCME AFL CIO UAW IBEW NASA CIA FBI SRP TVA GE GM GTE BP UPS USPS TWA NBC ABC CBS PBS PSE PSEG FAA TAPCO ORNL APG TBA SCE SDG DHS HHS GHS CVS RN PT HH HHA HHC HC AAA ABA BCM CCS CMC DHR EMC GBMC HMH IU IUPUI MMC MGH NCH NMC OU PMC RMC SJ SMC TMC UTMC WK YRMC PACS NHC VNA BHC CAH AIDS HIV LGBT JWCH USF ESL ARH PRN VNS FKC ARA RCG PD TCU LTCU SNU DP EMS STL OKC KC DFW CDC""".split()}
FORCE.update({"mckinney": "McKinney", "mcallen": "McAllen", "mcdonough": "McDonough", "mckeesport": "McKeesport", "mcminnville": "McMinnville", "davita": "DaVita", "mclaren": "McLaren", "mcleod": "McLeod", "desoto": "DeSoto", "dekalb": "DeKalb", "dupage": "DuPage", "macneal": "MacNeal", "mcalester": "McAlester", "mchenry": "McHenry", "mclean": "McLean", "mccomb": "McComb", "mccook": "McCook", "mcgehee": "McGehee", "mcpherson": "McPherson", "mckenzie": "McKenzie", "mcdowell": "McDowell", "mcalpin": "McAlpin", "mcgregor": "McGregor", "mckee": "McKee", "mcarthur": "McArthur", "mcfarland": "McFarland", "mcdonald": "McDonald", "laporte": "LaPorte", "lagrange": "LaGrange", "lafollette": "LaFollette", "providencecare": "ProvidenceCare", "medstar": "MedStar", "adventhealth": "AdventHealth", "healthpartners": "HealthPartners", "unitypoint": "UnityPoint", "promedica": "ProMedica", "ohiohealth": "OhioHealth", "wellspan": "WellSpan", "wellstar": "WellStar", "baycare": "BayCare", "multicare": "MultiCare", "peacehealth": "PeaceHealth", "surgcenter": "SurgCenter", "manorcare": "ManorCare", "bayada": "BAYADA", "centerwell": "CenterWell", "accentcare": "AccentCare", "enhabit": "Enhabit", "lhc": "LHC", "vitas": "VITAS", "inc": "Inc", "inc.": "Inc.", "co": "Co", "co.": "Co.", "ltd": "Ltd", "dr": "Dr", "dr.": "Dr.", "st": "St", "st.": "St.", "mt": "Mt", "mt.": "Mt.", "ft": "Ft", "ft.": "Ft.", "rd": "Rd", "ave": "Ave", "blvd": "Blvd", "hwy": "Hwy", "ste": "Ste", "pkwy": "Pkwy", "ln": "Ln", "pl": "Pl", "cir": "Cir", "sq": "Sq", "trl": "Trl", "tpke": "Tpke", "bldg": "Bldg", "flr": "Flr", "rm": "Rm", "jr": "Jr", "jr.": "Jr.", "sr": "Sr", "ctr": "Ctr", "ctr.": "Ctr.", "hosp": "Hosp", "med": "Med", "mem": "Mem", "reg": "Reg", "svcs": "Svcs", "svc": "Svc", "mgmt": "Mgmt", "hlth": "Hlth", "rehab": "Rehab", "assn": "Assn", "dept": "Dept", "schoolsfirst": "SchoolsFirst", "altaone": "AltaOne", "vystar": "VyStar", "becu": "BECU", "surgicare": "Surgicare"})
seen = {}  # lower case word -> Counter of spellings in files that use mixed case


def learn(texts):
    """Counts spellings in names that already use normal case."""
    for t in texts:
        words = re.findall(r"[A-Za-z][A-Za-z']*", t or "")
        if sum(1 for w in words if w != w.upper()) < 2:
            continue
        for w in words:
            seen.setdefault(w.lower(), C())[w] += 1


def word(w, first, last=False):
    low = w.lower()
    if low == "la":
        return "La" if first else ("LA" if last else "la")
    if low in SMALL and not first:
        return low
    if low in FORCE:
        return FORCE[low]
    if "'" in w:
        a, b = w.split("'", 1)
        if len(b) <= 1 or b.lower() in ("s", "t", "re", "ll"):
            return word(a, first) + "'" + b.lower()
        return a.capitalize() + "'" + b.capitalize()
    if len(low) == 1:
        return w.upper()
    known = seen.get(low, C())
    mixed = [(k, v) for k, v in known.items() if k != k.upper() and k != low]
    upper = known.get(low.upper(), 0)
    z = zipf_frequency(low, "en")
    if mixed:
        best, n = max(mixed, key=lambda x: x[1])
        if n >= upper or z >= 3.5:
            return best
    if z >= 3.5 and len(low) > 2 or z >= 2.4 and len(low) > 3:
        return low.capitalize()
    if upper and len(low) <= 5 or not re.search(r"[aeiouy]", low) and len(low) <= 5 or len(low) <= 3:
        return w.upper()
    if low.startswith("mc") and len(low) > 4:
        return "Mc" + low[2:].capitalize()
    return low.capitalize()


def place(t):
    """City and county names: title case, never read as initials."""
    t = re.sub(r"\s+", " ", t or "").strip(" ,-")
    if t.upper() == t:
        t = re.sub(r"[A-Za-z]+(?:'[A-Za-z]+)?", lambda m: m.group(0).capitalize(), t)
        t = re.sub(r"(?<=[a-z] )(Of|And|The|De|Del|La|Las|Los|Du|On|In)\b", lambda m: m.group(1).lower(), t)
        t = re.sub(r"\b([DO])'([a-z])", lambda m: m.group(1) + "'" + m.group(2).upper(), t)
        t = re.sub(r"^(\w+)'S\b", r"\1's", t)
    t = re.sub(r"\bMc([a-z])", lambda m: "Mc" + m.group(1).upper(), t)
    return {"Laporte": "LaPorte", "Lagrange": "LaGrange", "Dekalb": "DeKalb", "Desoto": "DeSoto", "Dupage": "DuPage"}.get(t, t)


def nice(t):
    t = re.sub(r"(?<=\w\w)&(?=\w\w)", " & ", t or "")
    t = re.sub(r"\s+", " ", t.replace("\u00a0", " ").replace("’", "'").replace("`", "'")).strip(" ,;")
    if t == "-":
        return ""
    if re.fullmatch(r"[A-Z]{2,5}F?CU", t):
        return t
    if t.upper() != t or not re.search(r"[A-Z]", t):
        t = re.sub(r"\bINC\b", "Inc", t)
        t = re.sub(r"(?<=[a-z,] )(And|Of|For|At)(?= [A-Z])", lambda m: m.group(1).lower(), t)
        return re.sub(r"\bMc([a-z])(?=[a-z]{2})", lambda m: "Mc" + m.group(1).upper(), t)
    out, first = [], True
    parts = re.split(r"([^A-Za-z']+)", t)
    for i, part in enumerate(parts):
        if re.match(r"[A-Za-z']", part or ""):
            out.append(word(part, first, not any(re.search("[A-Za-z]", p) for p in parts[i + 1:])))
            first = False
        else:
            out.append(part)
            if part and re.search(r"[/(\-:.]", part) and not part.strip() == "":
                first = True
    s = "".join(out)
    s = re.sub(r"\b(\d+)(St|Nd|Rd|Th|ST|ND|RD|TH)\b", lambda m: m.group(1) + m.group(2).lower(), s)
    return s


def addr(t):
    s = nice(t)
    s = re.sub(r"\b(N|S|E|W|Ne|Nw|Se|Sw|Us|Po|P O)\b(?!\.)", lambda m: m.group(1).upper(), s)
    s = re.sub(r"\bP\.? ?O\.? Box\b", "PO Box", s, flags=re.I)
    # In an address these are street words, not states or titles.
    return re.sub(r"\b(CT|LA|AVE|CIR|FL|PL|PT|MT)\b(?=[ ,.]|$)", lambda m: m.group(1).capitalize(), s)


def phone(p):
    d = re.sub(r"\D", "", p or "")
    if len(d) == 11 and d[0] == "1":
        d = d[1:]
    return f"({d[:3]}) {d[3:6]} {d[6:]}" if len(d) == 10 and d[0] not in "01" else ""


def zip5(z):
    d = re.sub(r"\D", "", z or "")
    if not d:
        return ""
    return (d.zfill(5) if len(d) <= 5 else d.zfill(9))[:5]


WEBSITES = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "websites.json"), encoding="utf-8")) if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), "websites.json")) else {}


def web(u):
    u = (u or "").strip().lower()
    u = re.sub(r"^https?:/*", "", u)
    u = u.split("?")[0].split("#")[0].rstrip("/. ")
    host = u.split("/")[0]
    if re.search(r"/(index|default|home)?[^/]*\.(aspx?|html?|php|cfm|jsp)$", u):
        u = host
    u = WEBSITES.get(u, u)  # moved, expired or taken over by somebody else
    host = u.split("/")[0]
    return u if re.fullmatch(r"[a-z0-9][a-z0-9.\-]*\.[a-z]{2,}(:\d+)?", host) and "@" not in u else ""


def num(v):
    try:
        return int(round(float(str(v).replace(",", ""))))
    except ValueError:
        return None


def iso(d):
    m = re.match(r"(\d{1,2})/(\d{1,2})/(\d{4})", d or "")
    if m:
        return f"{m.group(3)}-{int(m.group(1)):02d}-{int(m.group(2)):02d}"
    m = re.match(r"(\d{4})-(\d\d)-(\d\d)", d or "")
    return m.group(0) if m else ""


n0 = lambda v: f"{v:,}"
pct = lambda a, b: f"{100 * a / b:.0f} percent"
pct1 = lambda a, b: f"{100 * a / b:.1f} percent"


def money(v):
    if v >= 1e12:
        return f"${v / 1e12:.2f} trillion"
    if v >= 1e9:
        return f"${v / 1e9:.1f} billion"
    return f"${v / 1e6:.0f} million"


STATE_COL = "State"


def write(slug, columns, rows, title):
    base = os.path.join(FILES, f"list_of_{slug}_clean_rows")
    with open(base + ".csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(columns)
        for r in rows:
            w.writerow([("" if v is None else "'" + v if isinstance(v, str) and v and v[0] in "=+-@" else v) for v in r])
    wb = xlsxwriter.Workbook(base + ".xlsx", {"strings_to_urls": False, "strings_to_numbers": False, "strings_to_formulas": False})
    wb.set_properties({"title": title, "author": "Clean Rows", "company": "Clean Rows", "comments": "Free list from cleanrowsdata.com"})
    many = {"home_health_agencies": "agencies", "community_health_centers": "health centers"}.get(slug, slug.replace("_", " "))
    link = f"https://www.cleanrowsdata.com/free-sample?utm_source=free_directory&utm_medium=excel&utm_campaign=list_of_{slug}"
    sh = wb.add_worksheet("List")
    note = wb.add_format({"bold": True, "font_size": 12, "font_color": "#173C2E", "bg_color": "#D6F3E2", "valign": "vcenter"})
    head = wb.add_format({"bold": True, "bg_color": "#173C2E", "font_color": "#FFFFFF", "border": 0})
    numf = wb.add_format({"num_format": "#,##0"})
    # Row 1 travels with the file when somebody forwards it. The column names are in row 2.
    for j in range(len(columns)):
        sh.write_blank(0, j, None, note)
    sh.write_url(0, 0, link, note, f"Need the people behind these {many}? Clean Rows researches contact lists to your brief. Click here for a free sample.", "Opens cleanrowsdata.com")
    sh.set_row(0, 30)
    sh.write_row(1, 0, columns, head)
    big = {i for i, c in enumerate(columns) if not re.search(r"year|zip|number$|certificate", c, re.I)}
    for i, r in enumerate(rows, 2):
        for j, v in enumerate(r):
            if v is None or v == "":
                continue
            if isinstance(v, int):
                sh.write_number(i, j, v, numf if j in big else None)
            else:
                sh.write_string(i, j, v)
    for j, c in enumerate(columns):
        longest = max([len(c)] + [len(str(r[j])) for r in rows[:400] if r[j] is not None])
        sh.set_column(j, j, min(44, longest + 2))
    sh.freeze_panes(2, 1)
    sh.autofilter(1, 0, len(rows) + 1, len(columns) - 1)
    # Second tab: who made the file and how to get a contact list.
    ab = wb.add_worksheet("Need contacts")
    ab.set_tab_color("#007F5B")
    ab.hide_gridlines(2)
    ab.set_column(0, 0, 24)
    ab.set_column(1, 1, 96)
    big_t = wb.add_format({"bold": True, "font_size": 18, "font_color": "#173C2E"})
    key = wb.add_format({"bold": True, "valign": "top", "font_color": "#173C2E"})
    txt = wb.add_format({"text_wrap": True, "valign": "top"})
    url = wb.add_format({"font_color": "#007F5B", "underline": 1, "valign": "top"})
    ab.write_string(0, 0, "Need a researched contact list?", big_t)
    ab.set_row(0, 34)
    info = [
        ("What we do", f"This free file names {many}. Clean Rows researches the people behind them: name, job title, business email and LinkedIn profile, built to your brief. Every business email is verified before delivery."),
        ("Price", "10,000 contacts cost $199, paid once. No seats and no subscription."),
        ("Free sample", ("Tell us who you want to reach and get a free sample", link)),
        ("Email", ("sales@cleanrowsdata.com", "mailto:sales@cleanrowsdata.com")),
        ("Website", ("www.cleanrowsdata.com", link.replace("/free-sample", "/"))),
        ("All free lists", ("www.cleanrowsdata.com/directories", link.replace("/free-sample", "/directories"))),
        ("About this file", f"{title}. The records come from a public register of a US agency. The page of this list names the register, its date and what is left out."),
    ]
    for i, (k, v) in enumerate(info, 2):
        ab.write_string(i, 0, k, key)
        if isinstance(v, tuple):
            ab.write_url(i, 1, v[1], url, v[0])
        else:
            ab.write_string(i, 1, v, txt)
            ab.set_row(i, 34 if len(v) > 100 else 18)
    wb.close()
    return {"csv": os.path.getsize(base + ".csv"), "xlsx": os.path.getsize(base + ".xlsx")}


def state_rows(rows, key, cells):
    """One row per state and DC by name, then one row for the territories together."""
    by = collections.defaultdict(list)
    for r in rows:
        by[key(r)].append(r)
    out = [[STATES[s], *cells(by.get(s, []))] for s in sorted(FIFTY, key=lambda k: STATES[k])]
    terr = [r for s, v in by.items() if s not in FIFTY for r in v]
    if terr:
        out.append(["Territories", *cells(terr)])
    out.append(["Total", *cells(rows)])
    return out


def top_states(rows, key, n=5):
    return [(STATES[s], c) for s, c in C(key(r) for r in rows).most_common(n)]


def save(slug, title, columns, rows, show, states, facts, top=25):
    """show: indexes of the columns in the table on the page."""
    size = write(slug, columns, rows, title)
    i_state = columns.index("State")
    data = {
        "slug": slug, "total": len(rows), "columns": columns, "show": show,
        "top": [[("" if r[i] is None else (n0(r[i]) if isinstance(r[i], int) and not re.search(r"year|number$|certificate", columns[i], re.I) else str(r[i]))) for i in show] for r in rows[:top]],
        "stateNames": sorted({r[i_state] for r in rows}, key=lambda s: STATES.get(s, s)),
        "states": states, "facts": facts, "bytes": size,
    }
    data["stateNames"] = [[s, STATES.get(s, s)] for s in data["stateNames"]]
    json.dump(data, open(os.path.join(DATA, slug + ".json"), "w"), indent=1, ensure_ascii=False)
    print(f"{slug:28s} {len(rows):6d} rows  csv {size['csv'] // 1024} KB  xlsx {size['xlsx'] // 1024} KB")


def check(slug, rows, key):
    ids = [key(r) for r in rows]
    assert len(ids) == len(set(ids)), f"{slug}: repeated ids"


# ---------------------------------------------------------------- raw files with mixed case teach the spelling
fdic = [x["data"] for x in json.load(open(os.path.join(RAW, "fdic.json")))["data"]]
hd = rd("ipeds_x/HD2024.csv")
hrsa = rd("hrsa.csv")
learn([b.get("NAME", "") + " " + b.get("CITY", "") + " " + (b.get("ADDRESS") or "") for b in fdic])
learn([h["INSTNM"] + " " + h["CITY"] + " " + h["ADDR"] for h in hd])
learn([t["TradeName"] for t in rd("ncua_x/TradeNames.txt")] + [t["SiteName"] for t in rd("ncua_x/Credit Union Branch Information.txt")])
learn([h["Site Name"] + " " + h["Site City"] + " " + h["Site Address"] for h in hrsa])

exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "sets.py")).read())
